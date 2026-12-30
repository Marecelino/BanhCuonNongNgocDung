import { foodSrcSet, coverSizes } from '../data/menu';
import { Container } from '../components/Container';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ButtonLink } from '../components/ButtonLink';
import { ArticleBlocks } from '../components/ArticleBlocks';
import { NewsCard } from '../components/NewsCard';
import { SiteLayout } from '../components/SiteLayout';
import { restaurant } from '../data/restaurant';
import { newsCategories } from '../data/siteConfig';
import {
  getPostBySlug,
  getRelatedPosts,
  estimateReadingMinutes,
  formatPostDate,
} from '../data/posts';

export function NewsDetailPage({ route }) {
  const post = getPostBySlug(route.postSlug) || route.post;

  if (!post) return null;

  const category = newsCategories[post.category] || { label: post.category, tone: 'guide' };
  const readingMinutes = estimateReadingMinutes(post.blocks);
  const tocHeadings = (post.blocks || []).filter(
    (block) => block.type === 'heading' && block.level === 2 && block.id,
  );
  const relatedPosts = getRelatedPosts(post.slug, 2);
  const cover = post.coverImage;
  const srcSet = foodSrcSet(cover?.src, cover?.thumbSrc);

  return (
    <SiteLayout currentPath={route.path}>
      <article className="article-page">
        <header className="article-header">
          <Container>
            <Breadcrumbs items={route.breadcrumbs} />

            <div className="article-header__inner">
              <div className="article-header__meta">
                <span className={`news-badge news-badge--${category.tone}`}>
                  {category.label}
                </span>
                <span className="article-header__meta-item">
                  Đăng: <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                </span>
                {post.updatedAt && post.updatedAt !== post.publishedAt && (
                  <span className="article-header__meta-item">
                    Cập nhật: <time dateTime={post.updatedAt}>{formatPostDate(post.updatedAt)}</time>
                  </span>
                )}
                <span className="article-header__meta-item">{readingMinutes} phút đọc</span>
              </div>

              <h1 className="article-header__title">{post.title}</h1>
              <p className="article-header__lead">{post.excerpt}</p>

              <div className="article-header__action">
                <ButtonLink href={post.action.href} variant="secondary">{post.action.label}</ButtonLink>
              </div>

              {cover?.src && (
                <div className="article-header__cover">
                  <picture>
                    <source
                      type="image/webp"
                      srcSet={srcSet || cover.src}
                      sizes={coverSizes}
                    />
                    <img
                      src={cover.fallbackSrc || cover.src}
                      alt={cover.alt || post.title}
                      width={cover.width || 600}
                      height={cover.height || 450}
                      loading="eager"
                      fetchPriority="high"
                      data-placeholder={cover.status === 'placeholder' ? 'true' : undefined}
                      className="article-header__cover-img"
                    />
                  </picture>
                </div>
              )}
            </div>
          </Container>
        </header>

        <div className="article-body section-padding">
          <Container>
            <div className="article-layout">
              <div className="article-layout__main">
                {tocHeadings.length >= 2 && (
                  <details className="article-toc article-toc--mobile">
                    <summary className="article-toc__summary">Nội dung bài viết</summary>
                    <ul className="article-toc__list">
                      {tocHeadings.map((heading) => (
                        <li key={heading.id}>
                          <a href={`#${heading.id}`} className="article-toc__link">
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </details>
                )}

                <ArticleBlocks blocks={post.blocks} />

                {Array.isArray(post.relatedLinks) && post.relatedLinks.length > 0 && (
                  <nav className="article-related-links" aria-label="Liên kết nội bộ liên quan">
                    <h2 className="article-related-links__title">Xem nhanh trang liên quan</h2>
                    <ul className="article-related-links__list">
                      {post.relatedLinks.map((link) => (
                        <li key={link.href}>
                          <a href={link.href} className="inline-editorial-link inline-editorial-link--strong">
                            {link.anchorText}
                          </a>
                          {link.note && <span className="article-related-links__note"> — {link.note}</span>}
                        </li>
                      ))}
                    </ul>
                  </nav>
                )}

                <div className="article-cta-box">
                  <p className="article-cta-box__text">
                    Mở cửa <strong>{restaurant.openingHoursDisplay}</strong> tại{' '}
                    {restaurant.address.formatted}.
                  </p>
                  <div className="dln-cross-links">
                    <ButtonLink href={restaurant.phoneHref} variant="primary" size="md">
                      Gọi đặt món: {restaurant.phoneDisplay}
                    </ButtonLink>
                    {restaurant.zaloUrl && (
                      <ButtonLink href={restaurant.zaloUrl} variant="secondary" size="md" external>
                        Nhắn Zalo ↗
                      </ButtonLink>
                    )}
                    <ButtonLink href={restaurant.mapUrl} variant="ghost" size="md" external>
                      Chỉ đường đến quán ↗
                    </ButtonLink>
                  </div>
                </div>
              </div>

              <aside className="article-layout__sidebar" aria-label="Thông tin tóm tắt">
                {tocHeadings.length >= 2 && (
                  <div className="article-sidebar-card article-toc--desktop">
                    <h2 className="article-sidebar-card__title">Nội dung chính</h2>
                    <ul className="article-toc__list">
                      {tocHeadings.map((heading) => (
                        <li key={heading.id}>
                          <a href={`#${heading.id}`} className="article-toc__link">
                            {heading.text}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </aside>
            </div>
          </Container>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="article-more-section section-padding">
          <Container>
            <div className="article-more__header">
              <h2 className="article-more__title">Bài viết liên quan</h2>
              <a href="/tin-tuc/" className="inline-editorial-link">
                Xem tất cả tin tức →
              </a>
            </div>
            <div className="news-grid news-grid--two">
              {relatedPosts.map((item) => (
                <NewsCard key={item.id} post={item} headingAs="h3" />
              ))}
            </div>
          </Container>
        </section>
      )}
    </SiteLayout>
  );
}
