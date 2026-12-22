const boards = ['LinkedIn', 'Wellfound', 'Lever', 'Greenhouse', 'Workday'];

// The globe is decorative. A clipped wireframe needs no canvas or animation loop.
function Globe() {
  return (
    <svg
      aria-hidden="true" viewBox="0 0 1000 210" fill="none"
      className="pointer-events-none absolute bottom-0 left-1/2 w-[max(42rem,100%)] max-w-none -translate-x-1/2 text-primary"
    >
      <defs>
        <radialGradient id="globe-rim">
          <stop offset="70%" stopColor="currentColor" stopOpacity="0" />
          <stop offset="98%" stopColor="currentColor" stopOpacity="0.12" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.42" />
        </radialGradient>
        <clipPath id="globe-edge"><circle cx="500" cy="505" r="495" /></clipPath>
      </defs>
      <circle cx="500" cy="505" r="495" fill="url(#globe-rim)" stroke="currentColor" strokeWidth="2" />
      <g clipPath="url(#globe-edge)" stroke="currentColor" strokeOpacity="0.24">
        {[74, 146, 215, 279, 337, 388, 429, 462, 484].map(rx => (
          <ellipse key={rx} cx="500" cy="505" rx={rx} ry="495" />
        ))}
        {[18, 40, 76, 128, 194].map(y => (
          <path key={y} d={`M0 ${y - 60} Q500 ${y + 60} 1000 ${y - 60}`} />
        ))}
      </g>
      <g fill="currentColor">
        <circle cx="354" cy="71" r="4" />
        <circle cx="565" cy="127" r="4" />
        <circle cx="745" cy="180" r="4" />
      </g>
    </svg>
  );
}

export default function ApplyAnywhereSection() {
  return (
    <section className="relative mx-auto max-w-6xl overflow-hidden px-5 pb-[clamp(11rem,25vw,17rem)] pt-16 text-center md:pt-24">
      <p className="mb-3 text-sm font-bold text-[var(--accent-ink)]">Apply anywhere on the internet</p>
      <h2 className="text-3xl font-bold tracking-tight md:text-5xl">No job-board lock-in.<br />No API limits.</h2>
      <p className="mt-5 text-lg text-foreground/75">If a human can apply, Just Apply can apply.</p>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 font-bold text-muted-foreground">
        {boards.map(board => <li key={board}>{board}</li>)}
      </ul>
      <Globe />
    </section>
  );
}
