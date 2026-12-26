import { Moon, PlayCircle, Sun } from 'lucide-react';

const links = [
  ['How it works', '#how-it-works'],
  ['Features', '#features'],
  ['Pricing', '#pricing'],
];

/** Pages other than the landing page pass home="/", so the section links lead back to it. */
export default function Nav({ theme, toggleTheme, home = '' }) {
  const dark = theme === 'dark';
  return (
    <nav aria-label="Main" className="site-nav sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-[78rem] items-center justify-between gap-2 px-[clamp(1rem,4vw,2rem)] md:min-h-[4.5rem]">
        <a href={home || '#'} aria-label="Just Apply" className="flex items-center gap-1.5 whitespace-nowrap rounded-lg text-lg font-extrabold tracking-tight sm:gap-2 sm:text-xl">
          <img
            src={dark ? '/images/just-apply-icon.svg' : '/images/just-apply-icon-knockout.svg'}
            width="34" height="34" alt="" className="size-7 sm:size-[34px]"
          />
          <span className="nav-wordmark">Just Apply</span>
        </a>
        <div className="nav-links hidden items-center gap-8 text-sm font-bold text-foreground/75 md:flex">
          {links.map(([name, href]) => (
            <a key={href} href={`${home}${href}`} className="rounded-sm py-3 transition-colors hover:text-[var(--accent-ink)]">
              {name}
            </a>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid size-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun aria-hidden="true" size={19} /> : <Moon aria-hidden="true" size={19} />}
          </button>
          <a
            href={`${home}#demo`}
            aria-label="Watch preview"
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-xl border border-foreground/20 px-2.5 text-sm font-bold transition-colors hover:bg-muted sm:px-4"
          >
            <PlayCircle aria-hidden="true" size={18} className="text-[var(--accent-ink)]" />
            <span className="nav-preview first-letter:uppercase"><span className="nav-watch hidden">Watch </span>preview</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
