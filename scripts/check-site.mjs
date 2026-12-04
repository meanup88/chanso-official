import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const output = 'dist';
const site = new URL((process.env.SITE_URL ?? 'http://localhost/').replace(/\/?$/, '/'));
const socialImage = new URL('assets/branding/dragon-c-social.png', site).href;
const files = readdirSync(output, { recursive: true, withFileTypes: true }).filter((file) => file.isFile());
const pages = files.filter((file) => file.name.endsWith('.html'));
assert.ok(pages.length >= 25, 'All expected routes and the error page must be rendered');
assert.equal(readFileSync(join(output, 'CNAME'), 'utf8').trimEnd(), 'chanso.in', 'Unexpected custom domain in CNAME');
for (const filename of ['dragon-c.gif', 'dragon-c.webp', 'dragon-c-icon.png', 'dragon-c-social.png']) {
  assert.ok(existsSync(join(output, 'assets', 'branding', filename)), `Missing brand asset ${filename}`);
}
const titles = new Set();
const descriptions = new Set();
const canonicalUrls = [];
const pageLinks = new Map();
let references = 0;

for (const file of files) {
  assert.ok(!/\.(?:pdf|docx|xlsx|zip|exe|msi|dll|env|pem|key)$/i.test(file.name), `Private document or release artifact in output: ${file.name}`);
}

