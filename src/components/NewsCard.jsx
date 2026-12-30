import { foodSrcSet } from '../data/menu';
import { newsCategories } from '../data/siteConfig';
import { formatPostDate, getPostPath } from '../data/posts';

export function NewsCard({ post, headingAs: HeadingTag = 'h3' }) {
  const category = newsCategories[post.category] || { label: post.category, tone: 'guide' };
  const postHref = getPostPath(post.slug);
  const cover = post.coverImage;
  const srcSet = foodSrcSet(cover?.src, cover?.thumbSrc);

  return (
    <article className="news-card">
      <div className="news-card__media-link">
        <div className="news-card__media">
          <picture>
            <source
              type="image/webp"
              srcSet={srcSet || cover?.src}
              sizes="(max-width: 1023px) 160px, 380px"
            />
            <img
              src={cover?.fallbackSrc || cover?.src}
              alt={cover?.alt || post.title}
              width={cover?.width || 600}
              height={cover?.height || 450}
              loading="lazy"
              decoding="async"
              data-placeholder={cover?.status === 'placeholder' ? 'true' : undefined}
              className="news-card__image"
            />
          </picture>
        </div>
      </div>

      <div className="news-card__body">
        <div className="news-card__meta">
          <span className={`news-badge news-badge--${category.tone}`}>
            {category.label}
          </span>
          <time className="news-card__date" dateTime={post.publishedAt}>
            {formatPostDate(post.publishedAt)}
          </time>
        </div>

        <HeadingTag className="news-card__title">
          <a href={postHref} className="news-card__title-link">
            {post.title}
          </a>
        </HeadingTag>

        <p className="news-card__excerpt">{post.excerpt}</p>
      </div>
    </article>
  );
}
