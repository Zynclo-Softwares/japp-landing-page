import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from '@/App.jsx';

export { structuredData } from '@/lib/structured-data.js';
export { guidePages } from '@/lib/guide-pages.js';
export { testersPage } from '@/lib/testers.js';

export const render = (url) => renderToString(
  <StaticRouter location={url}>
    <App />
  </StaticRouter>
);
