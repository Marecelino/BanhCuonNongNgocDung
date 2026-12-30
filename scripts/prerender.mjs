import fs from 'node:fs';
import { menuGroups, foodSrcSet, heroSizes, dishSizes, coverSizes } from '../src/data/menu.js';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, '.prerender-tmp');
const SSR_ENTRY = path.join(SSR_DIR, 'entry-server.js');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
}

function buildSeoHead(route, baseUrl, siteConfig, jsonLdItems) {
  const isNotFound = route.pageKey === 'not-found';
  const canonicalUrl = isNotFound ? null : `${baseUrl}${route.path}`;
  const ogImagePath = route.ogImage || siteConfig.defaultOgImage;
  const ogImageUrl = `${baseUrl}${ogImagePath}`;
  const ogImageAlt = route.ogImageAlt || siteConfig.defaultOgImageAlt;

  const lines = [
    `<title>${escapeHtml(route.seoTitle)}</title>`,
    `<meta name="description" content="${escapeHtml(route.metaDescription)}" />`,
    `<meta name="robots" content="${escapeHtml(route.robots || 'index, follow')}" />`,
  ];

  if (route.pageKey === 'home') {
    for (const subset of ['vi', 'latin']) {
      lines.push(`<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/be-vietnam-pro-700-${subset}.woff2" />`);
    }
  }

  const firstDish = menuGroups.find(group => group.id === 'mon-nong').items[0];
  const cover = route.post?.coverImage;
  const sizes = { home: heroSizes, menu: dishSizes, 'news-detail': coverSizes }[route.pageKey];
  if (sizes && (route.pageKey !== 'news-detail' || cover?.src)) {
    const sources = cover
      ? foodSrcSet(cover.src, cover.thumbSrc)
      : foodSrcSet(firstDish.image, firstDish.imageThumb);
    lines.push(`<link rel="preload" as="image" type="image/webp" imagesrcset="${escapeHtml(sources)}" imagesizes="${sizes}" fetchpriority="high" />`);
  }

  if (canonicalUrl) {
    lines.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
  }

  lines.push(
    `<meta property="og:type" content="${escapeHtml(route.ogType || 'website')}" />`,
    `<meta property="og:site_name" content="${escapeHtml(siteConfig.siteName)}" />`,
    `<meta property="og:title" content="${escapeHtml(route.seoTitle)}" />`,
    `<meta property="og:description" content="${escapeHtml(route.metaDescription)}" />`,
    `<meta property="og:locale" content="${escapeHtml(siteConfig.locale)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta property="og:image:alt" content="${escapeHtml(ogImageAlt)}" />`,
  );

  if (canonicalUrl) {
    lines.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`);
  }

  lines.push(
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(route.seoTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(route.metaDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
  );

  if (route.pageKey === 'news-detail' && route.post) {
    lines.push(
      `<meta property="article:published_time" content="${escapeHtml(route.post.publishedAt)}" />`,
      `<meta property="article:modified_time" content="${escapeHtml(route.post.updatedAt || route.post.publishedAt)}" />`,
    );
  }

  for (const schemaObj of jsonLdItems) {
    lines.push(`<script type="application/ld+json">${safeJsonLd(schemaObj)}</script>`);
  }

  return lines.join('\n    ');
}

function getOutputFilePath(routePath) {
  if (routePath === '/') {
    return path.join(DIST_DIR, 'index.html');
  }
  if (routePath === '/404.html') {
    return path.join(DIST_DIR, '404.html');
  }
  const trimmed = routePath.replace(/^\/+|\/+$/g, '');
  return path.join(DIST_DIR, trimmed, 'index.html');
}

function buildSitemapXml(routes, baseUrl) {
  const indexable = routes.filter(
    (route) =>
      route.pageKey !== 'not-found' &&
      !(route.robots || 'index, follow').toLowerCase().includes('noindex'),
  );

  const entries = indexable.map((route) => {
    const loc = `${baseUrl}${route.path}`;
    const lastmod = route.lastmod ? `\n    <lastmod>${escapeXml(route.lastmod)}</lastmod>` : '';
    const changefreq = route.changefreq ? `\n    <changefreq>${escapeXml(route.changefreq)}</changefreq>` : '';
    const priority = route.priority ? `\n    <priority>${escapeXml(route.priority)}</priority>` : '';
    return `  <url>\n    <loc>${escapeXml(loc)}</loc>${lastmod}${changefreq}${priority}\n  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
}

async function run() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing Vite client output at ${TEMPLATE_PATH}. Run "vite build" first.`);
  }
  if (!fs.existsSync(SSR_ENTRY)) {
    throw new Error(`Missing SSR bundle at ${SSR_ENTRY}. Run "vite build --ssr" first.`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  // Avoid a render-blocking round trip on image-led entry pages. Only inline
  // Vite's local stylesheet. Its font URLs are absolute from the site root.
  const inlineTemplate = template.replace(
    /<link rel="stylesheet" crossorigin href="\/(assets\/[\w.-]+\.css)">/g,
    (_, file) => `<style>${fs.readFileSync(path.join(DIST_DIR, file), 'utf8')}</style>`,
  );
  const headPattern = /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/;
  const rootPattern = /<div id="root">[\s\S]*?<\/div>/;

  if (!headPattern.test(template)) {
    throw new Error('Template index.html is missing <!-- SEO_HEAD_START/END --> markers.');
  }
  if (!rootPattern.test(template)) {
    throw new Error('Template index.html is missing <div id="root"> container.');
  }

  const ssrModule = await import(pathToFileURL(SSR_ENTRY).href);
  const { render, getAllRouteEntries, notFoundRoute, buildJsonLdForRoute, siteConfig, resolveSiteUrl } = ssrModule;

  const baseUrl = resolveSiteUrl(process.env.SITE_URL);
  const routes = getAllRouteEntries();
  const allToRender = [...routes, notFoundRoute];

  for (const route of allToRender) {
    const appHtml = render(route.path);
    const jsonLdItems = buildJsonLdForRoute(route, baseUrl);
    const seoHead = buildSeoHead(route, baseUrl, siteConfig, jsonLdItems);

    // Let the static first screen load before the hydration bundle.
    const pageTemplate = ['home', 'menu', 'news-detail'].includes(route.pageKey)
      ? inlineTemplate
      : template;
    const outputHtml = pageTemplate
      .replace('<script type="module"', '<script type="module" fetchpriority="low"')
      .replace(headPattern, `<!-- SEO_HEAD_START -->\n    ${seoHead}\n    <!-- SEO_HEAD_END -->`)
      .replace(rootPattern, `<div id="root">${appHtml}</div>`);

    const outFile = getOutputFilePath(route.path);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, outputHtml, 'utf8');
    console.log(`[prerender] ${route.path} -> ${path.relative(ROOT_DIR, outFile)}`);
  }

  const sitemapXml = buildSitemapXml(routes, baseUrl);
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  console.log(`[prerender] sitemap.xml generated (${routes.length} routes inspected)`);

  const robotsTxt = `User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf8');
  console.log(`[prerender] robots.txt updated for ${baseUrl}`);

  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log('[prerender] Done.');
}

run().catch((err) => {
  console.error('[prerender] FAILED:', err);
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  process.exit(1);
});
