import { useEffect, useState } from 'react';

/** The visitor's light or dark choice, shared by the landing page and the guides. */
export default function useTheme() {
  // The prerendered HTML uses the default theme. The head script has already set the visitor's own colors.
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    if (!document.documentElement.classList.contains('dark')) setTheme('light');
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', next === 'dark');
    document.querySelector('meta[name="color-scheme"]').setAttribute('content', next);
    setTheme(next);
    try {
      localStorage.setItem('japp-theme', next);
    } catch { /* Keep the in-page toggle usable when storage is blocked. */ }
  }

  return [theme, toggleTheme];
}
