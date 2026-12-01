import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { company, contact, divisions } from '../src/data/company';
import { projects } from '../src/data/projects';
import { notFound, pageTitle, routes } from '../src/routes';

const output = 'dist';
const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL.replace(/\/?$/, '/')) : undefined;
const base = origin?.pathname ?? '/';
const template = await readFile(join(output, 'index.html'), 'utf8');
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

function metadata(route: (typeof routes)[number]) {
  const title = escape(pageTitle(route));
  const description = escape(route.description);
  const canonical = origin ? new URL(route.path, origin).href : undefined;
  const preview = origin ? new URL('assets/branding/social-card.png', origin).href : undefined;
  const project = projects.find((item) => route.path === `work/${item.id}/`);
  const division = divisions.find((item) => route.path === `divisions/${item.id}/`);
  const organisation = {
    '@type': 'Organization',
    '@id': origin ? new URL('#organization', origin).href : undefined,
    name: company.name,
    legalName: company.legalName,
    foundingDate: '2026-11-11',
    address: { '@type': 'PostalAddress', addressLocality: 'Nagpur', addressRegion: 'Maharashtra', addressCountry: 'IN' },
    url: origin?.href,
    logo: origin ? new URL('assets/branding/seal-480.webp', origin).href : undefined,
    email: contact.email,
    sameAs: contact.links.filter((link) => link.label === 'LinkedIn').map((link) => link.url),
  };

  const website = {
    '@type': 'WebSite',
    '@id': origin ? new URL('#website', origin).href : undefined,
    name: company.name,
    url: origin?.href,
    publisher: organisation['@id'] ? { '@id': organisation['@id'] } : organisation,
  };

  const schema = route.kind === 'home' ? { '@graph': [organisation, website] } : project?.book ? {
    '@type': 'Book', name: project.title, description: project.description,
    author: { '@type': 'Person', name: project.book.author },
    bookFormat: 'https://schema.org/EBook',
    image: origin && project.cover ? new URL(`assets/${project.cover.file}`, origin).href : undefined,
    url: canonical,
  } : division && ['technologies', 'digital'].includes(division.id) ? {
    '@type': 'Service', name: division.title, serviceType: division.title, description: division.summary,
    provider: organisation, url: canonical, areaServed: { '@type': 'City', name: 'Nagpur' },
  } : undefined;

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

  if (route.kind === 'missing' || !origin) tags.push('<meta name="robots" content="noindex">');
  if (canonical && route.kind !== 'missing') {
    tags.push(`<link rel="canonical" href="${escape(canonical)}">`, `<meta property="og:url" content="${escape(canonical)}">`);
  }
  if (preview) {
    const previewUrl = escape(preview);
    const previewAlt = 'CHANSO Technology Group with its dragon and enterprise seal';
    tags.push(
      `<meta property="og:image" content="${previewUrl}">`,
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      `<meta property="og:image:alt" content="${previewAlt}">`,
      `<meta name="twitter:image" content="${previewUrl}">`,
      `<meta name="twitter:image:alt" content="${previewAlt}">`,
    );
  }
  if (schema) {
    tags.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...schema }).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
}

for (const route of [...routes, notFound]) {
  const file = join(output, route.kind === 'missing' ? '404.html' : route.path, route.kind === 'missing' ? '' : 'index.html');
  const markup = renderToString(<App pathname={base + route.path} base={base} />);
  const html = template
    .replace('<!-- site-security -->', () => `<meta http-equiv="Content-Security-Policy" content="${contentSecurityPolicy}">`)
    .replace(/<!-- site-metadata -->\s*<title>[^<]+<\/title>/, () => metadata(route))
    .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

if (origin) {
  const entries = routes.map((route) => `  <url><loc>${escape(new URL(route.path, origin).href)}</loc></url>`);
  await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`);
}
await writeFile(join(output, 'robots.txt'), origin ? `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', origin).href}\n` : 'User-agent: *\nDisallow: /\n');
await writeFile(join(output, '.nojekyll'), '');
console.log(`Pre-rendered ${routes.length} pages and a 404 page at base ${base}`);
