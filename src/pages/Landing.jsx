import { useEffect, useState } from 'react';
import Nav from '../components/landing/Nav.jsx';
import HeroSection from '../components/landing/HeroSection.jsx';
import DemoVideoSection from '../components/landing/DemoVideoSection.jsx';
import OldVsNewSection from '../components/landing/OldVsNewSection.jsx';
import ProfileFirstSection from '../components/landing/ProfileFirstSection.jsx';
import BYOTemplateSection from '../components/landing/BYOTemplateSection.jsx';
import CompanyResearchSection from '../components/landing/CompanyResearchSection.jsx';
import ApplyAnywhereSection from '../components/landing/ApplyAnywhereSection.jsx';
import JobTrackerSection from '../components/landing/JobTrackerSection.jsx';
import HITLSection from '../components/landing/HITLSection.jsx';
import PricingSection from '../components/landing/PricingSection.jsx';
import FaqSection from '../components/landing/FaqSection.jsx';
import Footer from '../components/landing/Footer.jsx';
import useLatestRelease from '../components/landing/useLatestRelease.js';

export default function Landing() {
  // The prerendered HTML uses the default theme. The head script has already set the visitor's own colors.
  const [theme, setTheme] = useState('dark');
  const release = useLatestRelease();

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

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold focus:text-sm"
        style={{ background: 'var(--primary)', color: 'var(--primary-foreground)' }}
      >
        Skip to content
      </a>
      <Nav theme={theme} toggleTheme={toggleTheme} />

      <main id="main-content" tabIndex={-1}>
        <HeroSection release={release} />
        <DemoVideoSection />
        <OldVsNewSection theme={theme} />
        <ProfileFirstSection />
        <BYOTemplateSection />
        <CompanyResearchSection />
        <ApplyAnywhereSection />
        <JobTrackerSection theme={theme} />
        <HITLSection />
        <PricingSection />
        <FaqSection />
      </main>

      <Footer theme={theme} version={release.version} />
    </div>
  );
}
