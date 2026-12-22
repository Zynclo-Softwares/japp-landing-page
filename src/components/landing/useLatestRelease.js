import { useEffect, useState } from 'react';
import { DOWNLOADS_ENDPOINT, OS_ORDER } from '../../lib/downloads.js';

/**
 * Fetches the public installer index once per mount.
 *
 * Returns `{ version, assets, loading, error }` where `assets` is keyed by
 * os ("macos" | "windows" | "linux"). During rollouts only some platforms
 * may have installers. Only render links for those actually available.
 */
export default function useLatestRelease() {
  const [state, setState] = useState({
    version: null,
    assets: {},
    loading: true,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any && AbortSignal.timeout
      ? AbortSignal.any([controller.signal, AbortSignal.timeout(15_000)])
      : controller.signal;

    fetch(DOWNLOADS_ENDPOINT, { signal, headers: { Accept: 'application/json' } })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (controller.signal.aborted) return;
        const assets = {};
        for (const asset of data.assets || []) {
          if (OS_ORDER.includes(asset?.os) && typeof asset.url === 'string' && asset.url.startsWith('/')) {
            assets[asset.os] = asset;
          }
        }
        const version = typeof data.version === 'string' ? data.version.replace(/^v/, '') : null;
        setState({ version, assets, loading: false, error: null });
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setState({ version: null, assets: {}, loading: false, error: err });
      });

    return () => controller.abort();
  }, []);

  return state;
}
