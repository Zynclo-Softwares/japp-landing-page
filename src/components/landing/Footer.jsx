import { useEffect, useState } from 'react';

export default function Footer({ theme, version }) {
  const [easterEgg, setEasterEgg] = useState(false);
  const [toast, setToast] = useState(false);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(false), 3500);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <footer className="border-t py-12">
      <div className="mx-auto max-w-[78rem] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-center gap-2 font-black tracking-tight">
            <img
              src={theme === 'dark' ? '/images/just-apply-icon.svg' : '/images/just-apply-icon-knockout.svg'}
              alt="" width="28" height="28"
            />
            Just Apply
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-muted-foreground">
            <a href="/guides/" className="py-2 hover:text-foreground">Guides</a>
            <a href="/testers/" className="py-2 hover:text-foreground">Become a tester</a>
            {['Privacy', 'Terms'].map(label => (
              <button key={label} type="button" onClick={() => setToast(true)} className="py-2 hover:text-foreground">
                {label}
              </button>
            ))}
            <a href="https://zynclo.com/#support" target="_blank" rel="noopener noreferrer" className="py-2 hover:text-foreground">
              Contact
            </a>
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            {version && `v${version} · `}Beta
            <button
              type="button" onClick={() => setEasterEgg(!easterEgg)}
              aria-label="Toggle dev info" aria-expanded={easterEgg}
              className="group grid size-9 place-items-center rounded-full"
            >
              <span className={`size-2 rounded-full group-hover:bg-primary ${easterEgg ? 'bg-primary' : 'bg-muted-foreground'}`} />
            </button>
          </div>
        </div>
        {easterEgg && (
          <div className="mt-4 rounded-xl border bg-muted p-4 font-mono text-xs text-muted-foreground">
            <p>build: <span className="text-[var(--accent-ink)]">a3f2b1c</span></p>
            <p>env: production</p>
            <p>uptime: just getting started</p>
          </div>
        )}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t pt-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Just Apply by{' '}
            <a href="https://zynclo.com" target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2 hover:text-foreground">Zynclo</a>. All rights reserved.
          </p>
          <a href="mailto:support@zynclo.com" className="font-bold underline underline-offset-2 hover:text-foreground">support@zynclo.com</a>
        </div>
      </div>
      <div role="status">
        {toast && (
          <p className="fixed bottom-6 right-6 z-50 rounded-xl border bg-card px-5 py-3.5 text-sm font-semibold shadow-xl">
            🎉🫡 Yet to be announced
          </p>
        )}
      </div>
    </footer>
  );
}
