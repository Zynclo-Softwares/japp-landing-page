import { guidePath, guides } from './guides.js';

const SITE = 'https://just-apply.zynclo.com';
const ZYNCLO = { '@type': 'Organization', '@id': 'https://zynclo.com/#organization', name: 'Zynclo', url: 'https://zynclo.com/' };
const crumb = (position, name, path) => ({ '@type': 'ListItem', position, name, item: SITE + path });

/** Every page under /guides, with the metadata scripts/prerender.mjs writes into its head. */
export const guidePages = [
  {
    path: '/guides/',
    title: 'Job Application Guides | Just Apply',
    description: 'Practical guides to tailoring your resume and applying for jobs, from the team behind Just Apply.',
    type: 'website',
    data: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Job application guides', url: `${SITE}/guides/`, publisher: ZYNCLO },
  },
  ...guides.map(({ slug, title, metaTitle, description, published, updated }) => ({
    path: guidePath(slug),
    title: metaTitle,
    description,
    type: 'article',
    data: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: title,
          description,
          image: `${SITE}/images/social-card.png`,
          datePublished: published,
          dateModified: updated,
          author: ZYNCLO,
          publisher: ZYNCLO,
          mainEntityOfPage: SITE + guidePath(slug),
        },
        { '@type': 'BreadcrumbList', itemListElement: [crumb(1, 'Just Apply', '/'), crumb(2, 'Guides', '/guides/'), crumb(3, title, guidePath(slug))] },
      ],
    },
  })),
];
