// One entry per guide. The routes, guides list, page metadata, structured data and sitemap all read this.
export const guides = [
  {
    slug: 'tailor-resume-to-job-post',
    title: 'How to tailor your resume to a job post',
    metaTitle: 'How to Tailor Your Resume to a Job Post (With Example)',
    description: 'Match your resume to a job post in six steps, with a worked before-and-after example, a final checklist, and advice on keeping your own design.',
    published: '2026-12-26',
    updated: '2026-12-26',
  },
];

export const guidePath = (slug) => `/guides/${slug}/`;
