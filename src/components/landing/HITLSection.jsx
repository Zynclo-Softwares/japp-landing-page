export default function HITLSection() {
  return (
    <section className="border-t border-border bg-card py-12 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <p className="mb-3 text-sm font-semibold text-[var(--accent-ink)]">
            Human-in-the-loop, always
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            The agent pauses.<br />You approve. You edit. You ship.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/75 sm:text-lg">
            The agent does the legwork. You review every document, and it is built to check with you before submitting.
          </p>
          <dl className="mt-8 space-y-5">
            <div>
              <dt className="font-bold">Document review</dt>
              <dd className="mt-1 text-muted-foreground">Approve or send back each resume and cover letter.</dd>
            </div>
            <div>
              <dt className="font-bold">Submit gate</dt>
              <dd className="mt-1 text-muted-foreground">The agent is built to ask you before the final submit. Stay with it on the last page, since some forms label that button unclearly.</dd>
            </div>
          </dl>
        </div>

        <div className="hidden md:block">
          <h3 className="mb-3 text-sm font-semibold text-[var(--accent-ink)]">Prompt steering</h3>
          <dl className="divide-y divide-border border-y border-border">
            {[
              { label: 'Guided', desc: 'Pin specific items from your profile, like “use Project X, Experience Y.” The agent builds around exactly those.' },
              { label: 'Semi-guided', desc: 'Set rules like “include at least 1 project and 2 experiences.” The agent picks the best matches from your profile to fit the role.' },
              { label: 'Yolo', desc: 'Give the agent no constraints. It selects the strongest combination from everything in your profile for the role.' },
            ].map(({ label, desc }) => (
              <div key={label} className="py-5">
                <dt className="text-lg font-bold">{label}</dt>
                <dd className="mt-1 leading-relaxed text-foreground/75">{desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
