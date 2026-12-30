import { formatVnd, foodSrcSet, dishSizes } from '../data/menu';

export function MenuDishCard({ item, priority = false, compact = false, titleAs: TitleTag = 'h4' }) {
  const {
    name,
    price,
    unit,
    badge,
    image,
    imageThumb,
    imageFallback,
    imageAlt,
    imagePosition = 'center',
    imageStatus,
    description,
  } = item;

  const isPlaceholder = imageStatus === 'placeholder-license-unverified';

  // Responsive srcset when thumbnail variant is available
  const srcSet = foodSrcSet(image, imageThumb);

  const sizes = compact ? `(max-width: 767px) 110px, ${dishSizes}` : dishSizes;

  return (
    <article className="menu-dish-card">
      <div className="menu-dish-card__media">
        <picture>
          <source type="image/webp" srcSet={srcSet || image} sizes={sizes} />
          <img
            src={imageFallback || image}
            alt={imageAlt || name}
            width="600"
            height="450"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            className="menu-dish-card__image"
            style={{ objectPosition: imagePosition }}
          />
        </picture>
        {badge && (
          <span className="menu-dish-card__badge-tag">
            {badge}
          </span>
        )}
        {isPlaceholder && (
          <span
            className="menu-dish-card__badge-status"
            title="Đang chờ hình ảnh bản quyền chính thức từ quán"
          >
            Ảnh minh họa
          </span>
        )}
      </div>

      <div className="menu-dish-card__body">
        <div className="menu-dish-card__header">
          <TitleTag className="menu-dish-card__title">{name}</TitleTag>
          <div className="menu-dish-card__pricing">
            <span className="menu-dish-card__price tabular-nums">
              {formatVnd(price)}
            </span>
            {unit && <span className="menu-dish-card__unit">/ {unit}</span>}
          </div>
        </div>

        {description && (
          <p className="menu-dish-card__description">{description}</p>
        )}
      </div>
    </article>
  );
}
