/// <reference types="vite/client" />
// The test version of Just Apply has its own server. It takes the sign-ups and serves the test installers.
// VITE_TESTERS_API points a local build at another server.
export const TESTERS_API_BASE = import.meta.env.VITE_TESTERS_API || 'https://justapply-staging.up.railway.app';

// The invite to the testers' Discord. While it is empty, the page says that we send the invite.
export const DISCORD_INVITE = '';

const SITE = 'https://just-apply.zynclo.com';
const title = 'Become a Tester | Just Apply';
const description = 'Join the Just Apply testing program for free. Try new versions first on macOS, Windows or Linux, and talk directly to the team in our private Discord.';

/** The metadata scripts/prerender.mjs writes into the head of /testers/. Change `updated` with the page's content. */
export const testersPage = {
  path: '/testers/',
  title,
  description,
  type: 'website',
  updated: '2026-12-29',
  data: {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: `${SITE}/testers/`,
    publisher: { '@type': 'Organization', '@id': 'https://zynclo.com/#organization', name: 'Zynclo', url: 'https://zynclo.com/' },
  },
};

const required = (text) => (value) => (value ? '' : text);

/** One check per field, in the order of the form. Each returns the message to show, or an empty string. */
const checks = {
  name: required('Please enter your name.'),
  email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Please enter a full email address, like ava@example.com.'),
  discord: (value) => (/^[a-z0-9_.]{2,32}$/i.test(value) ? '' : 'Please enter your Discord username. It has 2 to 32 letters, numbers, dots or underscores.'),
  os: required('Please choose the computer you will test on.'),
  technical: required('Please choose one.'),
  github: (value) => (!value || /^[a-z0-9-]{1,39}$/i.test(value) ? '' : 'Please enter only your GitHub username, or leave this empty.'),
};

// Shown when the server refuses a field that passed the checks above.
const REFUSED = {
  name: 'Please check your name.',
  email: 'Please check your email address.',
  discord: 'Please check your Discord username.',
  os: 'Please choose the computer you will test on.',
  technical: 'Please choose one.',
  github: 'Please check your GitHub username, or leave this empty.',
};

/**
 * Reads the form into plain text values. People often type usernames with an "@" in front, or paste their GitHub link.
 * @returns {Record<string, string>}
 */
export function readForm(form) {
  const data = new FormData(form);
  const values = Object.fromEntries([...Object.keys(checks), 'website'].map((key) => [key, String(data.get(key) ?? '').trim()]));
  return {
    ...values,
    discord: values.discord.replace(/^@/, ''),
    github: values.github.replace(/^(https?:\/\/)?(www\.)?github\.com\//i, '').replace(/^@|\/$/g, ''),
  };
}

/** `{ field: message }` for every field that needs a change, in the order of the form. */
export function findErrors(values) {
  return Object.fromEntries(
    Object.entries(checks).map(([key, check]) => [key, check(values[key])]).filter(([, message]) => message),
  );
}

/**
 * Sends the sign-up. Resolves to `{ status }` with "accepted", "waitlist", "invalid" (plus `errors`), "busy" or "down".
 * Signing up twice is safe, so a visitor can simply try again.
 * @param {Record<string, string>} values
 */
export async function signUp({ name, email, discord, os, technical, github, website }) {
  const techy = technical === 'yes';
  const body = { name, email, discord, os, technical: techy, website, ...(techy && github && { github }) };
  try {
    const response = await fetch(`${TESTERS_API_BASE}/api/testers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout?.(30_000),
    });
    if (response.status === 429) return { status: 'busy' };
    const answer = await response.json();
    if (response.status === 422) {
      const fields = Array.isArray(answer.detail) ? answer.detail.map((item) => item.loc?.at(-1)) : [];
      return { status: 'invalid', errors: Object.fromEntries(Object.entries(REFUSED).filter(([key]) => fields.includes(key))) };
    }
    if (response.ok && ['accepted', 'waitlist'].includes(answer.status)) return { status: answer.status };
  } catch { /* No connection, no answer in time, or an answer that isn't JSON. */ }
  return { status: 'down' };
}
