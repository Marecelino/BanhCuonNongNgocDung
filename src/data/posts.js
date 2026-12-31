import { localSeoPosts } from './localSeoPosts.js';
import { restaurant } from './restaurant.js';
import { menuGroups, formatVnd } from './menu.js';

const breakfast = menuGroups.find(({ id }) => id === 'mon-nong').items;
const hotPrice = (id) => formatVnd(breakfast.find((item) => item.id === id).price);

// Structured news posts — V1 static local data
// SECURITY RULE: Never insert raw HTML strings or use dangerouslySetInnerHTML.
// All article content uses structured blocks rendered safely by React text interpolation.
// Content integrity: strictly verified facts only (no invented parking, delivery,
// recipes, reviews, promotions, awards, or unconfirmed menu additions).
//
// Planned draft outlines live in src/data/postDrafts.js (kept out of production bundle).

export const posts = [
  ...localSeoPosts,
  {
    id: "huong-dan-dat-banh-cuon-ky-long-phuoc",
    slug: "huong-dan-dat-banh-cuon-ky-long-phuoc",
    relatedSlugs: ["banh-uot-theo-ky-long-phuoc", "cha-an-kem-banh-cuon-mieng-hay-cay"],
    status: "published",
    featured: true,
    category: "cam-nang",
    targetDlnStage: "P",
    title: "Nhắn Zalo đặt bánh theo ký cần ghi gì?",
    seoTitle: "Mẫu tin nhắn đặt bánh cuốn ký qua Zalo | Ngọc Dung",
    metaDescription: "Mẫu tin nhắn đặt bánh cuốn hoặc bánh ướt theo ký qua Zalo 0388 506 360. Ghi rõ loại bánh, số ký và giờ muốn ghé lấy tại Long Phước.",
    robots: "index, follow",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-30",
    excerpt: "Điền loại bánh, số ký và giờ muốn lấy vào mẫu tin nhắn bên dưới.",
    coverImage: {
      src: "/images/menu/banh-cuon-ky.webp",
      thumbSrc: "/images/menu/banh-cuon-ky-thumb.webp",
      fallbackSrc: "/images/menu/banh-cuon-ky.jpg",
      width: 600,
      height: 450,
      alt: "Đĩa bánh cuốn rắc hành phi và rau thơm",
      status: "owner-photo"
    },
    relatedLinks: [
      {
        href: "/banh-cuon-ky/",
        anchorText: "Xem giá bánh cuốn và bánh ướt theo ký"
      },
      {
        href: "/thuc-don/",
        anchorText: "Xem thực đơn và giá"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "mau-tin",
        text: "Mẫu tin nhắn đặt bánh"
      },
      {
        type: "callout",
        tone: "tip",
        text: "Chào quán Ngọc Dung, mình muốn đặt [số ký] bánh cuốn và [số ký] bánh ướt. Mình ghé lấy lúc [giờ] ngày [ngày]. Quán xác nhận giúp mình giờ lấy và tổng tiền nhé."
      },
      {
        type: "paragraph",
        text: "Nếu chỉ mua một loại, bạn bỏ phần còn lại. Nếu cần thêm chả, hãy ghi rõ số miếng hoặc loại chả và số cây."
      },
      {
        type: "heading",
        level: 2,
        id: "gio-nhan",
        text: "Khi nào nên nhắn cho quán?"
      },
      {
        type: "paragraph",
        text: "Bạn có thể nhắn trước 05:00. Giờ bán là 05:00–10:30 hằng ngày. Hãy chờ quán xác nhận giờ lấy trước khi ghé."
      },
      {
        type: "paragraph",
        text: "Nếu muốn trao đổi trực tiếp, bạn có thể gọi 0388 506 360."
      }
    ],
    shortTitle: "Đặt bánh qua Zalo",
    action: {
      href: restaurant.zaloUrl,
      label: "Nhắn Zalo cho quán ↗"
    }
  },
  {
    id: "thuc-don-4-mon-nong-ngoc-dung",
    slug: "thuc-don-4-mon-nong-ngoc-dung",
    relatedSlugs: ["banh-cuon-thu-duc-mot-phan-co-gi", "bun-cha-ha-noi-long-phuoc"],
    status: "published",
    featured: true,
    category: "thuc-don",
    targetDlnStage: "C",
    title: "Ăn sáng ở Long Phước với 30.000–40.000đ: chọn món gì ở Ngọc Dung?",
    seoTitle: "Ăn sáng ở Long Phước từ 30.000đ | Chọn món tại Ngọc Dung",
    metaDescription: "Chọn bánh cuốn nóng, bún chả Hà Nội hoặc hai loại bún mọc tại Ngọc Dung. Xem giá từng món trước khi ghé 353D Lã Xuân Oai ăn sáng.",
    robots: "index, follow",
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-31",
    excerpt: "Ở Ngọc Dung, bánh cuốn nóng và bún chả Hà Nội đều có giá 30.000đ. Nếu muốn ăn bún nước, bạn có thể chọn bún mọc chả củ cải trắng 30.000đ hoặc bún mọc sườn non 40.000đ.",
    coverImage: {
      src: "/images/menu/bun-moc-suon-non.webp",
      thumbSrc: "/images/menu/bun-moc-suon-non-thumb.webp",
      fallbackSrc: "/images/menu/bun-moc-suon-non.jpg",
      width: 600,
      height: 450,
      alt: "Tô bún mọc sườn non trong thực đơn ăn sáng của Ngọc Dung",
      status: "owner-photo"
    },
    relatedLinks: [
      {
        href: "/tin-tuc/so-sanh-bun-moc-cu-cai-va-suon-non/",
        anchorText: "So sánh hai tô bún mọc"
      },
      {
        href: "/banh-cuon-ky/",
        anchorText: "Xem giá bánh cuốn và bánh ướt theo ký"
      },
      {
        href: "/lien-he/",
        anchorText: "Xem địa chỉ và chỉ đường đến Ngọc Dung"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "banh",
        text: "Thích bánh mềm, nóng"
      },
      {
        type: "paragraph",
        text: `Chọn bánh cuốn hoặc bánh ướt nóng nếu bạn thích lớp bánh mỏng ăn cùng hành phi. Mỗi phần giá ${hotPrice('banh-cuon-uot-nong')}. Khi mua cho cả nhà, bạn cũng có thể đặt bánh theo ký.`
      },
      {
        type: "heading",
        level: 2,
        id: "bun-cha",
        text: "Thích món nướng"
      },
      {
        type: "paragraph",
        text: `Bún chả Hà Nội giá ${hotPrice('bun-cha-ha-noi')} một phần, có thịt nướng than hoa và nước mắm chua ngọt để riêng.`
      },
      {
        type: "image",
        src: "/images/menu/bun-cha-ha-noi.webp",
        fallbackSrc: "/images/menu/bun-cha-ha-noi.jpg",
        width: 474,
        height: 355,
        alt: "Mẹt bún chả Hà Nội với chả nướng, nước mắm chua ngọt và bún tươi tại quán Ngọc Dung",
        caption: "Bún chả Hà Nội",
        status: "owner-photo"
      },
      {
        type: "heading",
        level: 2,
        id: "bun-moc",
        text: "Muốn ăn bún nước"
      },
      {
        type: "paragraph",
        text: `Tô bún mọc chả củ cải trắng giá ${hotPrice('bun-moc-cha-cu-cai-trang')}, có mọc viên và chả lụa. Tô bún mọc sườn non giá ${hotPrice('bun-moc-suon-non')}, có sườn ninh mềm và mọc mộc nhĩ.`
      },
      {
        type: "paragraph",
        text: `Quán ở ${restaurant.address.short}, mở ${restaurant.openingHoursDisplay} hằng ngày. Bạn có thể xem thực đơn trước khi ghé hoặc gọi ${restaurant.phoneDisplay} để hỏi món mang về.`
      }
    ],
    shortTitle: "Chọn món sáng",
    action: {
      href: "/thuc-don/",
      label: "Xem thực đơn và giá"
    }
  },
  {
    id: "so-sanh-bun-moc-cu-cai-va-suon-non",
    slug: "so-sanh-bun-moc-cu-cai-va-suon-non",
    relatedSlugs: ["bun-moc-thu-duc-cha-cu-cai-trang", "bun-moc-suon-non-q9-ngoc-dung"],
    status: "published",
    featured: true,
    category: "thuc-don",
    targetDlnStage: "C",
    title: "Bún mọc củ cải và sườn non khác nhau thế nào?",
    seoTitle: "Bún mọc củ cải hay sườn non? So sánh hai tô | Ngọc Dung",
    metaDescription: "So sánh bún mọc chả củ cải trắng và bún mọc sườn non tại Ngọc Dung, Long Phước. Xem phần ăn kèm và chênh lệch giá để chọn tô hợp khẩu vị.",
    robots: "index, follow",
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-30",
    excerpt: "Hai tô chênh nhau 10.000đ. Bạn thích củ cải trắng hay sườn non?",
    coverImage: {
      src: "/images/menu/bun-moc-suon-non.webp",
      thumbSrc: "/images/menu/bun-moc-suon-non-thumb.webp",
      fallbackSrc: "/images/menu/bun-moc-suon-non.jpg",
      width: 600,
      height: 450,
      alt: "Tô bún mọc sườn non nóng hổi tại Bánh Cuốn Nóng Ngọc Dung",
      status: "owner-photo"
    },
    relatedLinks: [
      {
        href: "/tin-tuc/thuc-don-4-mon-nong-ngoc-dung/",
        anchorText: "Gợi ý chọn món sáng"
      }
    ],
    blocks: [
      {
        type: "heading",
        level: 2,
        id: "cu-cai",
        text: "Bún mọc chả củ cải trắng"
      },
      {
        type: "paragraph",
        text: "Tô 30.000đ có củ cải trắng, mọc và chả lụa. Chọn tô này nếu bạn thích vị thanh của củ cải."
      },
      {
        type: "image",
        src: "/images/menu/bun-moc-cha-cu-cai-trang.webp",
        fallbackSrc: "/images/menu/bun-moc-cha-cu-cai-trang.jpg",
        width: 600,
        height: 450,
        alt: "Tô bún mọc chả củ cải trắng nóng hổi kèm chả lụa và mọc viên",
        caption: "Bún mọc chả củ cải trắng — 30.000đ tại quán Ngọc Dung.",
        status: "owner-photo"
      },
      {
        type: "heading",
        level: 2,
        id: "suon",
        text: "Bún mọc sườn non"
      },
      {
        type: "paragraph",
        text: "Tô 40.000đ có sườn non và mọc. Nếu bạn muốn ăn thêm thịt sườn, đây là lựa chọn phù hợp."
      }
    ],
    shortTitle: "Hai món bún mọc",
    action: {
      href: "/thuc-don/",
      label: "Xem giá các món sáng"
    }
  }
];

