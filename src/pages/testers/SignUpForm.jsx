import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { OS_META, OS_ORDER } from '@/lib/downloads.js';
import { findErrors, readForm, signUp } from '@/lib/testers.js';

const PROBLEMS = {
  invalid: 'Something in the form is not right yet. Please check it and send it again.',
  busy: 'That was too many tries. Please wait a while, then send it again. Everything you typed is still here.',
  down: 'Our server can’t take your sign-up right now. Everything you typed is still here. Please try again in a moment.',
};

const KINDS = [
  ['yes', 'Techy', 'I write code or work in tech'],
  ['no', 'Not techy', 'Anything else, just as useful to us'],
];

const describedBy = (...ids) => ids.filter(Boolean).join(' ') || undefined;
const choiceClass = 'cursor-pointer rounded-xl border border-foreground/50 transition-colors hover:border-foreground has-[:checked]:border-[var(--accent-ink)] has-[:checked]:bg-[var(--amber-subtle)] has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--accent-ink)]';
const radioClass = 'size-4 shrink-0 scroll-mt-32 accent-[var(--accent-ink)] focus-visible:outline-none';

function FieldError({ name, children }) {
  return children ? <p id={`${name}-error`} className="mt-2 text-sm font-semibold text-red-700 dark:text-red-400">{children}</p> : null;
}

function TextField({ name, label, optional = false, hint = null, error, ...input }) {
  return (
    <div>
      <label htmlFor={name} className="font-bold">
        {label}{optional && <span className="font-medium text-muted-foreground"> (optional)</span>}
      </label>
      {hint && <p id={`${name}-hint`} className="mt-1 text-sm leading-relaxed text-muted-foreground">{hint}</p>}
      <input
        {...input}
        id={name}
        name={name}
        required={!optional}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy(hint && `${name}-hint`, error && `${name}-error`)}
        className={`mt-2 block min-h-12 w-full scroll-mt-32 rounded-xl border bg-background px-4 text-base focus-visible:outline-offset-2 ${error ? 'border-red-700 dark:border-red-400' : 'border-foreground/50'}`}
      />
      <FieldError name={name}>{error}</FieldError>
    </div>
  );
}

// These fields hold names and codes, so phones shouldn't correct them.
const exact = { autoCapitalize: 'none', autoCorrect: 'off', spellCheck: false };

