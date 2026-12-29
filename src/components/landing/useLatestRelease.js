import { useEffect, useState } from 'react';
import { DOWNLOADS_ENDPOINT, builtInRelease, parseRelease } from '../../lib/downloads.js';

/**
 * The installers to offer: `{ version, assets, loading, confirmed, error }`, with `assets` keyed by
 * os ("macos" | "windows" | "linux"). During rollouts only some platforms may have installers.
 *
 * Starts from the release built into the page, then checks the public index once per mount.
 * `confirmed` turns true when that check ends, because the API only serves the newest installers.
 *
 * Pass `base` to offer the installers of another server, which are never built into the page.
 */
export default function useLatestRelease(base) {
  const [state, setState] = useState(() => {
    const release = base ? null : builtInRelease();
    return { version: null, assets: {}, ...release, loading: !release, confirmed: false, error: null };
  });

  useEffect(() => {
    const controller = new AbortController();
    const signal = AbortSignal.any && AbortSignal.timeout
      ? AbortSignal.any([controller.signal, AbortSignal.timeout(15_000)])
      : controller.signal;

    fetch(base ? `${base}/api/downloads/latest` : DOWNLOADS_ENDPOINT, { signal, headers: { Accept: 'application/json' } })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (controller.signal.aborted) return;
        setState({ ...parseRelease(data), loading: false, confirmed: true, error: null });
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        // Keep any built-in links. They still work unless a newer release came out since the build.
        setState((current) => ({ ...current, loading: false, confirmed: true, error }));
      });

    return () => controller.abort();
  }, [base]);

  return { ...state, base };
}
