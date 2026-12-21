# Just Apply landing page

Static React and Vite site for [Just Apply](https://just-apply.zynclo.com/).

## Local development

Use Node.js 24 and npm, matching the deployment workflow. No account, API key, or `.env` file is needed to build the site.

```sh
npm ci
npm run dev
```

Run `npm run lint` and `npm run typecheck` to check the source. Run `npm run build` followed by `npm run preview` to test the production build.

## Hosting and downloads

Pushes to `main` run `.github/workflows/deploy.yml`, which publishes `dist/` to GitHub Pages. `public/CNAME` sets the custom domain, and `public/images/` contains the icons, social image and theme-specific screenshots.

The download buttons read the public release index from `https://just-apply-app.zynclo.com/api/downloads/latest`. On localhost, use Vite's dev or preview server so the public index is available through its proxy. Production requests go directly to the release service. If it is unavailable, the page still loads and shows a download availability message.
