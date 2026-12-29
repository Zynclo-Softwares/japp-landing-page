/**
 * Latest-release download helpers.
 *
 * The JustApply repo is private, so GitHub's own release URLs 404 for the
 * public. Instead the backend exposes an open index at
 * `/api/downloads/latest` and 307-redirects each asset request to a
 * short-lived presigned URL minted at click time — which is why we link
 * to the backend path rather than caching a direct binary URL here.
 */

export const DOWNLOAD_API_BASE = 'https://just-apply-app.zynclo.com';
// The API permits browser requests from the live site, not localhost.
// Vite serves the public index locally during development and preview.
const local = ['localhost', '127.0.0.1', '[::1]'].includes(globalThis.location?.hostname);
export const DOWNLOADS_ENDPOINT = `${local ? '' : DOWNLOAD_API_BASE}/api/downloads/latest`;

/** Display order + labels. The API keys assets by these same `os` values. */
export const OS_META = {
  macos: { label: 'macOS', note: 'Apple Silicon' },
  windows: { label: 'Windows', note: '64-bit' },
  linux: { label: 'Linux', note: 'AppImage' },
};

export const OS_ORDER = ['macos', 'windows', 'linux'];

/** Turns the API's answer into `{ version, assets }`, with assets keyed by OS. */
export function parseRelease(data) {
  const assets = {};
  for (const asset of data?.assets || []) {
    if (OS_ORDER.includes(asset?.os) && typeof asset.url === 'string' && asset.url.startsWith('/')) {
      assets[asset.os] = asset;
    }
  }
  return { version: typeof data?.version === 'string' ? data.version.replace(/^v/, '') : null, assets };
}

/**
 * The release that was current when the site was built, so the buttons are in the first paint.
 * scripts/prerender.mjs sets the global for its own render and writes the same data into the page.
 */
export function builtInRelease() {
  const json = typeof document === 'undefined' ? null : document.getElementById('built-in-release')?.textContent;
  const data = json ? JSON.parse(json) : globalThis.__BUILT_IN_RELEASE__;
  return data ? parseRelease(data) : null;
}

/** Human-readable size for the button subtitle (e.g. "178 MB"). */
export function formatSize(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return null;
  return `${Math.round(bytes / 1_000_000)} MB`;
}

/** Absolute URL for an asset entry returned by the index. The test app's installers come from another server. */
export function assetHref(asset, base = DOWNLOAD_API_BASE) {
  return `${base}${asset.url}`;
}
