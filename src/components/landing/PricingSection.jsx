import useTilt from './useTilt.js';

const creditPacks = [
  { label: 'Starter Pack', credits: '400 credits', subPrice: '$4.99', fullPrice: '$6.24' },
  { label: 'Boost Pack',   credits: '800 credits', subPrice: '$9.99', fullPrice: '$12.49' },
  { label: 'Power Pack',   credits: '1,100 credits', subPrice: '$14.99', fullPrice: '$18.74' },
];

export default function PricingSection() {
  const tilt = useTilt(7);
  return (
    <section className="border-t border-border py-12 md:py-24" id="pricing">
      <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <p className="mb-3 text-center text-sm font-semibold text-[var(--accent-ink)]">Pricing</p>
        <h2 className="text-balance text-center text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Simple, honest pricing.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-pretty text-center leading-relaxed text-foreground/75 sm:text-lg">
          Subscribe for monthly credits or buy packs anytime. Subscribers always pay less.
        </p>

        <div className="mx-auto mt-10 grid max-w-lg gap-6 md:max-w-none md:grid-cols-2">
          <div {...tilt} className="tilt rounded-2xl border border-primary bg-card p-4 sm:p-6 lg:p-8">
            <p className="text-sm font-semibold text-[var(--accent-ink)]">Monthly plan</p>
            <h3 className="mt-2 text-2xl font-bold">Just Apply Pro</h3>
            <p className="my-4 text-muted-foreground">
              <span className="text-4xl font-bold tracking-tight text-foreground">$19.99</span> /month
            </p>
            <p className="leading-relaxed text-muted-foreground">Full access to Just Apply. Cancel anytime.</p>
            <ul className="my-6 list-disc space-y-2 pl-5 text-foreground/75 marker:text-[var(--accent-ink)]">
              {[
                '1,400 credits worth of applications / month',
                '20% off all credit top-up packs',
                'Bring your own template',
                'Pick your model (DeepSeek, Claude, GLM)',
                'Deep company research',
                'Smart job tracker + analytics',
                'Human-in-the-loop review',
              ].map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a
              href="#download"
              className="block rounded-xl bg-primary px-2 py-3 text-center font-bold text-primary-foreground hover:underline"
            >
              <span className="touch-hidden">Download Just Apply</span>
              <span className="touch-only">Get it on my computer</span>
            </a>
          </div>

          <div {...tilt} className="surface-card tilt rounded-2xl bg-card p-4 sm:p-6 lg:p-8">
            <p className="text-sm font-semibold text-[var(--accent-ink)]">Available to everyone</p>
            <h3 id="credit-packs" className="mt-2 text-2xl font-bold">Credit packs</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              No subscription needed. Every account can pick its model. Just Apply Pro subscribers get 20% off every pack at checkout.
            </p>
            <table aria-labelledby="credit-packs" className="my-6 w-full text-right text-sm tabular-nums sm:text-base">
              <thead className="text-muted-foreground">
                <tr>
                  <th scope="col" className="pb-3 text-left font-medium">Pack</th>
                  <th scope="col" className="pb-3 font-medium">Regular</th>
                  <th scope="col" className="pb-3 font-medium">Pro</th>
                </tr>
              </thead>
              <tbody>
                {creditPacks.map(({ label, credits, subPrice, fullPrice }) => (
                  <tr key={label} className="border-y border-border">
                    <th scope="row" className="py-4 text-left">
                      {label}
                      <span className="block font-normal text-muted-foreground">{credits}</span>
                    </th>
                    <td>{fullPrice}</td>
                    <td className="pl-2 font-bold text-[var(--accent-ink)]">{subPrice}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="font-semibold">Credits never expire.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
