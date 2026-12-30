// Single source of truth for site-wide SEO, domain, and DLN navigation
// Override SITE_URL at build time (e.g., when moving to a custom domain)

export const DEFAULT_SITE_URL = 'https://banh-cuon-nong-ngoc-dung.vercel.app';

export const siteConfig = {
  siteUrl: DEFAULT_SITE_URL,
  siteName: 'Bánh Cuốn Nóng Ngọc Dung',
  siteTagline: 'Món ngon ăn sáng',
  locale: 'vi_VN',
  language: 'vi',
  defaultOgImage: '/images/menu/banh-cuon-nong.webp',
  defaultOgImageAlt: 'Đĩa bánh cuốn nóng kèm chả lụa, nem rán và hành phi tại Bánh Cuốn Nóng Ngọc Dung',
  allowedExternalHosts: ['maps.app.goo.gl', 'www.google.com', 'zalo.me'],
};

// Decision Ladder Navigation (DLN) — max 4 core strategic URLs in V1.5
// Stage R (/hinh-anh/ or /gioi-thieu/) is held until enough real photos or verified history exist.
export const primaryNavItems = [
  {
    href: '/thuc-don/',
    label: 'Thực đơn',
    dlnStage: 'C',
    description: 'Xem đầy đủ món nóng, bán theo ký và bảng giá',
  },
  {
    href: '/banh-cuon-ky/',
    label: 'Bánh cuốn ký',
    dlnStage: 'P',
    description: 'Đặt trước bánh cuốn ký & bánh ướt ký cho gia đình',
  },
  {
    href: '/lien-he/',
    label: 'Liên hệ',
    dlnStage: 'A',
    description: 'Địa chỉ 353D Lã Xuân Oai, giờ mở cửa & chỉ đường',
  },
  {
    href: '/tin-tuc/',
    label: 'Tin tức',
    dlnStage: 'O',
    description: 'Thông báo mới, giới thiệu món và hướng dẫn đặt bánh',
  },
];

export const newsCategories = {
  'thong-bao': { id: 'thong-bao', label: 'Thông báo', tone: 'notice' },
  'thuc-don': { id: 'thuc-don', label: 'Thực đơn', tone: 'menu' },
  'cam-nang': { id: 'cam-nang', label: 'Cẩm nang', tone: 'guide' },
};

export function getNewsCategoryList() {
  return Object.values(newsCategories);
}

export function resolveSiteUrl(overrideUrl) {
  const raw = (overrideUrl || siteConfig.siteUrl).trim();
  return raw.replace(/\/+$/, '');
}
