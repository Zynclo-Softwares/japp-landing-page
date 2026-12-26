import { ArrowRight } from 'lucide-react';
import { guidePath, guides } from '@/lib/guides.js';
import GuideShell from './GuideShell.jsx';

export default function GuidesIndex() {
  return (
    <GuideShell>
      <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">Job application guides</h1>
      <p className="mt-4 text-lg leading-relaxed text-foreground/75">
        Practical help with resumes and applications, whether or not you use Just Apply.
      </p>
      <ul className="mt-10 space-y-4">
        {guides.map(({ slug, title, description }) => (
          <li key={slug}>
            <a href={guidePath(slug)} className="surface-card group block rounded-2xl bg-card p-6">
              <h2 className="flex items-start justify-between gap-4 text-xl font-bold group-hover:text-[var(--accent-ink)]">
                {title}
                <ArrowRight aria-hidden="true" size={20} className="mt-1 shrink-0 text-[var(--accent-ink)]" />
              </h2>
              <p className="mt-2 leading-relaxed text-foreground/75">{description}</p>
            </a>
          </li>
        ))}
      </ul>
    </GuideShell>
  );
}
