// Runs after both Vite builds. Puts the rendered page into dist/index.html, so search engines
// and link previews see the content without running JavaScript, and writes 404.html.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const server = fileURLToPath(new URL('../dist-ssr/', import.meta.url));
const { render, structuredData } = await import(pathToFileURL(`${server}entry-server.js`).href);
const template = await readFile(`${dist}index.html`, 'utf8');

// A function replacement, so "$&" and friends in the content are never treated as patterns.
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`Prerender marker missing: ${pattern}`);
  return html.replace(pattern, () => value);
};

// "<" is escaped so no text can close the script tag early.
const jsonLd = `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, '\\u003c')}</script>`;
const page = swap(swap(template, /<!--structured-data-->/, jsonLd), /<!--app-html-->/, render('/'));
await writeFile(`${dist}index.html`, page.replace(/\s*<!--\/?page-meta-->/g, ''));

// GitHub Pages serves this with a real 404 status. The router shows the "Page not found" view.
const notFound = '<title>Page not found | Just Apply</title>\n    <meta name="robots" content="noindex" />';
await writeFile(`${dist}404.html`, swap(swap(template, /<!--page-meta-->[\s\S]*<!--\/page-meta-->/, notFound), /<!--app-html-->/, ''));

await rm(server, { recursive: true, force: true });
console.log(`prerendered index.html (${(page.length / 1024).toFixed(1)} kB) and 404.html`);
