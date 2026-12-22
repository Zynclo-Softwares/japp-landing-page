export default function JobTrackerSection({ theme = 'light' }) {
  return (
    <section className="hidden bg-muted/60 py-24 md:block">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <p className="mb-3 text-center text-sm font-bold text-[var(--accent-ink)]">
          Smart job tracker
        </p>
        <h2 className="mb-4 text-center text-3xl font-bold tracking-tight md:text-5xl">
          Not a spreadsheet.
          <br />
          A structured memory of every application.
        </h2>
        <p className="mx-auto mb-10 max-w-lg text-center text-lg leading-relaxed text-foreground/75">
          Find the job post, resume and cover letter for any application in one place.
        </p>

        <div className="flex justify-center">
          <img
            src={`/images/job-tracker-${theme}.webp`}
            width={1024}
            height={theme === 'dark' ? 633 : 632}
            alt="Just Apply job tracker with saved applications and their current status"
            className="w-full rounded-2xl shadow-2xl"
            style={{ maxWidth: 860, objectFit: 'cover' }}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
