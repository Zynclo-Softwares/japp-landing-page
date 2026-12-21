import JustApplyCard3D from './JustApplyCard3D.jsx';

export default function OldVsNewSection({ theme = 'light' }) {
  const image = `/images/old-vs-new-${theme}`;
  const width = theme === 'dark' ? 959 : 948;

  return (
    <section className="py-24 lg:py-32" id="features">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-muted-foreground mb-4 text-center">
          The copy-paste dance is over
        </p>

        <h2
          className="font-black tracking-[-0.03em] text-center text-foreground mb-4"
          style={{ fontSize: 'clamp(32px, 5vw, 64px)', lineHeight: '1.05' }}
        >
          You weren't lazy.
          <br />
          The workflow was broken.
        </h2>
        <p
          className="text-center text-foreground/60 max-w-xl mx-auto mb-6 lg:mb-16"
          style={{ fontSize: '18px', lineHeight: '1.5' }}
        >
          Open the JD. Paste into ChatGPT. Paste back into Docs. "Make it ATS-friendly." Re-format.
          Download. Upload. Repeat 40 times. We collapsed all of it — no copy-pasting, no URL hunting. Just point and apply.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Old way image — desktop only */}
          <picture className="hidden lg:block">
            <source
              media="(min-width: 64rem)"
              srcSet={`${image}-528.webp 528w, ${image}.webp ${width}w`}
              sizes="min(528px, 50vw - 3rem)"
            />
            <img
              src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs="
              width={width}
              height={1024}
              alt="The old way"
              className="w-full rounded-3xl"
              loading="lazy"
              decoding="async"
            />
          </picture>
          {/* 3D Just Apply card */}
          <div className="flex items-center justify-center mt-2 lg:py-8 scale-90 lg:scale-100 origin-center">
            <JustApplyCard3D />
          </div>
        </div>
      </div>
    </section>
  );
}
