// SEO route registry and structured data builders (single source of truth)
// Used by both src/entry-server.jsx, scripts/prerender.mjs, and scripts/validate-seo.mjs

import { restaurant } from './restaurant.js';
import { menuGroups } from './menu.js';
import { siteConfig, resolveSiteUrl } from './siteConfig.js';
import { getPublishedPosts, getPostPath } from './posts.js';

function offerFor(item) {
  const price = { price: item.price, priceCurrency: 'VND' };
  const offer = { '@type': 'Offer', ...price };
  if (item.unit) {
    offer.priceSpecification = { '@type': 'UnitPriceSpecification', ...price, unitText: item.unit };
  }
  return offer;
}

export function normalizePath(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  if (pathname === '/404.html') return '/404.html';
  let clean = pathname.split('?')[0].split('#')[0];
  if (!clean.startsWith('/')) clean = `/${clean}`;
  clean = clean.replace(/\/+/g, '/');
  if (clean.endsWith('/index.html')) {
    clean = clean.slice(0, -'index.html'.length);
  }
  if (!clean.endsWith('/')) clean = `${clean}/`;
  return clean;
}

export const staticRoutes = [
  {
    path: '/',
    pageKey: 'home',
    dlnStage: 'Hub',
    anchorText: 'Trang chủ',
    h1: 'Bánh cuốn nóng & món ngon buổi sáng',
    seoTitle: 'Bánh Cuốn Nóng Ngọc Dung — 353D Lã Xuân Oai, Long Phước',
    metaDescription: 'Bánh Cuốn Nóng Ngọc Dung tại 353D Lã Xuân Oai, Long Phước. Bánh cuốn nóng, bún chả Hà Nội, bún mọc từ 30.000đ. Mở cửa 05:00–10:30 hằng ngày.',
    robots: 'index, follow',
    ogType: 'website',
    priority: '1.0',
    changefreq: 'weekly',
    lastmod: '2026-12-30',
    breadcrumbs: [{ name: 'Trang chủ', href: '/' }],
  },
  {
    path: '/thuc-don/',
    pageKey: 'menu',
    ogImage: restaurant.images.bunMocSuon,
    ogImageAlt: 'Bún mọc sườn non trong thực đơn buổi sáng',
    dlnStage: 'C',
    anchorText: 'Thực đơn',
    h1: 'Thực đơn và giá',
    seoTitle: 'Thực đơn bánh cuốn, bún chả và bún mọc ở Long Phước',
    metaDescription: 'Xem thực đơn và bảng giá Bánh Cuốn Nóng Ngọc Dung: món nóng 30.000đ–40.000đ, bánh cuốn ký 60.000đ, bánh ướt ký 50.000đ tại 353D Lã Xuân Oai, Long Phước.',
    robots: 'index, follow',
    ogType: 'website',
    priority: '0.9',
    changefreq: 'weekly',
    lastmod: '2026-12-30',
    breadcrumbs: [
      { name: 'Trang chủ', href: '/' },
      { name: 'Thực đơn', href: '/thuc-don/' },
    ],
  },
  {
    path: '/banh-cuon-ky/',
    pageKey: 'kilo',
    ogImage: restaurant.images.banhCuonKy,
    ogImageAlt: 'Bánh cuốn bán theo ký',
    dlnStage: 'P',
    anchorText: 'Bánh cuốn ký',
    h1: 'Bánh cuốn, bánh ướt theo ký ở Long Phước',
    seoTitle: 'Bánh cuốn theo ký Long Phước | Giá và cách đặt Ngọc Dung',
    metaDescription: 'Ngọc Dung bán bánh cuốn 60.000đ/kg, bánh ướt 50.000đ/kg tại 353D Lã Xuân Oai. Xem giá chả ăn kèm, cách đặt trước và hẹn giờ lấy bánh.',
    robots: 'index, follow',
    ogType: 'website',
    priority: '0.9',
    changefreq: 'monthly',
    lastmod: '2026-12-31',
    breadcrumbs: [
      { name: 'Trang chủ', href: '/' },
      { name: 'Bánh cuốn ký', href: '/banh-cuon-ky/' },
    ],
  },
  {
    path: '/tin-tuc/',
    pageKey: 'news-list',
    ogImage: restaurant.images.bunMoc,
    ogImageAlt: 'Bún mọc chả củ cải trắng',
    dlnStage: 'O',
    anchorText: 'Tin tức',
    h1: 'Tin tức và cẩm nang',
    seoTitle: 'Tin tức & Cập nhật | Bánh Cuốn Nóng Ngọc Dung',
    metaDescription: 'Cập nhật thông báo, giới thiệu món ăn sáng và hướng dẫn đặt bánh cuốn ký tại Bánh Cuốn Nóng Ngọc Dung, 353D Lã Xuân Oai, phường Long Phước.',
    robots: 'index, follow',
    ogType: 'website',
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: '2026-12-30',
    breadcrumbs: [
      { name: 'Trang chủ', href: '/' },
      { name: 'Tin tức', href: '/tin-tuc/' },
    ],
  },
  {
    path: '/lien-he/',
    pageKey: 'contact',
    ogImage: restaurant.images.banhCuon,
    ogImageAlt: 'Bánh cuốn nóng tại Ngọc Dung',
    dlnStage: 'A',
    anchorText: 'Liên hệ',
    h1: 'Liên hệ và chỉ đường',
    seoTitle: 'Liên hệ & Chỉ đường | Bánh Cuốn Nóng Ngọc Dung',
    metaDescription: 'Địa chỉ 353D Lã Xuân Oai, P. Long Phước, TP.HCM. Mở cửa 05:00–10:30 hằng ngày. Gọi 0388 506 360, chat Zalo hoặc mở bản đồ chỉ đường.',
    robots: 'index, follow',
    ogType: 'website',
    priority: '0.9',
    changefreq: 'monthly',
    lastmod: '2026-12-30',
    breadcrumbs: [
      { name: 'Trang chủ', href: '/' },
      { name: 'Liên hệ', href: '/lien-he/' },
    ],
  },
];

