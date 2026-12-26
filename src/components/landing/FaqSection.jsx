import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

// Also published as structured data, see src/lib/structured-data.js.
export const faqs = [
  {
    q: 'What job boards does Just Apply support?',
    a: 'Any website where a human can apply — LinkedIn, Wellfound, Lever, Greenhouse, Workday, Ashby, and even that Notion page some founder posted on Twitter. If it\'s in a browser, we can apply to it.',
  },
  {
    q: 'What do you mean by "bring your own template"?',
    a: 'You upload image templates for your resume and cover letter — your own designs, ones you bought, or ones you found online. Just Apply recreates both with tailored, polished content every time. Your visual identity, our words.',
  },
  {
    q: 'How does the company research actually work?',
    a: 'An agent crew reads the company\'s website, recent news, team page, and job post before writing a single bullet. The output reflects what that specific team values, not a generic AI completion.',
  },
  {
    q: 'Which AI models can I use?',
    a: 'DeepSeek V4 Pro is the recommended default. You can switch the agent to DeepSeek V4 Flash, Claude Sonnet 4.6, Claude Sonnet 5, or GLM 5.2 Fast at any time in settings.',
  },
  {
    q: 'Which platforms does Just Apply run on?',
    a: 'Just Apply is a desktop app for macOS (Apple silicon), Windows, and Linux (AppImage), with automatic updates.',
  },
  {
    q: 'Does the agent ever submit without my review?',
    a: 'No. Every resume and cover letter waits for your approval (or your feedback for another pass), and the agent always stops to ask you before it clicks the final submit button. You\'re always in the loop.',
  },
  {
    q: 'Is my data private?',
    a: 'Your profile and application data are stored in a secure, encrypted cloud database. When the agent calls an AI model (DeepSeek, Claude, etc.), your prompts are sent through fully encrypted HTTPS API channels to those providers.',
  },
  {
    q: 'What does "beta" mean for pricing?',
    a: 'Beta users get early access at lower pricing and help shape the product. Beta pricing is locked in when you subscribe — it won\'t increase when we launch publicly.',
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState(null);

  return (
    <section aria-labelledby="faq-heading" className="border-t border-border bg-card py-12 md:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-6 lg:px-8">
        <p className="mb-3 text-center text-sm font-semibold text-[var(--accent-ink)]">FAQ</p>
        <h2 id="faq-heading" className="mb-10 text-balance text-center text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Common questions.
        </h2>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map(({ q, a }, i) => (
            <div key={q}>
              <h3>
                <button
                  type="button"
                  id={`faq-question-${i}`}
                  aria-controls={`faq-answer-${i}`}
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="group flex w-full items-center gap-3 rounded-sm py-5 text-left font-semibold hover:text-[var(--accent-ink)] sm:text-lg"
                >
                  <ChevronDown
                    aria-hidden="true"
                    size={20}
                    className="shrink-0 text-[var(--accent-ink)] group-aria-expanded:rotate-180 motion-safe:transition-transform"
                  />
                  {q}
                </button>
              </h3>
              <div
                id={`faq-answer-${i}`}
                role="region"
                aria-labelledby={`faq-question-${i}`}
                // Keeps closed answers out of tab order and screen readers. Spread because React 18 types lack inert.
                {...(open === i ? {} : { inert: '' })}
                className="faq-answer grid leading-relaxed text-foreground/75"
                data-open={open === i || undefined}
              >
                <div className="overflow-hidden">
                  <p className="pb-5 pl-8">{a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
