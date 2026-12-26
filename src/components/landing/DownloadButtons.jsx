import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { OS_ORDER, OS_META, assetHref, formatSize } from '../../lib/downloads.js';

export default function DownloadButtons({ release, tone = 'light', size = 'md', className = '' }) {
  const { version, assets, loading, confirmed } = release;
  const platforms = loading ? OS_ORDER : OS_ORDER.filter(os => assets[os]);
  const unavailable = !loading && !platforms.length;

  // A click before the check ends waits for it, so nobody lands on an installer that was just replaced.
  const [wanted, setWanted] = useState(null);
  useEffect(() => {
    if (!wanted || !confirmed) return;
    setWanted(null);
    if (assets[wanted]) window.location.assign(assetHref(assets[wanted]));
  }, [wanted, confirmed, assets]);

  return (
    <div className={`downloads ${className}`} data-tone={tone}>
      <div className="download-grid" aria-busy={loading} aria-hidden={loading || undefined}>
        {platforms.map(os => {
          const asset = assets[os];
          const { label, note } = OS_META[os];
          const fileSize = formatSize(asset?.size);
          return (
            <a
              key={os}
              href={asset ? assetHref(asset) : undefined}
              data-os={os}
              onClick={(event) => {
                if (confirmed || event.metaKey || event.ctrlKey || event.shiftKey) return;
                event.preventDefault();
                setWanted(os);
              }}
              className={`download-link squishy rounded-xl border border-foreground/20 bg-card text-center text-foreground transition-colors ${
                loading ? 'pointer-events-none' : 'hover:border-current'}`}
            >
              <span className={`flex items-center justify-center gap-1.5 font-extrabold ${size === 'lg' ? 'text-base' : 'text-sm'}`}>
                <Download aria-hidden="true" size={16} />
                <span><span className="sr-only">Download for </span>{label}</span>
              </span>
              <span className="download-note text-xs font-semibold">
                <span>{note}</span>
                {fileSize && <span>{fileSize}</span>}
              </span>
            </a>
          );
        })}
      </div>
      <p role="status" className={`min-h-5 text-sm font-semibold text-muted-foreground ${unavailable ? 'download-error' : 'mt-3'}`}>
        {loading ? 'Fetching the latest build…' : unavailable
          ? 'Downloads are temporarily unavailable. Please try again shortly.'
          : <>{version && `Version ${version} · `}Free to install</>}
      </p>
    </div>
  );
}
