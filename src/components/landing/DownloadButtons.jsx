import { useSyncExternalStore } from 'react';
import { Download } from 'lucide-react';
import { OS_ORDER, OS_META, assetHref, detectOS, formatSize } from '../../lib/downloads.js';

const noChanges = () => () => {};

export default function DownloadButtons({ release, tone = 'light', size = 'md', className = '' }) {
  const { version, assets, loading, error } = release;
  const platforms = loading ? OS_ORDER : OS_ORDER.filter(os => assets[os]);
  // The prerendered HTML can't know the visitor's OS, so it starts from the default.
  const primary = useSyncExternalStore(noChanges, detectOS, () => null) ?? 'macos';
  const unavailable = !loading && (error || !platforms.length);
  const primaryStyle = tone === 'dark'
    ? 'border-transparent bg-neutral-950 text-white'
    : 'border-transparent bg-primary text-primary-foreground';

  return (
    <div className={`downloads ${className}`}>
      <div className="download-grid" aria-busy={loading} aria-hidden={loading || undefined}>
        {platforms.map(os => {
          const asset = assets[os];
          const { label, note } = OS_META[os];
          const fileSize = formatSize(asset?.size);
          return (
            <a
              key={os}
              href={asset ? assetHref(asset) : undefined}
              className={`download-link squishy rounded-xl border text-center transition-colors ${
                os === primary ? primaryStyle : 'border-foreground/20 bg-card text-foreground'
              } ${loading ? 'pointer-events-none' : 'hover:border-current'}`}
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
