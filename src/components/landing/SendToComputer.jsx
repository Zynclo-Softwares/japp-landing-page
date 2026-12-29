import { useState } from 'react';
import { Send } from 'lucide-react';

const SITE = 'just-apply.zynclo.com';

// Phones can't run the desktop installers, so offer a way to continue on a computer.
export default function SendToComputer({
  path = '/',
  title = 'Just Apply runs on your computer',
  note = 'Free to install on macOS, Windows and Linux',
}) {
  const url = `https://${SITE}${path}`;
  const [message, setMessage] = useState('');

  async function sendLink() {
    setMessage('');
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Just Apply for desktop', url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return; // The visitor closed the share sheet.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage('Link copied. Paste it into a message to yourself.');
    } catch {
      setMessage(`Couldn’t copy the link. Type ${SITE}${path === '/' ? '' : path} on your computer.`);
    }
  }

  return (
    <div>
      <p className="mb-3 font-bold">{title}</p>
        <button
          type="button"
          onClick={sendLink}
          className="squishy flex w-full min-h-14 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-extrabold text-primary-foreground"
        >
          <Send aria-hidden="true" size={18} /> Send link to my computer
        </button>
      <p role="status" className="mt-3 min-h-5 text-center text-sm font-semibold text-muted-foreground">
        {message || note}
      </p>
    </div>
  );
}
