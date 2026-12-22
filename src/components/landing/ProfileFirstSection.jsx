import useTilt from './useTilt.js';
const steps = [
  {
    title: 'Build your profile once.',
    desc: 'Roles, projects, links, voice. The agent owns the rest.',
  },
  {
    title: 'See a job. Just say apply.',
    desc: 'The agent sees your screen. No URL, no copy-pasting, just tell it what you want.',
  },
  {
    title: 'Get a tailored bundle.',
    desc: 'Resume and cover letter, in your template, ready to submit. Tailored to the company and role.',
  },
  {
    title: 'Browser agent applies for you.',
    desc: 'A browser agent navigates the job site, fills every form field, and uploads your PDFs, then asks you before it hits submit.',
  },
  {
    title: 'Application auto-logged to your tracker.',
    desc: 'The job is instantly added to your tracker with links to the job URL, the generated resume, and cover letter, so you always know what got you the interview.',
  },
];

export default function ProfileFirstSection() {
  const tilt = useTilt(6);
  return (
    <section id="how-it-works" className="bg-muted/60 px-5 py-12 md:py-24">
      <header className="mb-8 text-center md:mb-10">
        <p className="mb-3 text-sm font-bold text-[var(--accent-ink)]">How it works</p>
        <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight md:text-5xl">
          You focus on your profile.<br />We handle the rest.
        </h2>
      </header>
      <ol className="mx-auto max-w-xl space-y-3 md:max-w-4xl md:space-y-0">
        {steps.map(({ title, desc }, index) => (
          <li key={title} className="relative md:w-1/2 md:odd:pr-5 md:odd:text-right md:even:ml-auto md:even:pl-5">
            <div {...tilt} className="surface-card tilt step-card grid grid-cols-[2.75rem_1fr] rounded-2xl bg-card p-4 md:block md:p-6">
              <span aria-hidden="true" className="step-num row-span-2 text-2xl font-extrabold text-[var(--accent-ink)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mb-1 text-lg font-bold md:mt-2 md:text-xl">{title}</h3>
              <p className="leading-relaxed text-foreground/75">{desc}</p>
            </div>
            {index < steps.length - 1 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className={`absolute top-1/2 hidden h-1/2 w-1/2 text-[var(--connector)] md:block ${index % 2 ? 'right-full -scale-x-100' : 'left-full'}`}
              >
                <path d="M0 0 C70 0 100 25 100 100" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 7" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
