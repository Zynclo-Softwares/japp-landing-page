import { faqs } from '../components/landing/FaqSection.jsx';

const SITE_URL = 'https://just-apply.zynclo.com/';
// The same @id as on zynclo.com, so search engines see one company.
const ZYNCLO = { '@id': 'https://zynclo.com/#organization' };

/** schema.org data for the landing page. The questions come from the visible FAQ, so they always match. */
export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      ...ZYNCLO,
      name: 'Zynclo',
      url: 'https://zynclo.com/',
      logo: 'https://zynclo.com/icons/icon-512.png',
      email: 'support@zynclo.com',
      sameAs: ['https://www.linkedin.com/company/zynclo', 'https://github.com/Zynclo-Softwares'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      name: 'Just Apply',
      alternateName: 'Just Apply by Zynclo',
      url: SITE_URL,
      inLanguage: 'en',
      publisher: ZYNCLO,
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}#app`,
      name: 'Just Apply',
      url: SITE_URL,
      image: `${SITE_URL}images/just-apply-logo.png`,
      description: 'Desktop app that researches each company, tailors your resume and cover letter in your own template, and fills out job applications. You approve every document.',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'Job Search Automation',
      operatingSystem: 'macOS, Windows, Linux',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD', description: 'Free to install. Applications use paid credits.' },
      featureList: [
        'Resume and cover letter tailored to each job, in your own template',
        'Company research before every application',
        'Fills out application forms on any job board or career site',
        'Job tracker for every application',
        'You approve every document, and it is built to ask before the final submit',
      ],
      publisher: ZYNCLO,
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}#faq`,
      mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
};
