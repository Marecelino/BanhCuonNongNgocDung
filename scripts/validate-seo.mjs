import { restaurant } from '../src/data/restaurant.js';
import { menuGroups, formatVnd } from '../src/data/menu.js';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const SRC_DIR = path.join(ROOT_DIR, 'src');

const errors = [];
const warnings = [];

function addError(msg) {
  errors.push(msg);
}

function addWarning(msg) {
  warnings.push(msg);
}

function validateAssetsAndContact(route, html, schemas, baseUrl) {
  const sources = [...html.matchAll(/<(?:img|source)\b[^>]*?\s(?:src|srcSet)="([^"]+)"/gi)];
  const images = sources.flatMap(match => match[1].split(',').map(entry => entry.trim().split(/\s+/)[0]));
  const og = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  if (!og?.startsWith(baseUrl + '/')) addError('[seo] Missing local og:image on ' + route.path);
  else images.push(og.slice(baseUrl.length));
  for (const src of new Set(images)) {
    if (!/^\/(images|icons)\//.test(src) || !fs.existsSync(path.join(DIST_DIR, src))) {
      addError('[assets] Expected local asset ' + src + ' on ' + route.path);
    }
  }
  for (const href of [restaurant.phoneHref, restaurant.zaloUrl, restaurant.mapUrl]) {
    if (href && !html.includes('href="' + href + '"')) addError('[contact] Missing ' + href + ' on ' + route.path);
  }
  if (!['home', 'contact'].includes(route.pageKey)) return;
  const shop = schemas.find(schema => schema['@type'] === 'Restaurant');
  const hours = shop?.openingHoursSpecification?.[0];
  if (shop?.name !== restaurant.name || shop.hasMap !== restaurant.mapUrl ||
      shop.telephone !== restaurant.phoneHref.replace('tel:0', '+84') ||
      shop.address?.streetAddress !== restaurant.address.streetAddress ||
      [hours?.opens, hours?.closes].join('–') !== restaurant.openingHoursDisplay ||
      hours?.dayOfWeek?.join() !== restaurant.openingDaysSchema.join()) {
    addError('[schema] Restaurant details differ on ' + route.path);
  }
}

function validatePrices(route, html, schemas) {
  if (!['home', 'menu', 'kilo'].includes(route.pageKey)) return;
  const menu = schemas.find(node => node['@type'] === 'Menu');
  const catalog = schemas.find(node => node['@type'] === 'OfferCatalog');
  const offers = menu?.hasMenuSection.flatMap(section =>
    section.hasMenuItem.map(item => [item.name, item.offers]))
    ?? catalog?.itemListElement.map(offer => [offer.itemOffered.name, offer]) ?? [];
  const rows = [...html.matchAll(/<li class="menu-item-row">([\s\S]*?)<\/li>/g)]
    .map(match => decodeHtmlAttr(match[1].replace(/<[^>]*>/g, '')).replace(/\s/g, ''));
  // The home page lists hot dishes only on cards. Check the full card
  // content on both pages even when CSS limits the visible description.
  if (route.pageKey !== 'kilo') {
    const dishes = menuGroups.find(group => group.id === 'mon-nong').items;
    const cards = [...html.matchAll(/<article class="menu-dish-card">([\s\S]*?)<\/article>/g)];
    if (cards.length !== dishes.length) addError('[menu] Card count on ' + route.path);
    for (const [index, item] of dishes.entries()) {
      const card = cards[index]?.[1] ?? '';
      const title = decodeHtmlAttr(card.match(/class="menu-dish-card__title">([^<]+)/)?.[1] ?? '');
      const price = card.match(/class="menu-dish-card__price tabular-nums">([^<]+)/)?.[1];
      const description = decodeHtmlAttr(card.match(/class="menu-dish-card__description">([^<]+)/)?.[1] ?? '');
      if (title !== item.name || price !== formatVnd(item.price) || description !== item.description) {
        addError('[menu] Incorrect card for ' + item.name + ' on ' + route.path);
      }
      if (route.pageKey === 'home') rows.push((title + price).replace(/\s/g, ''));
    }
  }
  const groups = route.pageKey === 'kilo' ? menuGroups.slice(1) : menuGroups;
  const expected = groups.flatMap(group => group.items);
  const structured = route.pageKey === 'kilo' ? groups[0].items : expected;
  if (rows.length !== expected.length) addError('[menu] Unexpected row count on ' + route.path);
  for (const item of expected) {
    const label = item.name + formatVnd(item.price) + (item.unit ? '/' + item.unit : '');
    if (!rows.includes(label.replace(/\s/g, ''))) addError('[menu] Check ' + item.name + ' on ' + route.path);
  }
  if (route.pageKey === 'home') return;
  if (offers.length !== structured.length) addError('[schema] Offer count on ' + route.path);
  for (const item of structured) {
    const offer = offers.find(([name]) => name === item.name)?.[1];
    const spec = offer?.priceSpecification;
    if (offer?.price !== item.price || offer.priceCurrency !== 'VND' || 'unitText' in offer ||
        (item.unit && (spec?.['@type'] !== 'UnitPriceSpecification' || spec.unitText !== item.unit ||
          spec.price !== item.price || spec.priceCurrency !== 'VND'))) {
      addError('[schema] Incorrect offer for ' + item.name + ' on ' + route.path);
    }
  }
}

