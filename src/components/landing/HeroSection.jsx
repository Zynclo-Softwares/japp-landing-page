import DownloadButtons from './DownloadButtons.jsx';
import ScrollCue from './ScrollCue.jsx';
import SendToComputer from './SendToComputer.jsx';

export default function HeroSection({ release }) {
  return (
    <section aria-labelledby="hero-title" className="hero mx-auto max-w-[78rem] px-5 pb-3 pt-7 sm:px-8 sm:pt-12 lg:pt-6 [@media(max-height:45rem)]:pt-4">
      <div className="flex flex-1 flex-col justify-center gap-3 md:justify-start lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10">
      <div className="mx-auto w-full min-w-0 max-w-xl lg:mx-0">
        <p className="hero-kicker mb-5 flex items-center gap-2.5 text-sm font-bold text-muted-foreground">
          <span className="rounded-md bg-[var(--amber-subtle)] px-2 py-1 text-[var(--accent-ink)]">Beta</span>
          AI job application assistant
        </p>
        <h1 id="hero-title" className="hero-title font-bold leading-[1.02] tracking-[-0.045em]">
          Apply to jobs<br />
          <span className="balloon">20×</span> <span className="text-[var(--accent-ink)]">faster.</span>
        </h1>
        <p className="hero-lede mt-6 max-w-lg text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg sm:leading-relaxed">
          Build your profile once. Just Apply researches each company, tailors your resume and cover letter in your own template, and fills out the forms. You decide when to submit.
        </p>
        <div id="download" className="mt-7 scroll-mt-4">
          <div className="touch-hidden">
            <p className="mb-3 font-bold">Download for desktop</p>
            <DownloadButtons release={release} size="lg" />
          </div>
          <div className="touch-only"><SendToComputer /></div>
        </div>
      </div>
      <div className="hero-art">
        {/* Phones skip the artwork, so they never download it. */}
        <picture>
          <source media="(min-width: 48rem)" srcSet="/images/application-folder.svg" />
          <img src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" alt="" width="560" height="500" className="application-folder" />
        </picture>
      </div>
      </div>
      <ScrollCue />
    </section>
  );
}
