import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export {
  getAllRouteEntries,
  notFoundRoute,
  buildJsonLdForRoute,
} from './data/seoRoutes.js';
export { siteConfig, resolveSiteUrl } from './data/siteConfig.js';

export function render(urlPath = '/') {
  return renderToString(
    <StrictMode>
      <App pathname={urlPath} />
    </StrictMode>,
  );
}
