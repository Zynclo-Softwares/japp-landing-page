import { Globe, Newspaper, Users, FileText, CheckCircle2 } from 'lucide-react';

const researchItems = [
  { icon: Globe, label: 'Company website', sub: 'Mission, values and product direction' },
  { icon: Newspaper, label: 'Recent news', sub: 'Funding, launches and pivots' },
  { icon: Users, label: 'Team page', sub: 'Culture and hiring patterns' },
  { icon: FileText, label: 'Job posting', sub: 'Skills and responsibilities' },
];

function ResearchIllustration() {
  return (
    <figure className="surface-card rounded-2xl bg-card p-5 sm:p-7 lg:col-start-1 lg:row-start-1">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b pb-4">
        <span className="text-xl font-bold">Anthropic</span>
        <span className="text-sm font-semibold text-muted-foreground">Company dossier</span>
      </figcaption>
      <ul className="grid gap-4 py-5 md:gap-5 md:py-6">
        {researchItems.map(({ icon: Icon, label, sub }) => (
          <li key={label} className="flex items-center gap-3">
            <Icon aria-hidden="true" size={20} className="shrink-0 text-[var(--accent-ink)]" />
            <div>
              <p className="font-bold">{label}</p>
              <p className="text-sm text-muted-foreground">{sub}</p>
            </div>
            <CheckCircle2 aria-hidden="true" size={18} className="ml-auto shrink-0 text-[var(--accent-ink)]" />
          </li>
        ))}
      </ul>
      <p className="rounded-lg bg-[var(--amber-subtle)] p-3 font-semibold">
        Your profile matches 3 of the team’s priorities.
      </p>
    </figure>
  );
}

export default function CompanyResearchSection() {
  return (
    <section className="bg-muted/60 px-5 py-12 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-xl items-center gap-10 lg:max-w-6xl lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-3 text-sm font-bold text-[var(--accent-ink)]">Deep company research</p>
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-5xl">
            Your resume answers what they’re actually asking.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-foreground/75">
            Before writing a single bullet, the agent researches the company and reads the job post.
            It highlights the parts of your experience that matter most to the hiring team.
          </p>
        </div>
        <ResearchIllustration />
      </div>
    </section>
  );
}
