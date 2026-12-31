// Local QA only. Log allowlisted fields in memory, never send or persist them.
import { restaurant } from './data/restaurant.js';
import { resolveRoute } from './data/seoRoutes.js';

const route = resolveRoute(location.pathname);
const targets = new Map([
  [restaurant.phoneHref, 'click_call'],
  [restaurant.zaloUrl, 'click_zalo'],
  [restaurant.mapUrl, 'click_directions'],
]);
const positions = [
  ['#hero', 'hero'], ['.contact-dock', 'dock'], ['article', 'article'],
  ['header', 'header'], ['footer', 'footer'], ['.contact-section', 'contact'],
  ['.menu-section', 'card'],
];

function report(event, position) {
  const device = innerWidth < 768 ? 'mobile' : innerWidth < 1024 ? 'tablet' : 'desktop';
  console.info('[preview]', { event, page: route.path, position, device });
}

const lastClick = new Map();
function onClick(e) {
  const link = e.target.closest?.('a[href]');
  if (!e.isTrusted || !link) return;
  const event = targets.get(link.href);
  const now = performance.now();
  if (!event || now - lastClick.get(event) < 1000) return;
  lastClick.set(event, now);
  report(event, positions.find(([selector]) => link.closest(selector))?.[1] ?? 'other');
}

let timer;
let viewed = false;
function checkMenu() {
  if (viewed) return;
  const menu = document.querySelector('main .menu-section');
  const rect = menu?.getBoundingClientRect();
  const visible = rect && Math.min(innerHeight, rect.bottom) - Math.max(0, rect.top);
  if (document.hidden || !rect?.height || visible < Math.min(innerHeight, rect.height) / 2) {
    clearTimeout(timer);
    timer = undefined;
  } else {
    timer ??= setTimeout(() => {
      viewed = true;
      report('view_menu', route.pageKey === 'home' ? 'section' : 'page');
    }, 1000);
  }
}

const listeners = new AbortController();
const options = { signal: listeners.signal };
document.addEventListener('click', onClick, { ...options, capture: true });
if (route.pageKey === 'home' || route.pageKey === 'menu') {
  window.addEventListener('scroll', checkMenu, options);
  window.addEventListener('resize', checkMenu, options);
  document.addEventListener('visibilitychange', checkMenu, options);
  const observer = new ResizeObserver(checkMenu);
  observer.observe(document.body);
  import.meta.hot?.dispose(() => observer.disconnect());
}
import.meta.hot?.dispose(() => {
  clearTimeout(timer);
  listeners.abort();
});
