import DownloadButtons from './DownloadButtons.jsx';
import SendToComputer from './SendToComputer.jsx';

export default function HeroSection({ release }) {
  return (
    <section aria-labelledby="hero-title" className="mx-auto grid max-w-[78rem] items-center gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-24">
      <div className="mx-auto w-full min-w-0 max-w-xl lg:mx-0">
        <p className="mb-5 flex items-center gap-2.5 text-sm font-bold text-muted-foreground">
          <span className="rounded-md bg-[var(--amber-subtle)] px-2 py-1 text-[var(--accent-ink)]">Beta</span>
          AI job application assistant
        </p>
        <h1 id="hero-title" className="hero-title font-bold leading-[1.02] tracking-[-0.045em]">
          Apply to jobs<br />
          <span className="balloon">20×</span> <span className="text-[var(--accent-ink)]">faster.</span>
        </h1>
        <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-foreground/80 sm:text-lg sm:leading-relaxed">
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
      <img
        src="/images/application-folder.svg"
        alt=""
        width="560" height="500"
        className="application-folder mx-auto w-full max-w-md lg:max-w-none"
      />
    </section>
  );
}
