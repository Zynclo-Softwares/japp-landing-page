// Runs after both Vite builds. Puts the rendered page into dist/index.html, so search engines
// and link previews see the content without running JavaScript. Also writes the guides, the testers page, sitemap.xml and 404.html.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DOWNLOAD_API_BASE, parseRelease } from '../src/lib/downloads.js';
import { guidePath, guides } from '../src/lib/guides.js';

// Change this only when the homepage content really changes. Google ignores dates it finds unreliable.
const HOMEPAGE_UPDATED = '2026-12-26T18:54:40-05:00';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const server = fileURLToPath(new URL('../dist-ssr/', import.meta.url));
const { guidePages, render, structuredData, testersPage } = await import(pathToFileURL(`${server}entry-server.js`).href);
const template = await readFile(`${dist}index.html`, 'utf8');

// A function replacement, so "$&" and friends in the content are never treated as patterns.
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`Prerender marker missing: ${pattern}`);
  return html.replace(pattern, () => value);
};

// "<" is escaped so no text can close the script tag early.
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

// The current installers go into the page, so the download buttons don't wait for the API.
// If the API can't be reached, the page loads them in the browser instead.
async function currentRelease() {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(`${DOWNLOAD_API_BASE}/api/downloads/latest`, { signal: AbortSignal.timeout(10_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!Object.keys(parseRelease(data).assets).length) throw new Error('no installers listed');
      return data;
    } catch (error) {
      console.warn(`Download index, attempt ${attempt}: ${error.message}`);
    }
  }
  return null;
}
const release = await currentRelease();
globalThis.__BUILT_IN_RELEASE__ = release;
const releaseJson = release
  ? `\n    <script type="application/json" id="built-in-release">${JSON.stringify(release).replace(/</g, '\\u003c')}</script>`
  : '';
const pages = [...guidePages, testersPage];
const page = swap(swap(template, /<!--structured-data-->/, jsonLd(structuredData) + releaseJson), /<!--app-html-->/, render('/'));
await writeFile(`${dist}index.html`, page.replace(/\s*<!--\/?page-meta-->/g, ''));

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const site = 'https://just-apply.zynclo.com';
for (const { path, title, description, type, data } of pages) {
  const url = site + path;
  const head = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    '<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />',
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${type}" />`,
    '<meta property="og:site_name" content="Just Apply" />',
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="${site}/images/social-card.png" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    jsonLd(data),
  ].join('\n    ');
  const body = render(path);
  if (!body.includes('<h1') || body.includes('Page not found')) throw new Error(`No route renders ${path}`);
  await mkdir(`${dist}${path.slice(1)}`, { recursive: true });
  await writeFile(`${dist}${path.slice(1)}index.html`, swap(swap(template, /<!--page-meta-->[\s\S]*<!--\/page-meta-->/, head), /<!--app-html-->/, body));
}

const updated = {
  '/': HOMEPAGE_UPDATED,
  '/guides/': guides.map((guide) => guide.updated).sort().at(-1),
  ...Object.fromEntries(guides.map((guide) => [guidePath(guide.slug), guide.updated])),
  [testersPage.path]: testersPage.updated,
};
const urls = ['/', ...pages.map(({ path }) => path)].map((path) => {
  if (!updated[path]) throw new Error(`No update date for ${path}`);
  return `  <url><loc>${site}${path}</loc><lastmod>${updated[path]}</lastmod></url>`;
});
await writeFile(`${dist}sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);

// GitHub Pages serves this with a real 404 status. The router shows the "Page not found" view.
const notFound = '<title>Page not found | Just Apply</title>\n    <meta name="robots" content="noindex" />';
await writeFile(`${dist}404.html`, swap(swap(template, /<!--page-meta-->[\s\S]*<!--\/page-meta-->/, notFound), /<!--app-html-->/, ''));

await rm(server, { recursive: true, force: true });
console.log(`prerendered index.html with ${release ? `installers for ${release.version}` : 'NO built-in installers'} (${(page.length / 1024).toFixed(1)} kB), ${pages.length} more pages, sitemap.xml and 404.html`);
