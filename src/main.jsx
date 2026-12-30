import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

const rootEl = document.getElementById('root');
const pathname = window.location.pathname;
const appNode = (
  <StrictMode>
    <App pathname={pathname} />
  </StrictMode>
);

if (rootEl.hasChildNodes() && rootEl.firstElementChild) {
  hydrateRoot(rootEl, appNode);
} else {
  createRoot(rootEl).render(appNode);
}
