import JustApplyCard3D from './JustApplyCard3D.jsx';

export default function OldVsNewSection({ theme = 'light' }) {
  const image = `/images/old-vs-new-${theme}`;
  const width = theme === 'dark' ? 959 : 948;

  return (
    <section className="hidden border-t py-24 md:block">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <p className="mb-3 text-center text-sm font-bold text-[var(--accent-ink)]">
          The copy-paste dance is over
        </p>

        <h2 className="mb-4 text-center text-3xl font-bold tracking-tight md:text-5xl">
          You weren't lazy.
          <br />
          The workflow was broken.
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-center text-lg leading-relaxed text-foreground/75">
          Copy the job description, rewrite your resume, fix the formatting, then fill out the same form again.
          Just Apply brings those steps into one window.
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
              alt="The old workflow, with arrows tracing the back-and-forth between a job posting, writing tools and forms"
              className="w-full rounded-3xl"
              loading="lazy"
              decoding="async"
            />
          </picture>
          {/* 3D Just Apply card */}
          <div className="flex min-w-0 items-center justify-center pr-4">
            <JustApplyCard3D />
          </div>
        </div>
      </div>
    </section>
  );
}
