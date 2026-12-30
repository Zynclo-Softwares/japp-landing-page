import { useEffect, useState } from 'react';
import GuideShell from '@/pages/guides/GuideShell.jsx';
import CrewArt from './CrewArt.jsx';
import SignUpForm from './SignUpForm.jsx';
import { Accepted, Waitlisted } from './SignUpResult.jsx';
import { DiscordArt, InstallArt, SignUpArt } from './StepArt.jsx';

const steps = [
  { Art: SignUpArt, title: 'Sign up.', desc: 'One short form. It costs nothing.' },
  { Art: InstallArt, title: 'Install the test app.', desc: 'For macOS, Windows or Linux. The download comes right after the form.' },
  { Art: DiscordArt, title: 'Tell us in Discord.', desc: 'Our private channel for testers. Talk to us live and share problems and criticism.' },
];

export default function Testers() {
  const [result, setResult] = useState(null);

  // Someone who signed up on a phone opens this link on the computer to get the downloads.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('downloads')) setResult({ status: 'accepted' });
  }, []);

  return (
    <GuideShell width="max-w-[78rem] sm:px-8">
      <header>
        <p className="mb-5 flex items-center gap-2.5 text-sm font-bold text-muted-foreground">
          <span className="rounded-md bg-[var(--amber-subtle)] px-2 py-1 text-[var(--accent-ink)]">Free</span>
          Testing program
        </p>
        <h1 className="hero-title font-bold leading-[1.02] tracking-[-0.045em]">
          Try the next Just Apply{' '}
          <span className="text-[var(--accent-ink)]">before everyone else.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-foreground/80">
          Join our testers for free, without any hassle. You get new versions first and a direct line to the people who build them.
        </p>
        <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          Test versions can have bugs. The test app is separate: it sits beside your normal Just Apply and has its own account data.
        </p>
        <a href="#join" className="squishy mt-7 inline-flex min-h-14 items-center justify-center rounded-xl bg-primary px-7 py-3 font-extrabold text-primary-foreground">
          Join the testers
        </a>
      </header>

      <section aria-labelledby="steps-heading" className="mt-14 md:mt-20">
        <h2 id="steps-heading" className="sr-only">How it works</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map(({ Art, title, desc }, index) => (
            <li key={title} className="surface-card grid grid-cols-[8.5rem_1fr] items-center gap-4 rounded-2xl bg-card p-4 md:block lg:p-5">
              <Art />
              <div className="md:mt-4">
                <h3 className="text-lg font-bold">
                  <span aria-hidden="true" className="mr-2 text-[var(--accent-ink)]">{index + 1}</span>{title}
                </h3>
                <p className="mt-1 leading-relaxed text-foreground/75">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="join" aria-labelledby="join-heading" className="mt-14 grid scroll-mt-8 gap-8 md:mt-20 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="join-aside" data-done={result?.status}>
          <h2 id="join-heading" className="text-3xl font-bold tracking-tight md:text-5xl">{result ? 'Thank you.' : 'Join the testers.'}</h2>
          {!result && (
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-foreground/75">
              You don’t need to be a developer. Tell us what you like, what breaks and what annoys you.
            </p>
          )}
          {result?.status !== 'waitlist' && <CrewArt />}
        </div>
        <div className="surface-card relative rounded-2xl bg-card p-4 sm:p-8">
          {!result && <SignUpForm onDone={setResult} />}
          {result?.status === 'accepted' && <Accepted {...result} />}
          {result?.status === 'waitlist' && <Waitlisted {...result} />}
        </div>
      </section>
    </GuideShell>
  );
}