export default function SignUpForm({ onDone }) {
  const form = useRef(null);
  const sending = useRef(false);
  const notice = useRef(null);
  const [busy, setBusy] = useState(false);
  const [techy, setTechy] = useState(false);
  const [errors, setErrors] = useState(/** @type {Record<string, string>} */ ({}));
  const [problem, setProblem] = useState('');

  useEffect(() => {
    // Suggest the visitor's own system. The script in index.html has already guessed it.
    const { os, technical } = form.current.elements;
    const guess = document.documentElement.dataset.os;
    if (guess && !os.value) os.value = guess;
    // Catches a choice made before the page's JavaScript was ready.
    setTechy(technical.value === 'yes');
  }, []);

  function clearError({ target }) {
    if (errors[target.name]) setErrors((current) => ({ ...current, [target.name]: '' }));
  }

  // Checks a field when the visitor leaves it, but only once something is typed.
  function checkField({ target }) {
    if (target.type === 'radio' || !target.value) return;
    const message = findErrors(readForm(form.current))[target.name];
    if (message) setErrors((current) => ({ ...current, [target.name]: message }));
  }

  // The messages are on the page before the focus moves, so a screen reader reads them with the field.
  function showErrors(found) {
    flushSync(() => setErrors(found));
    const [first] = Object.keys(found);
    if (first) form.current.querySelector(`[name="${first}"]`)?.focus();
  }

  async function submit(event) {
    event.preventDefault();
    if (sending.current) return;
    const values = readForm(form.current);
    const found = findErrors(values);
    setProblem('');
    showErrors(found);
    if (Object.keys(found).length) return;

    sending.current = true;
    setBusy(true);
    const { status, errors: refused = {} } = await signUp(values);
    sending.current = false;
    setBusy(false);
    if (status === 'accepted' || status === 'waitlist') return onDone({ status, email: values.email, os: values.os });
    if (Object.keys(refused).length) return showErrors(refused);
    flushSync(() => setProblem(PROBLEMS[status]));
    notice.current.scrollIntoView({ block: 'nearest' });
  }

  return (
    <form ref={form} onSubmit={submit} onInput={clearError} onBlur={checkField} noValidate aria-labelledby="join-heading" className="space-y-6">
      <TextField name="name" label="Name" autoComplete="name" maxLength={80} error={errors.name} />
      <TextField
        name="email" type="email" label="Email" autoComplete="email" maxLength={254} error={errors.email} {...exact}
        hint={<>Use the email you will sign in with, also for Google or Apple. Other emails can’t get in. With Apple, choose “Share My Email”, not “Hide My Email”.</>}
      />
      <TextField
        name="discord" label="Discord username" autoComplete="off" maxLength={33} error={errors.discord} {...exact}
        hint="Your username, not your display name."
      />

      <fieldset aria-describedby={describedBy(errors.os && 'os-error')}>
        <legend className="font-bold">Which computer will you test on?</legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {OS_ORDER.map((os) => (
            <label key={os} className={`${choiceClass} flex flex-col items-center gap-1 px-1 py-3 text-center`}>
              <input type="radio" name="os" value={os} required aria-invalid={Boolean(errors.os)} className={radioClass} />
              <span className="text-sm font-bold sm:text-base">{OS_META[os].label}</span>
              <span className="text-xs font-medium text-muted-foreground">{OS_META[os].note}</span>
            </label>
          ))}
        </div>
        <FieldError name="os">{errors.os}</FieldError>
      </fieldset>

      <fieldset aria-describedby={describedBy(errors.technical && 'technical-error')}>
        <legend className="font-bold">What describes you better?</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {KINDS.map(([value, title, text]) => (
            <label key={value} className={`${choiceClass} flex items-start gap-3 p-3`}>
              <input
                type="radio" name="technical" value={value} required aria-invalid={Boolean(errors.technical)}
                onChange={() => setTechy(value === 'yes')} className={`${radioClass} mt-1`}
              />
              <span>
                <span className="block font-bold">{title}</span>
                <span className="block text-sm text-muted-foreground">{text}</span>
              </span>
            </label>
          ))}
        </div>
        <FieldError name="technical">{errors.technical}</FieldError>
      </fieldset>

      {techy && <TextField name="github" label="GitHub username" optional autoComplete="off" error={errors.github} {...exact} />}

      {/* People never see this field. Only bots fill it in. */}
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" /></label>
      </div>

      <div>
        <button
          type="submit"
          aria-disabled={busy}
          // Keeps the focus in the field during the click. Otherwise a new error could push the button away before the release.
          onMouseDown={(event) => event.preventDefault()}
          className={`squishy min-h-14 w-full rounded-xl bg-primary px-4 py-3 font-extrabold text-primary-foreground ${busy ? 'cursor-wait' : ''}`}
        >
          {busy ? 'Sending…' : 'Join the testers'}
        </button>
        <div ref={notice} role="status" className="scroll-mb-8">
          {busy && <span className="sr-only">Sending…</span>}
          {problem && <p className="mt-5 rounded-xl border border-red-700 p-4 font-semibold leading-relaxed text-red-700 dark:border-red-400 dark:text-red-400">{problem}</p>}
        </div>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">
        We store what you enter here to run the testing program: to let your email in, to invite you to Discord and to tell you about new test versions. Our emails are sent through Resend. To be removed, write to{' '}
        <a href="mailto:support@zynclo.com" className="font-bold underline underline-offset-2 hover:text-foreground">support@zynclo.com</a>.
      </p>
    </form>
  );
}
