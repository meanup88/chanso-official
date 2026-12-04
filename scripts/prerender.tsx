import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { captioncraft, getCaptionCraftRelease } from '../src/data/captioncraft';
import { company, contact, serviceArea } from '../src/data/company';
import { projects } from '../src/data/projects';
import { breadcrumbsFor, notFound, pageTitle, routes } from '../src/routes';

const output = 'dist';
const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL.replace(/\/?$/, '/')) : undefined;
const base = origin?.pathname ?? '/';
const template = await readFile(join(output, 'index.html'), 'utf8');
const assetFiles = await readdir(join(output, 'assets'));
const displayFont = assetFiles.find((file) => /^space-grotesk-latin-wght-normal-.*\.woff2$/.test(file));
const themeScript = template.match(/<script id="theme-init">([\s\S]*?)<\/script>/)?.[1];

if (!themeScript || !template.includes('<!-- site-security -->')) {
  throw new Error('The production template is missing the theme script or CSP placement marker');
}

const themeHash = createHash('sha256').update(themeScript.replace(/\r\n?/g, '\n')).digest('base64');
const contentSecurityPolicy = [
  "default-src 'none'",
  `script-src 'self' 'sha256-${themeHash}'`,
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "base-uri 'none'",
  "object-src 'none'",
  "form-action 'none'",
].join('; ');

function escape(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]!);
}

function structuredData(route: (typeof routes)[number], site: URL) {
  const canonical = new URL(route.path, site).href;
  const organisationId = new URL('#organization', site).href;
  const organisation = {
    '@type': 'Organization',
    '@id': organisationId,
    name: company.name,
    legalName: company.legalName,
    foundingDate: '2026-11-11',
    address: { '@type': 'PostalAddress', addressLocality: serviceArea.city, addressRegion: serviceArea.state, addressCountry: 'IN' },
    url: site.href,
    logo: new URL('assets/branding/dragon-c.webp', site).href,
    email: contact.email,
    sameAs: contact.links.filter((link) => link.label === 'LinkedIn').map((link) => link.url),
  };

  if (route.kind === 'home') {
    return [organisation, {
      '@type': 'WebSite',
      '@id': new URL('#website', site).href,
      name: company.name,
      alternateName: company.legalName,
      url: site.href,
      inLanguage: 'en-IN',
      publisher: { '@id': organisationId },
    }];
  }

  const graph: object[] = [{
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbsFor(route).map((crumb, index) => ({
      '@type': 'ListItem', position: index + 1, name: crumb.name, item: new URL(crumb.path, site).href,
    })),
  }];

  if (route.kind === 'captioncraft') {
    const release = getCaptionCraftRelease();
    graph.push({
      '@type': 'SoftwareApplication',
      '@id': `${canonical}#application`,
      name: captioncraft.name,
      description: captioncraft.description,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Windows',
      processorRequirements: 'x64',
      softwareVersion: release?.version ?? captioncraft.candidateVersion,
      creativeWorkStatus: release ? 'Released' : 'Internal release candidate',
      image: new URL(`assets/${captioncraft.icon}`, site).href,
      screenshot: captioncraft.screenshots.map((screenshot) => new URL(`assets/${screenshot.file}`, site).href),
      publisher: organisation,
      releaseNotes: new URL('#release-notes', canonical).href,
      url: canonical,
      downloadUrl: release?.downloadUrl,
    });
  }

  if (route.service) {
    graph.push({
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: route.service,
      serviceType: route.service,
      description: route.description,
      provider: organisation,
      url: canonical,
      areaServed: [{ '@type': 'City', name: serviceArea.city }, { '@type': 'Place', name: serviceArea.region }],
    });
  }

  const project = projects.find((item) => route.path === `work/${item.id}/`);
  if (project?.book) {
    graph.push({
      '@type': 'Book', name: project.title, description: project.description,
      author: { '@type': 'Person', name: project.book.author },
      bookFormat: 'https://schema.org/EBook',
      image: project.cover ? new URL(`assets/${project.cover.file}`, site).href : undefined,
      url: canonical,
    });
  }
  return graph;
}

function metadata(route: (typeof routes)[number]) {
  const title = escape(pageTitle(route));
  const description = escape(route.description);
  const canonical = origin ? new URL(route.path, origin).href : undefined;
  const preview = origin ? new URL('assets/branding/dragon-c-social.png', origin).href : undefined;
  const project = projects.find((item) => route.path === `work/${item.id}/`);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    `<meta property="og:site_name" content="${escape(company.name)}">`,
    `<meta property="og:type" content="${project?.book ? 'book' : 'website'}">`,
    '<meta property="og:locale" content="en_IN">',
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${description}">`,
  ];

  const indexable = route.kind !== 'missing' && route.indexable !== false;
  if (route.kind === 'missing') tags.push('<meta name="robots" content="noindex, nofollow, noarchive">');
  else if (!indexable || !origin) tags.push('<meta name="robots" content="noindex">');
  if (canonical && route.kind !== 'missing') {
    tags.push(`<link rel="canonical" href="${escape(canonical)}">`, `<meta property="og:url" content="${escape(canonical)}">`);
  }
  if (preview) {
    const previewUrl = escape(preview);
    const previewAlt = 'CHANSO Technology Group and its Dragon C logo';
    tags.push(
      `<meta property="og:image" content="${previewUrl}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${previewAlt}">`,
      `<meta name="twitter:image" content="${previewUrl}">`,
      `<meta name="twitter:image:alt" content="${previewAlt}">`,
    );
  }
  if (displayFont) {
    tags.push(`<link rel="preload" href="${escape(`${base}assets/${displayFont}`)}" as="font" type="font/woff2" crossorigin>`);
  }
  if (origin && indexable) {
    const schema = { '@context': 'https://schema.org', '@graph': structuredData(route, origin) };
    tags.push(`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
}

for (const route of [...routes, notFound]) {
  const file = join(output, route.kind === 'missing' ? '404.html' : route.path, route.kind === 'missing' ? '' : 'index.html');
  const markup = renderToString(<App pathname={base + route.path} base={base} />);
  const imagePreloads = markup.match(/^(?:<link rel="preload" as="image"[^>]*\/>)+/)?.[0] ?? '';
  const html = template
    .replace('<!-- site-security -->', () => `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy}">`)
    .replace(/<!-- site-metadata -->\s*<title>[^<]+<\/title>/, () => `${metadata(route)}\n    ${imagePreloads}`)
    .replace('<div id="root"></div>', () => `<div id="root">${markup.slice(imagePreloads.length)}</div>`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

if (origin) {
  const entries = routes.filter((route) => route.indexable !== false).map((route) => `  <url><loc>${escape(new URL(route.path, origin).href)}</loc></url>`);
  await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`);
}
await writeFile(join(output, 'robots.txt'), origin ? `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', origin).href}\n` : 'User-agent: *\nDisallow: /\n');
await writeFile(join(output, '.nojekyll'), '');
console.log(`Pre-rendered ${routes.length} pages and a 404 page at base ${base}`);
