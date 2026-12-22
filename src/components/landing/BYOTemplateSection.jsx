const templateStyles = [
  { label: 'Brutalist',     bg: '#0d0d0d', text: '#fff',     accent: '#f5b400', lines: [75,55,80,60,70] },
  { label: 'Editorial',     bg: '#fdf6ec', text: '#1a1a1a',  accent: '#e05a2b', lines: [60,80,50,75,65] },
  { label: 'Swiss Grid',    bg: '#ffffff', text: '#0d0d0d',  accent: '#0d0d0d', lines: [100,45,90,45,85] },
  { label: 'Zine',          bg: '#f0e6ff', text: '#1a0030',  accent: '#7c3aed', lines: [70,50,80,40,65] },
  { label: 'Terminal',      bg: '#0a1628', text: '#4ade80',  accent: '#22c55e', lines: [80,60,75,55,70] },
  { label: 'Classic Serif', bg: '#fafaf8', text: '#1c1917',  accent: '#78716c', lines: [65,80,55,75,60] },
];

function Templates3D() {
  return (
    <ul aria-label="Example templates" className="mx-auto grid w-full max-w-lg grid-cols-2 gap-5 px-2 min-[480px]:grid-cols-3">
      {templateStyles.map(({ label, bg, text, accent, lines }) => (
        <li key={label} className="group max-[479px]:[&:nth-child(n+5)]:hidden [perspective:600px] odd:[--tilt:-14deg] even:[--tilt:14deg] min-[480px]:[&:nth-child(3n+1)]:[--tilt:-16deg] min-[480px]:[&:nth-child(3n+2)]:[--tilt:0deg] min-[480px]:[&:nth-child(3n)]:[--tilt:16deg]">
          <div
            className="flex aspect-[4/5] w-full flex-col rounded-lg p-3 shadow-lg ring-1 ring-black/5 [transform:rotateY(var(--tilt))_rotateX(6deg)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:[transform:translateZ(24px)] sm:p-4"
            style={{ background: bg, color: text }}
          >
            <div className="mb-3 h-1 w-1/3" style={{ background: accent }} />
            <div className="mb-1 h-2 w-3/4 bg-current opacity-60" />
            <div className="mb-4 h-1 w-1/2 bg-current opacity-30" />
            {lines.map((width, index) => (
              <div key={index} className="mb-1.5 h-1 bg-current opacity-20" style={{ width: width + '%' }} />
            ))}
            <span className="mt-auto pt-2 text-sm font-bold">{label}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function BYOTemplateSection() {
  return (
    <section id="features" className="px-5 py-12 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-xl items-center gap-10 lg:max-w-6xl lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-sm font-bold text-[var(--accent-ink)]">Your look. Our brains.</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">
            Bring your template.<br />
            <span className="text-[var(--accent-ink)]">We do the rest.</span>
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-foreground/75">
            Upload a resume or cover letter design you love, even if all you have is a screenshot.
            We keep your style, tailor the content to the job and deliver an{' '}
            <strong className="text-foreground">ATS-friendly PDF</strong>.
          </p>
        </div>
        <Templates3D />
      </div>
    </section>
  );
}
