import Nav from '@/components/landing/Nav.jsx';
import Footer from '@/components/landing/Footer.jsx';
import useTheme from '@/hooks/use-theme.js';

export default function GuideShell({ children, width = 'max-w-[46rem]' }) {
  const [theme, toggleTheme] = useTheme();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Nav theme={theme} toggleTheme={toggleTheme} home="/" />
      <main id="main-content" tabIndex={-1} className={`mx-auto ${width} px-5 py-12 md:py-20`}>
        {children}
      </main>
      <Footer theme={theme} />
    </div>
  );
}
