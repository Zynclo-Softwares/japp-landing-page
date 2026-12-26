import { guides } from '@/lib/guides.js';
import GuideShell from './GuideShell.jsx';

const formatDate = (iso) => new Date(`${iso}T00:00:00Z`)
  .toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Title, date and closing call to action around one guide's text. */
export default function GuideArticle({ slug, cta, children }) {
  const { title, updated } = guides.find((guide) => guide.slug === slug);
  return (
    <GuideShell>
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-muted-foreground">
        <a href="/guides/" className="inline-block py-2 underline underline-offset-4 hover:text-foreground">All guides</a>
      </nav>
      <article className="guide mt-4">
        <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">{title}</h1>
        <p className="guide-date">
          By <a href="https://zynclo.com">Zynclo</a>, the team behind Just Apply. Updated <time dateTime={updated}>{formatDate(updated)}</time>.
        </p>
        {children}
      </article>
      <aside aria-labelledby="guide-cta" className="surface-card mt-14 rounded-2xl bg-card p-6 md:p-8">
        <h2 id="guide-cta" className="text-2xl font-bold tracking-tight">{cta.title}</h2>
        <p className="mt-3 leading-relaxed text-foreground/75">{cta.text}</p>
        <a href="/" className="squishy mt-6 inline-flex min-h-11 items-center rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground">
          See how Just Apply works
        </a>
      </aside>
    </GuideShell>
  );
}
