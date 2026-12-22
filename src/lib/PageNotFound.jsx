import { ArrowLeft } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function PageNotFound() {
  const { pathname } = useLocation();

  return (
    <main className="grid min-h-screen place-items-center px-5 py-12 text-center">
      <div className="w-full max-w-md">
        <p className="text-7xl font-black tracking-tight text-[var(--accent-ink)]">404</p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">Page not found</h1>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          We couldn’t find <strong className="text-foreground">{pathname}</strong>.
        </p>
        <a
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground hover:underline"
        >
          <ArrowLeft size={18} aria-hidden="true" /> Go home
        </a>
      </div>
    </main>
  );
}