function walkFiles(dir, exts) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (!exts || exts.includes(path.extname(entry.name))) {
      results.push(full);
    }
  }
  return results;
}

function decodeHtmlAttr(val = '') {
  return val
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function normalizeInternalHref(href) {
  if (!href) return null;
  if (href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:')) return null;
  if (href.startsWith('http://') || href.startsWith('https://')) return null;
  const clean = href.split('#')[0].split('?')[0];
  if (!clean.startsWith('/')) return null;
  if (clean === '/404.html') return '/404.html';
  return clean.endsWith('/') ? clean : `${clean}/`;
}

function routePathToDistHtml(routePath) {
  if (routePath === '/') return path.join(DIST_DIR, 'index.html');
  if (routePath === '/404.html') return path.join(DIST_DIR, '404.html');
  const trimmed = routePath.replace(/^\/+|\/+$/g, '');
  return path.join(DIST_DIR, trimmed, 'index.html');
}

async function run() {
  const postsMod = await import(pathToFileURL(path.join(SRC_DIR, 'data', 'posts.js')).href);
  const configMod = await import(pathToFileURL(path.join(SRC_DIR, 'data', 'siteConfig.js')).href);
  const routesMod = await import(pathToFileURL(path.join(SRC_DIR, 'data', 'seoRoutes.js')).href);

  const { posts } = postsMod;
  const { siteConfig, newsCategories, resolveSiteUrl } = configMod;
  const { getAllRouteEntries, notFoundRoute } = routesMod;

  const baseUrl = resolveSiteUrl(process.env.SITE_URL);
  const validCategories = new Set(Object.keys(newsCategories));
  const validStages = new Set(['O', 'C', 'P', 'R', 'A']);

  // 1. Security scan in src/
  const srcFiles = walkFiles(SRC_DIR, ['.js', '.jsx', '.mjs']);
  for (const file of srcFiles) {
    const content = fs.readFileSync(file, 'utf8');
    const rel = path.relative(ROOT_DIR, file);
    if (/dangerouslySetInnerHTML\s*=/.test(content)) {
      addError(`[security] Forbidden dangerouslySetInnerHTML found in ${rel}`);
    }
    if (/\beval\s*\(/.test(content) || /\bnew\s+Function\s*\(/.test(content)) {
      addError(`[security] Forbidden dynamic code execution found in ${rel}`);
    }
    if (/javascript\s*:/i.test(content)) {
      addError(`[security] Forbidden javascript: URI found in ${rel}`);
    }
  }

  // 2. Validate posts.js metadata & content integrity
  const seenSlugs = new Set();
  const seenIds = new Set();
  for (const post of posts) {
    if (seenIds.has(post.id)) addError(`[posts] Duplicate post id: "${post.id}"`);
    seenIds.add(post.id);

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(post.slug)) {
      addError(`[posts] Invalid non-ASCII/kebab-case slug: "${post.slug}"`);
    }
    if (seenSlugs.has(post.slug)) addError(`[posts] Duplicate slug: "${post.slug}"`);
    seenSlugs.add(post.slug);

    if (!validCategories.has(post.category)) {
      addError(`[posts] Unknown category "${post.category}" in "${post.slug}"`);
    }
    if (!validStages.has(post.targetDlnStage)) {
      addError(`[posts] Invalid targetDlnStage "${post.targetDlnStage}" in "${post.slug}"`);
    }

    if (post.status === 'published') {
      if (!post.coverImage || post.coverImage.status !== 'owner-photo') {
        addError(`[posts] Published post "${post.slug}" must use coverImage.status="owner-photo" (no placeholders).`);
      } else {
        const assetPath = path.join(PUBLIC_DIR, post.coverImage.src.replace(/^\/+/, ''));
        if (!fs.existsSync(assetPath)) {
          addError(`[posts] Missing cover image asset for "${post.slug}": ${post.coverImage.src}`);
        }
        if (!post.coverImage.alt || post.coverImage.alt.trim().length < 5) {
          addError(`[posts] Published post "${post.slug}" needs descriptive coverImage.alt`);
        }
      }
      if (post.ogImage) {
        const ogAssetPath = path.join(PUBLIC_DIR, post.ogImage.replace(/^\/+/, ''));
        if (!fs.existsSync(ogAssetPath)) {
          addError(`[posts] Missing ogImage asset for "${post.slug}": ${post.ogImage}`);
        }
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(post.publishedAt || '')) {
        addError(`[posts] Invalid publishedAt date in "${post.slug}"`);
      }
      if (!Array.isArray(post.blocks) || post.blocks.length === 0) {
        addError(`[posts] Published post "${post.slug}" has no content blocks.`);
      }
      for (const block of post.blocks || []) {
        if (block.type === 'image' && block.status !== 'owner-photo') {
          addError(`[posts] Published post "${post.slug}" contains placeholder inline image.`);
        }
        if (block.type === 'internalLink' && !String(block.href || '').startsWith('/')) {
          addError(`[posts] Invalid internalLink href "${block.href}" in "${post.slug}"`);
        }
      }
    }
  }

  // 3. Validate built dist/ HTML files (skipped gracefully only if dist/ does not exist)
  if (!fs.existsSync(DIST_DIR)) {
    addError('[build] Missing dist/ directory. Run npm run build first.');
  } else {
    const routes = getAllRouteEntries();
    const validPaths = new Set(routes.map((r) => r.path));
    const seenTitles = new Map();
    const seenDescs = new Map();
    const linkGraph = new Map();
    const inlinks = new Map();

    for (const r of routes) {
      linkGraph.set(r.path, new Set());
      inlinks.set(r.path, 0);
    }

    const routesToCheck = [...routes, notFoundRoute];

    for (const route of routesToCheck) {
      const htmlPath = routePathToDistHtml(route.path);
      if (!fs.existsSync(htmlPath)) {
        addError(`[dist] Missing prerendered HTML for ${route.path}: ${path.relative(ROOT_DIR, htmlPath)}`);
        continue;
      }

      const html = fs.readFileSync(htmlPath, 'utf8');

      // Title
      const titleMatch = /<title>([\s\S]*?)<\/title>/i.exec(html);
      const title = titleMatch ? decodeHtmlAttr(titleMatch[1].trim()) : '';
      if (!title) {
        addError(`[seo] Missing <title> on ${route.path}`);
      } else {
        if (route.pageKey !== 'not-found') {
          if (seenTitles.has(title)) {
            addError(`[seo] Duplicate <title> on ${route.path} and ${seenTitles.get(title)}: "${title}"`);
          }
          seenTitles.set(title, route.path);
          if (title.length > 60) {
            addWarning(`[seo] Long <title> (${title.length} chars, target 45–60) on ${route.path}: "${title}"`);
          } else if (title.length < 45) {
            addWarning(`[seo] Short <title> (${title.length} chars, target 45–60) on ${route.path}: "${title}"`);
          }
        }
      }

      // Meta description
      const descMatch = /<meta\s+name="description"\s+content="([^"]*)"/i.exec(html);
      const desc = descMatch ? decodeHtmlAttr(descMatch[1].trim()) : '';
      if (!desc) {
        addError(`[seo] Missing meta description on ${route.path}`);
      } else if (route.pageKey !== 'not-found') {
        if (seenDescs.has(desc)) {
          addError(`[seo] Duplicate meta description on ${route.path} and ${seenDescs.get(desc)}`);
        }
        seenDescs.set(desc, route.path);
        if (desc.length > 155) {
          addWarning(`[seo] Long meta description (${desc.length} chars, target 110–155) on ${route.path}`);
        } else if (desc.length < 110) {
          addWarning(`[seo] Short meta description (${desc.length} chars, target 110–155) on ${route.path}`);
        }
      }

      // Canonical
      const canonicalMatch = /<link\s+rel="canonical"\s+href="([^"]*)"/i.exec(html);
      if (route.pageKey === 'not-found') {
        if (canonicalMatch) addError('[seo] 404.html should not declare a canonical URL.');
      } else {
        const expectedCanonical = `${baseUrl}${route.path}`;
        const actualCanonical = canonicalMatch ? decodeHtmlAttr(canonicalMatch[1]) : '';
        if (actualCanonical !== expectedCanonical) {
          addError(`[seo] Canonical mismatch on ${route.path}: expected "${expectedCanonical}", got "${actualCanonical}"`);
        }
      }

      // JSON-LD parse check
      const ldRegex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
      let ldMatch;
      const schemas = [];
      while ((ldMatch = ldRegex.exec(html)) !== null) {
        try {
          schemas.push(JSON.parse(ldMatch[1]));
        } catch (err) {
          addError(`[schema] Invalid JSON-LD on ${route.path}: ${err.message}`);
        }
      }
      if (route.pageKey !== 'not-found' && schemas.length === 0) {
        addError(`[schema] Missing JSON-LD on ${route.path}`);
      }

      validatePrices(route, html, schemas);
      validateAssetsAndContact(route, html, schemas, baseUrl);

      // Heading hierarchy check (strict: exactly 1 H1, no skipped levels)
      const headingMatches = [...html.matchAll(/<h([1-6])\b[^>]*>/gi)].map((m) => Number(m[1]));
      const h1Count = headingMatches.filter((level) => level === 1).length;
      if (h1Count !== 1) {
        addError(`[a11y] Expected exactly 1 <h1> on ${route.path}, found ${h1Count}`);
      }
      for (let i = 1; i < headingMatches.length; i += 1) {
        if (headingMatches[i] > headingMatches[i - 1] + 1) {
          addWarning(`[a11y] Heading jump h${headingMatches[i - 1]} -> h${headingMatches[i]} on ${route.path}`);
        }
      }

      // Strip scripts/styles for content integrity checks
      const bodyOnly = html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ');

      if (/\b315\s*,?\s*(đường\s*)?Lã\s*Xuân\s*Oai/i.test(bodyOnly)) {
        addError(`[integrity] Outdated street number "315 Lã Xuân Oai" appeared on ${route.path}`);
      }
      if (/Long\s*Trường/i.test(bodyOnly)) {
        addWarning(`[integrity] Mention of "Long Trường" detected on ${route.path} — verify it is not used as primary address.`);
      }

      // Anchor checks (internal link graph + external safety)
      const anchorRegex = /<a\b([^>]*)>/gi;
      let aMatch;
      while ((aMatch = anchorRegex.exec(html)) !== null) {
        const attrs = aMatch[1];
        const hrefMatch = /\bhref="([^"]*)"/i.exec(attrs);
        if (!hrefMatch) continue;
        const href = decodeHtmlAttr(hrefMatch[1]);

        if (/^javascript:/i.test(href)) {
          addError(`[security] Unsafe javascript: href on ${route.path}`);
          continue;
        }

        if (/^https?:\/\//i.test(href)) {
          try {
            const parsed = new URL(href);
            if (parsed.protocol !== 'https:') {
              addWarning(`[security] Non-HTTPS external link on ${route.path}: ${href}`);
            }
            if (!siteConfig.allowedExternalHosts.includes(parsed.hostname)) {
              addWarning(`[security] External host not in allowlist on ${route.path}: ${parsed.hostname}`);
            }
          } catch {
            addError(`[security] Malformed external URL on ${route.path}: ${href}`);
          }
          if (/\btarget="_blank"/i.test(attrs)) {
            const relMatch = /\brel="([^"]*)"/i.exec(attrs);
            const relTokens = new Set((relMatch?.[1] || '').toLowerCase().split(/\s+/));
            if (!relTokens.has('noopener') || !relTokens.has('noreferrer')) {
              addError(`[security] target="_blank" link missing rel="noopener noreferrer" on ${route.path}: ${href}`);
            }
          }
          continue;
        }

        const internalTarget = normalizeInternalHref(href);
        if (!internalTarget) continue;

        if (!validPaths.has(internalTarget)) {
          addError(`[links] Broken internal link on ${route.path} -> ${internalTarget}`);
        } else if (route.pageKey !== 'not-found') {
          linkGraph.get(route.path).add(internalTarget);
        }
      }
    }

    // Count unique page inlinks
    for (const [fromPath, targets] of linkGraph.entries()) {
      for (const target of targets) {
        if (target !== fromPath && inlinks.has(target)) {
          inlinks.set(target, inlinks.get(target) + 1);
        }
      }
    }

    // Compute Click Depth via BFS from "/"
    const depth = new Map();
    if (linkGraph.has('/')) {
      depth.set('/', 0);
      const queue = ['/'];
      while (queue.length > 0) {
        const current = queue.shift();
        const nextDepth = depth.get(current) + 1;
        for (const neighbor of linkGraph.get(current) || []) {
          if (!depth.has(neighbor)) {
            depth.set(neighbor, nextDepth);
            queue.push(neighbor);
          }
        }
      }
    }

    // Check sitemap.xml and robots.txt
    const sitemapPath = path.join(DIST_DIR, 'sitemap.xml');
    if (!fs.existsSync(sitemapPath)) {
      addError('[seo] Missing dist/sitemap.xml');
    } else {
      const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
      for (const r of routes) {
        const isNoindex = (r.robots || '').toLowerCase().includes('noindex');
        const expectedLoc = `<loc>${baseUrl}${r.path}</loc>`;
        if (!isNoindex && !sitemapXml.includes(expectedLoc)) {
          addError(`[sitemap] Indexable route missing from sitemap.xml: ${r.path}`);
        }
        if (isNoindex && sitemapXml.includes(expectedLoc)) {
          addError(`[sitemap] Noindex route should not appear in sitemap.xml: ${r.path}`);
        }
      }
    }

    const robotsPath = path.join(DIST_DIR, 'robots.txt');
    if (!fs.existsSync(robotsPath)) {
      addError('[seo] Missing dist/robots.txt');
    } else {
      const robots = fs.readFileSync(robotsPath, 'utf8');
      if (!robots.includes(`Sitemap: ${baseUrl}/sitemap.xml`)) {
        addError(`[seo] dist/robots.txt missing expected Sitemap directive for ${baseUrl}`);
      }
    }

    // Print Map of Content & Click Depth Report
    console.log('\n=== Map of Content & Click Depth Audit ===');
    console.log('Stage | Depth | Inlinks | Robots        | URL');
    console.log('------|-------|---------|---------------|-----------------------------------------------');
    for (const r of routes) {
      const d = depth.has(r.path) ? String(depth.get(r.path)) : 'ORPHAN';
      const ic = String(inlinks.get(r.path) ?? 0);
      const stage = String(r.dlnStage).padEnd(5);
      const dCol = d.padEnd(5);
      const iCol = ic.padEnd(7);
      const robCol = String(r.robots || 'index, follow').padEnd(13);
      console.log(`${stage} | ${dCol} | ${iCol} | ${robCol} | ${r.path}`);
      if (d === 'ORPHAN') {
        addError(`[links] Orphan page with no internal path from "/": ${r.path}`);
      } else if (['O', 'C', 'P', 'R', 'A'].includes(r.dlnStage) && r.pageKey !== 'news-detail' && Number(d) > 1) {
        addWarning(`[links] Strategic DLN page ${r.path} has Click Depth ${d} (target: 1).`);
      } else if (Number(d) > 2) {
        addWarning(`[links] Page ${r.path} has Click Depth ${d} (target: <= 2).`);
      }
    }
    console.log('');
  }

  for (const w of warnings) {
    console.warn(`WARN: ${w}`);
  }
  for (const e of errors) {
    console.error(`ERROR: ${e}`);
  }

  console.log(`SEO Validation summary: ${errors.length} error(s), ${warnings.length} warning(s).`);
  if (errors.length > 0) process.exit(1);
}

run().catch((err) => {
  console.error('[validate-seo] FAILED:', err);
  process.exit(1);
});
