// Renders structured article blocks using React text interpolation only.
// No dangerouslySetInnerHTML or raw HTML parsing (enforces 04-frontend-security.md).

function isSafeHref(href) {
  if (!href || typeof href !== 'string') return false;
  return href.startsWith('/') || href.startsWith('https://') || href.startsWith('tel:');
}

export function ArticleBlocks({ blocks = [] }) {
  return (
    <div className="article-prose">
      {blocks.map((block, index) => {
        const key = `${block.type}-${block.id || index}`;

        if (block.type === 'paragraph') {
          return <p key={key}>{block.text}</p>;
        }

        if (block.type === 'heading') {
          const Tag = block.level === 3 ? 'h3' : 'h2';
          return (
            <Tag key={key} id={block.id} className="article-prose__heading">
              {block.text}
            </Tag>
          );
        }

        if (block.type === 'list' && Array.isArray(block.items)) {
          const ListTag = block.ordered ? 'ol' : 'ul';
          return (
            <ListTag key={key} className="article-prose__list">
              {block.items.map((item, itemIdx) => (
                <li key={`${key}-item-${itemIdx}`}>{item}</li>
              ))}
            </ListTag>
          );
        }

        if (block.type === 'callout') {
          const tone = block.tone === 'tip' ? 'tip' : 'info';
          return (
            <aside key={key} className={`article-callout article-callout--${tone}`}>
              {block.title && <p className="article-callout__title">{block.title}</p>}
              <p className="article-callout__text">{block.text}</p>
            </aside>
          );
        }

        if (block.type === 'image' && block.src) {
          return (
            <figure key={key} className="article-figure">
              <div className="article-figure__frame">
                <picture>
                  <source type="image/webp" srcSet={block.src} />
                  <img
                    src={block.fallbackSrc || block.src}
                    alt={block.alt || ''}
                    width={block.width || 600}
                    height={block.height || 450}
                    loading="lazy"
                    decoding="async"
                    data-placeholder={block.status === 'placeholder' ? 'true' : undefined}
                    className="article-figure__img"
                  />
                </picture>
              </div>
              {block.caption && (
                <figcaption className="article-figure__caption">{block.caption}</figcaption>
              )}
            </figure>
          );
        }

        if (block.type === 'internalLink' && isSafeHref(block.href)) {
          const isExternal = block.href.startsWith('https://');
          return (
            <p key={key} className="article-prose__cta-line">
              <a
                href={block.href}
                className="inline-editorial-link inline-editorial-link--strong"
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
              >
                {block.label}
              </a>
            </p>
          );
        }

        return null;
      })}
    </div>
  );
}