export const notFoundRoute = {
  path: '/404.html',
  pageKey: 'not-found',
  dlnStage: 'Error',
  anchorText: 'Không tìm thấy trang',
  h1: 'Không tìm thấy trang bạn yêu cầu',
  seoTitle: 'Không tìm thấy trang | Bánh Cuốn Nóng Ngọc Dung',
  metaDescription: 'Trang bạn đang tìm không tồn tại. Quay lại Trang chủ, Thực đơn hoặc Liên hệ Bánh Cuốn Nóng Ngọc Dung.',
  robots: 'noindex, follow',
  ogType: 'website',
  breadcrumbs: [
    { name: 'Trang chủ', href: '/' },
    { name: 'Không tìm thấy trang', href: '/404.html' },
  ],
};

export function getAllRouteEntries() {
  const postRoutes = getPublishedPosts().map((post) => {
    const path = getPostPath(post.slug);
    return {
      path,
      pageKey: 'news-detail',
      postSlug: post.slug,
      post,
      dlnStage: post.targetDlnStage,
      anchorText: post.title,
      h1: post.title,
      seoTitle: post.seoTitle,
      metaDescription: post.metaDescription,
      robots: post.robots || 'index, follow',
      ogType: 'article',
      ogImage: post.ogImage || post.coverImage?.src || siteConfig.defaultOgImage,
      ogImageAlt: post.coverImage?.alt || siteConfig.defaultOgImageAlt,
      priority: '0.7',
      changefreq: 'monthly',
      lastmod: post.updatedAt || post.publishedAt,
      breadcrumbs: [
        { name: 'Trang chủ', href: '/' },
        { name: 'Tin tức', href: '/tin-tuc/' },
        { name: post.shortTitle || post.title, href: path },
      ],
    };
  });

  return [...staticRoutes, ...postRoutes];
}

