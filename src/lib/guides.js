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
  {
    slug: 'ai-job-application-tools-compared',
    title: 'AI job application tools compared',
    metaTitle: 'AI Job Application Tools Compared: Simplify, LazyApply & More',
    description: 'Compare Simplify, Jobscan, JobCopilot, LazyApply, LoopCV, Huntr, Teal and Just Apply on price, control and who submits your application.',
    published: '2026-12-26',
    updated: '2026-12-26',
  },
  {
    slug: 'fill-out-workday-applications-faster',
    title: 'How to fill out Workday applications faster',
    metaTitle: 'How to Fill Out Workday Applications Faster | Just Apply',
    description: 'Why Workday asks for a new account each time, what to prepare once, how to fix resume autofill mistakes, and what to check before you submit.',
    published: '2026-12-26',
    updated: '2026-12-26',
  },
  {
    slug: 'can-ai-apply-to-jobs-for-you',
    title: 'Can AI apply to jobs for you, and is it safe?',
    metaTitle: 'Can AI Apply to Jobs for You? What’s Safe and What Isn’t',
    description: 'What AI can do in a job application, what can go wrong, what LinkedIn says about automation, and how to stay in control of what gets sent.',
    published: '2026-12-26',
    updated: '2026-12-26',
  },
  {
    slug: 'track-job-applications',
    title: 'How to keep track of your job applications',
    metaTitle: 'How to Track Your Job Applications (Simple Setup)',
    description: 'The seven things to record for every job application, which statuses to use, when to follow up, and whether you need a spreadsheet or an app.',
    published: '2026-12-26',
    updated: '2026-12-26',
  },
];

export const guidePath = (slug) => `/guides/${slug}/`;
