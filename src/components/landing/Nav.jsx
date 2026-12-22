import { Moon, PlayCircle, Sun } from 'lucide-react';

const links = [
  ['How it works', '#how-it-works'],
  ['Features', '#features'],
  ['Pricing', '#pricing'],
];

export default function Nav({ theme, toggleTheme }) {
  const dark = theme === 'dark';
  return (
    <nav aria-label="Main" className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-[78rem] items-center justify-between gap-2 px-5 sm:px-8 md:min-h-[4.5rem]">
        <a href="#" className="flex items-center gap-2 rounded-lg text-lg font-black tracking-tight sm:text-xl">
          <img
            src={dark ? '/images/just-apply-icon.svg' : '/images/just-apply-icon-knockout.svg'}
            width="34" height="34" alt=""
          />
          Just Apply
        </a>
        <div className="hidden items-center gap-8 text-sm font-bold text-foreground/75 md:flex">
          {links.map(([name, href]) => (
            <a key={href} href={href} className="rounded-sm py-3 transition-colors hover:text-[var(--accent-ink)]">
              {name}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="grid size-11 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {dark ? <Sun aria-hidden="true" size={19} /> : <Moon aria-hidden="true" size={19} />}
          </button>
          <a
            href="https://youtu.be/kmzKrYFHxV8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-foreground/20 px-2.5 text-sm font-bold transition-colors hover:bg-muted sm:px-4"
          >
            <PlayCircle aria-hidden="true" size={18} className="text-[var(--accent-ink)]" />
            <span className="sm:hidden">Preview</span>
            <span className="hidden sm:inline">Watch preview</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