export function resolveRoute(pathname) {
  const normalized = normalizePath(pathname);
  if (normalized === '/404.html') return notFoundRoute;
  const all = getAllRouteEntries();
  return all.find((route) => route.path === normalized) || notFoundRoute;
}

export function buildRestaurantSchema(siteUrlOverride) {
  const baseUrl = resolveSiteUrl(siteUrlOverride);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${baseUrl}/#restaurant`,
    name: restaurant.name,
    url: `${baseUrl}/`,
    telephone: restaurant.phoneHref.replace('tel:0', '+84'),
    hasMap: restaurant.mapUrl,
    servesCuisine: 'Vietnamese',
    address: {
      '@type': 'PostalAddress',
      streetAddress: restaurant.address.streetAddress,
      addressLocality: restaurant.address.addressLocality,
      addressRegion: restaurant.address.addressRegion,
      addressCountry: restaurant.address.addressCountry,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: restaurant.openingDaysSchema,
        opens: restaurant.openingHoursDisplay.split('–')[0],
        closes: restaurant.openingHoursDisplay.split('–')[1],
      },
    ],
  };

  if (restaurant.zaloUrl) {
    schema.sameAs = [restaurant.zaloUrl];
  }

  return schema;
}

export function buildBreadcrumbSchema(breadcrumbs, siteUrlOverride) {
  const baseUrl = resolveSiteUrl(siteUrlOverride);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${baseUrl}${crumb.href}`,
    })),
  };
}

export function buildJsonLdForRoute(route, siteUrlOverride) {
  const baseUrl = resolveSiteUrl(siteUrlOverride);
  const items = [];

  if (route.pageKey === 'not-found') return items;

  if (route.pageKey === 'home') {
    items.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: `${baseUrl}/`,
      name: restaurant.name,
      inLanguage: 'vi-VN',
    });
    items.push(buildRestaurantSchema(baseUrl));
    return items;
  }

  if (route.breadcrumbs && route.breadcrumbs.length > 0) {
    items.push(buildBreadcrumbSchema(route.breadcrumbs, baseUrl));
  }

  if (route.pageKey === 'contact') {
    items.push(buildRestaurantSchema(baseUrl));
  }

  if (route.pageKey === 'menu') {
    items.push({
      '@context': 'https://schema.org',
      '@type': 'Menu',
      name: `Thực đơn ${restaurant.name}`,
      url: `${baseUrl}${route.path}`,
      hasMenuSection: menuGroups.map((group) => ({
        '@type': 'MenuSection',
        name: group.title,
        hasMenuItem: group.items.map((item) => ({
          '@type': 'MenuItem',
          name: item.name,
          offers: offerFor(item),
        })),
      })),
    });
  }

  if (route.pageKey === 'kilo') {
    const kiloGroup = menuGroups.find((g) => g.id === 'banh-cuon-banh-uot-theo-ky');
    items.push({
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: 'Bánh cuốn & bánh ướt bán theo ký',
      url: `${baseUrl}${route.path}`,
      itemListElement: (kiloGroup?.items || []).map((item) => ({
        ...offerFor(item),
        itemOffered: { '@type': 'Product', name: item.name },
      })),
    });
  }

  if (route.pageKey === 'news-list') {
    items.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: route.h1,
      url: `${baseUrl}${route.path}`,
      inLanguage: 'vi-VN',
      hasPart: getPublishedPosts().map((post) => ({
        '@type': 'Article',
        headline: post.title,
        url: `${baseUrl}${getPostPath(post.slug)}`,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
      })),
    });
  }

  if (route.pageKey === 'news-detail' && route.post) {
    const post = route.post;
    const imageUrl = `${baseUrl}${post.coverImage?.src || siteConfig.defaultOgImage}`;
    items.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.metaDescription,
      url: `${baseUrl}${route.path}`,
      mainEntityOfPage: `${baseUrl}${route.path}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      inLanguage: 'vi-VN',
      image: [imageUrl],
      author: {
        '@type': 'Organization',
        name: restaurant.name,
        url: `${baseUrl}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: restaurant.name,
        url: `${baseUrl}/`,
      },
    });
  }

  return items;
}
