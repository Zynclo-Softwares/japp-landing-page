import { ChevronDown } from 'lucide-react';

// A real link, so it works with the keyboard and without animation.
export default function ScrollCue() {
  return (
    <a href="#demo" aria-label="Scroll to the demo video" className="scroll-cue mx-auto flex min-h-11 flex-col items-center gap-1.5 rounded-xl px-5 py-1 text-sm font-bold text-muted-foreground hover:text-foreground">
      Scroll
      <span aria-hidden="true" className="touch-hidden"><span className="scroll-mouse"><span /></span></span>
      <span aria-hidden="true" className="touch-only text-[var(--accent-ink)]">
        <span className="scroll-chevrons"><ChevronDown size={22} strokeWidth={3} /><ChevronDown size={22} strokeWidth={3} /></span>
      </span>
    </a>
  );
}
