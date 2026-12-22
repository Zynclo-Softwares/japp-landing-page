import { useLayoutEffect } from 'react';

const INPUTS = ['touchstart', 'pointerdown', 'wheel', 'keydown', 'click'];
const MAX_NUDGE = 160; // Bigger jumps are deliberate, such as find in page.
const WATCH_MS = 4000;
const LEFTOVER_MS = 500;

/**
 * Opens the page at the top, or at the #section in a shared link.
 *
 * Pull-to-refresh on phones can leave the page scrolled by about the height of
 * the browser's spinner after loading. Undo that small shift, but only until the
 * visitor first interacts, so it never fights real scrolling.
 */
export default function useStartAtTop() {
  useLayoutEffect(() => {
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: 'instant' });
      return;
    }

    const toTop = () => {
      if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' });
    };
    toTop();

    // Keep checking: browsers ignore scrollTo while a finger is still holding the pull.
    let previous = 0;
    let expire;
    const check = setInterval(() => {
      const y = window.scrollY;
      if (y > 0 && y <= MAX_NUDGE && y === previous) toTop();
      previous = y;
    }, 100);
    const startTimer = () => { expire = setTimeout(stop, WATCH_MS); };
    // The reloaded page can receive the pull's own touch: right away, or while still pulled down.
    const onInput = (event) => {
      if (event.timeStamp > LEFTOVER_MS && window.scrollY >= 0) stop();
    };
    function stop() {
      clearInterval(check);
      clearTimeout(expire);
      window.removeEventListener('load', startTimer);
      for (const type of INPUTS) window.removeEventListener(type, onInput, true);
    }

    for (const type of INPUTS) window.addEventListener(type, onInput, { capture: true, passive: true });
    if (document.readyState === 'complete') startTimer();
    else window.addEventListener('load', startTimer, { once: true });
    return stop;
  }, []);
}