for (const page of pages) {
  const filename = join(page.parentPath, page.name);
  const directory = relative(output, dirname(filename)).replaceAll('\\', '/');
  const pageUrl = new URL(directory ? `${directory}/` : '', site).href;
  const source = readFileSync(filename, 'utf8');
  assert.ok(source.includes(`href="${site.pathname}assets/branding/dragon-c-icon.png"`), `New favicon missing in ${filename}`);
  assert.ok(source.includes(`<source media="(prefers-reduced-motion: no-preference)" srcSet="${site.pathname}assets/branding/dragon-c.gif"`), `Motion-aware CHANSO logo missing in ${filename}`);
  assert.ok(source.includes(`src="${site.pathname}assets/branding/dragon-c.webp"`), `Static CHANSO logo missing in ${filename}`);
  assert.doesNotMatch(source, /assets\/branding\/(?:seal-|dragon(?:-480)?\.webp|social-card\.png)/, `Legacy CHANSO logo in ${filename}`);
  const policy = source.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
  const firstResource = source.search(/<(?:script|link)\b/);
  assert.ok(policy && policy.index < firstResource, `CSP must precede scripts and links in ${filename}`);
  const themeScript = source.match(/<script id="theme-init">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(themeScript, `Missing theme initializer in ${filename}`);
  const themeHash = createHash('sha256').update(themeScript.replace(/\r\n?/g, '\n')).digest('base64');
  assert.ok(policy[1].includes(`script-src 'self' 'sha256-${themeHash}'`), `Incorrect theme script hash in ${filename}`);
  assert.ok(!/'unsafe-(?:inline|eval)'/.test(policy[1]), `Overly permissive CSP in ${filename}`);
  assert.ok(!/\b(?:src|srcset)="http:\/\//i.test(source), `Insecure resource in ${filename}`);
  assert.equal([...source.matchAll(/<h1(?:\s[^>]*)?>/g)].length, 1, `Expected one h1 in ${filename}`);
  const title = source.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), `Missing or duplicate title in ${filename}`);
  titles.add(title);
  const description = source.match(/<meta name="description" content="([^"]+)">/)?.[1];
  assert.ok(description && !descriptions.has(description), `Missing or duplicate description in ${filename}`);
  descriptions.add(description);
  assert.ok(source.includes('property="og:title"'), `Open Graph title missing in ${filename}`);
  const noindex = source.includes('name="robots" content="noindex"');
  if (directory === 'admin' || directory === 'admin/computegrid') {
    assert.ok(noindex && source.includes('Administration is unavailable on this website.'), `Admin gate missing in ${filename}`);
    assert.doesNotMatch(source, /<form\b|\/api\/v1\/admin\//i, `Public admin route exposes authentication UI in ${filename}`);
  }
  if (page.name === '404.html' || !process.env.SITE_URL) assert.ok(noindex, `Expected noindex in ${filename}`);
  if (page.name === '404.html') assert.ok(!source.includes('rel="canonical"'), '404 must not declare a canonical URL');
  if (process.env.SITE_URL && page.name !== '404.html') {
    assert.deepEqual([...source.matchAll(/<link rel="canonical" href="([^"]+)">/g)].map(([, url]) => url), [pageUrl], `Incorrect canonical in ${filename}`);
    assert.ok(source.includes(`property="og:url" content="${pageUrl}"`), `Incorrect Open Graph URL in ${filename}`);
    assert.ok(source.includes(`property="og:image" content="${socialImage}"`), `Incorrect Open Graph image in ${filename}`);
    assert.ok(source.includes(`name="twitter:image" content="${socialImage}"`), `Incorrect X card image in ${filename}`);
    if (!noindex) {
      const jsonLd = source.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
      assert.ok(jsonLd, `Missing structured data in ${filename}`);
      const data = JSON.parse(jsonLd);
      assert.equal(data['@context'], 'https://schema.org');
      if (directory === '') {
        assert.deepEqual(data['@graph'].map((node) => node['@type']), ['Organization', 'WebSite']);
      } else {
        const crumbs = data['@graph'].find((node) => node['@type'] === 'BreadcrumbList')?.itemListElement;
        assert.ok(crumbs?.length >= 2 && source.includes('aria-label="Breadcrumb"'), `Missing breadcrumb trail in ${filename}`);
        assert.equal(crumbs[0].item, site.href);
        assert.equal(crumbs.at(-1).item, pageUrl);
        for (const [index, crumb] of crumbs.entries()) {
          assert.equal(crumb['@type'], 'ListItem');
          assert.equal(crumb.position, index + 1);
          assert.ok(crumb.name && crumb.item.startsWith(site.href), `Invalid breadcrumb in ${filename}`);
        }
      }
      canonicalUrls.push(pageUrl);
    }
  }
  assert.ok(!/(?:-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|gh[pousr]_[A-Za-z0-9]{30,}|AKIA[A-Z0-9]{16})/.test(source), `Potential secret in ${filename}`);
  const links = new Set();
  pageLinks.set(pageUrl, links);
  for (const [, attribute, value] of source.matchAll(/\b(src|href)="([^"]+)"/g)) {
    if (!value.startsWith('/')) continue;
    const target = new URL(value, site);
    assert.ok(target.pathname.startsWith(site.pathname), `Incorrect base for ${value} in ${filename}`);
    const relative = decodeURIComponent(target.pathname.slice(site.pathname.length));
    assert.ok(existsSync(join(output, relative.endsWith('/') || relative === '' ? `${relative}index.html` : relative)), `Missing local resource ${value} in ${filename}`);
    if (attribute === 'href' && target.pathname.endsWith('/')) links.add(new URL(target.pathname, site).href);
    references += 1;
  }
}

if (process.env.SITE_URL) {
  const sitemap = readFileSync(join(output, 'sitemap.xml'), 'utf8');
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  assert.deepEqual(sitemapUrls.sort(), canonicalUrls.sort(), 'Sitemap must match all canonical page URLs');
  const robots = readFileSync(join(output, 'robots.txt'), 'utf8');
  assert.ok(robots.includes(new URL('sitemap.xml', site).href) && !/^Disallow:\s*\S/m.test(robots));
  for (const path of ['divisions/technologies/web-development/', 'services/', 'software/', 'software/captioncraft/']) {
    assert.ok(sitemapUrls.includes(new URL(path, site).href), `Required indexable route missing: ${path}`);
  }
  const reachable = new Set([site.href]);
  for (const pageUrl of reachable) {
    for (const link of pageLinks.get(pageUrl) ?? []) reachable.add(link);
  }
  for (const url of sitemapUrls) assert.ok(reachable.has(url), `Sitemap URL is unreachable by links from the homepage: ${url}`);
}

console.log(`Checked ${pages.length} HTML pages and ${references} local links or assets at base ${site.pathname}`);
