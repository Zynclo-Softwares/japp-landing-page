import { useEffect, useRef } from 'react';
import DownloadButtons from '@/components/landing/DownloadButtons.jsx';
import SendToComputer from '@/components/landing/SendToComputer.jsx';
import useLatestRelease from '@/components/landing/useLatestRelease.js';
import { DISCORD_INVITE, TESTERS_API_BASE } from '@/lib/testers.js';

const text = 'mt-3 leading-relaxed text-foreground/75';

function Heading({ children }) {
  const ref = useRef(null);
  // The form is gone now, so the focus moves to the answer.
  useEffect(() => ref.current.focus(), []);
  return <h3 ref={ref} tabIndex={-1} className="text-2xl font-bold tracking-tight outline-none sm:text-3xl">{children}</h3>;
}

export function Waitlisted({ email }) {
  return (
    <div>
      <Heading>You’re on the waiting list.</Heading>
      <p className={text}>
        All tester places are taken right now, so we saved your sign-up for <strong className="text-foreground">{email}</strong>. Already a tester? Nothing changes, you can still sign in.
      </p>
      <p className={text}>
        Until then, you can use the normal version. It is <a href="/#download" className="font-bold text-[var(--accent-ink)] underline underline-offset-2">free to install</a>.
      </p>
    </div>
  );
}

export function Accepted({ email, os }) {
  const release = useLatestRelease(TESTERS_API_BASE);

  useEffect(() => {
    // The visitor's choice is better than the guess, so it gets the highlighted download button.
    if (os) document.documentElement.dataset.os = os;
  }, [os]);

  return (
    <div>
      <Heading>You’re in. Welcome!</Heading>
      <p className={text}>
        Install the test app, then sign in with {email ? <strong className="text-foreground">{email}</strong> : 'the email you signed up with'} within 7 days to keep your place. Other emails can’t get in.
      </p>
      <div className="mt-7">
        <div className="touch-hidden">
          <p className="mb-3 font-bold">Download the test app</p>
          <DownloadButtons release={release} first={os} />
        </div>
        <div className="touch-only">
          <SendToComputer path="/testers/?downloads#join" title="The test app runs on your computer" note="The link opens the test downloads" />
        </div>
      </div>
      <div className="mt-6 border-t pt-6">
        <p className="font-bold">Then come and talk to us</p>
        <p className="mt-1 leading-relaxed text-foreground/75">
          {DISCORD_INVITE
            ? 'Our Discord is the private channel for testers. Say hello, and tell us what works and what doesn’t.'
            : 'Our Discord is the private channel for testers. We’ll send you the invite.'}
        </p>
        {DISCORD_INVITE && (
          <a
            href={DISCORD_INVITE} target="_blank" rel="noopener noreferrer"
            className="squishy mt-4 flex min-h-14 items-center justify-center rounded-xl bg-primary px-4 py-3 font-extrabold text-primary-foreground"
          >
            Join our Discord
          </a>
        )}
      </div>
    </div>
  );
}
