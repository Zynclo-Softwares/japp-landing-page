import { useState } from 'react';
import { Play } from 'lucide-react';

export const DEMO_VIDEO_ID = 'fTm1bEQ_RJE';
const TITLE = 'Just Apply: the AI that applies to jobs for you';

// The poster is self-hosted; YouTube only loads after the visitor asks for it.
export default function DemoVideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="demo" aria-labelledby="demo-heading" className="px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="mb-3 text-center text-sm font-bold text-[var(--accent-ink)]">See it in action</p>
        <h2 id="demo-heading" className="mb-10 text-balance text-center text-3xl font-bold tracking-tight md:text-5xl">
          Watch an application go from job post to ready to submit.
        </h2>
        <div className="surface-card relative aspect-video overflow-hidden rounded-2xl bg-neutral-950">
          {playing ? (
            <iframe
              className="absolute inset-0 size-full"
              src={`https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}?autoplay=1&rel=0`}
              title={TITLE}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 size-full" aria-label={`Play video: ${TITLE}`}>
              <img src="/images/demo-poster.webp" alt="" width="960" height="540" loading="lazy" decoding="async" className="size-full object-cover" />
              <span className="absolute inset-0 grid place-items-center bg-black/25 transition-colors group-hover:bg-black/10">
                <span className="grid size-20 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl motion-safe:transition-transform motion-safe:group-hover:scale-105">
                  <Play aria-hidden="true" size={34} className="ml-1" fill="currentColor" />
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
