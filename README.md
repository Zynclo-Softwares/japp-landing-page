# Just Apply landing page

Static React and Vite site for [Just Apply](https://just-apply.zynclo.com/).

## Local development

Use Node.js 24 and npm, matching the deployment workflow. No account, API key, or `.env` file is needed to build the site.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run typecheck` to check the source. Run `npm run build` followed by `npm run preview` to test the production build.

## Search engines

`npm run build` also runs `scripts/prerender.mjs`, which puts the full page content into `dist/index.html` and writes `404.html`. Titles and descriptions are in `index.html`. The schema.org data is in `src/lib/structured-data.js` and reuses the questions from `FaqSection.jsx`. Update its price there if Just Apply stops being free to install.

Anything rendered on the landing page must give the same output at build time and in the browser. Read `window`, `document` or `navigator` in effects and event handlers, not during render.

## Testers page

`/testers/` is the sign-up for the testing program. Its text is in `src/pages/testers/`. The server address, the Discord invite link and the page's title are in `src/lib/testers.js`. While the invite link is empty, the page says that we send the invite. To try the form against another server, set `VITE_TESTERS_API` for `npm run dev` or `npm run build`.

## Hosting and downloads

Pushes to `main` run `.github/workflows/deploy.yml`, which publishes `dist/` to GitHub Pages. `public/CNAME` sets the custom domain, and `public/images/` contains the icons, social image and theme-specific screenshots.

The download buttons read the public release index from `https://just-apply-app.zynclo.com/api/downloads/latest`. On localhost, use Vite's dev or preview server so the public index is available through its proxy. Production requests go directly to the release service. If it is unavailable, the page still loads and shows a download availability message.

The build also puts the current installer links into the page. Every hour, `.github/workflows/refresh-after-release.yml` compares the live page with the release index and starts a deploy if a newer release is out. GitHub pauses scheduled workflows in public repositories after 60 days without a commit and sends an email. Turn it back on from the Actions tab.