export function getPublishedPosts() {
  return posts
    .filter((post) => post.status === 'published')
    .slice()
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getFeaturedPosts(limit = 3) {
  const published = getPublishedPosts();
  const featured = published.filter((post) => post.featured);
  return (featured.length > 0 ? featured : published).slice(0, limit);
}

export function getPostPath(slug) {
  return `/tin-tuc/${slug}/`;
}

export function getPostBySlug(slug) {
  return getPublishedPosts().find((post) => post.slug === slug) || null;
}

export function getRelatedPosts(currentSlug, limit = 2) {
  const published = getPublishedPosts();
  const current = published.find(post => post.slug === currentSlug);
  const preferred = current?.relatedSlugs ?? [];
  const others = published.filter(post => post.slug !== currentSlug);
  const related = preferred.map(slug => others.find(post => post.slug === slug)).filter(Boolean);
  return [...related, ...others.filter(post => !preferred.includes(post.slug))].slice(0, limit);
}

export function estimateReadingMinutes(blocks = []) {
  const words = blocks.reduce((total, block) => {
    const pieces = [];
    if (block.text) pieces.push(block.text);
    if (block.title) pieces.push(block.title);
    if (Array.isArray(block.items)) pieces.push(...block.items);
    const count = pieces.join(' ').trim().split(/\s+/).filter(Boolean).length;
    return total + count;
  }, 0);
  return Math.max(1, Math.round(words / 200));
}

export function formatPostDate(isoDate) {
  if (!isoDate) return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}
