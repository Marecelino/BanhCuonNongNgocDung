import { foodSrcSet, formatVnd, heroSizes } from '../data/menu';

export function HeroPlateShowcase({ dishes, activeDish, onSelect, showCaption }) {
  return (
    <div className="hero-showcase">
      <picture>
        <source type="image/webp" srcSet={foodSrcSet(activeDish.image, activeDish.imageThumb)}
          sizes={heroSizes} />
        <img className={`hero-showcase__img${activeDish.id === 'bun-cha-ha-noi' ? ' hero-showcase__img--small' : ''}`} src={activeDish.imageFallback} alt={activeDish.imageAlt}
          width="600" height="450" fetchPriority="high" />
      </picture>
      {activeDish.id === 'banh-cuon-uot-nong' && (
        <svg className="hero-showcase__steam" viewBox="0 0 120 86" aria-hidden="true" focusable="false">
          <path d="M24 76 C44 50 5 48 26 23 M60 70 C82 43 39 35 62 8 M94 76 C115 57 76 47 96 27" />
        </svg>
      )}
      {showCaption && (
        <span className="hero-showcase__caption" aria-hidden="true">
          {activeDish.name} <strong>{formatVnd(activeDish.price)}</strong>
        </span>
      )}
      <div className="hero-showcase__carousel" role="group" aria-label="Chọn ảnh món ăn">
        {dishes.map(dish => (
          <button key={dish.id} type="button" className="hero-showcase__thumb"
            aria-pressed={activeDish.id === dish.id} onClick={() => onSelect(dish)}
            aria-label={`Xem ${dish.name}`}>
            <picture>
              <source type="image/webp" srcSet={dish.imageMini} />
              <img src={dish.imageFallback} alt="" width="70" height="54"
                loading="lazy" fetchPriority="low" decoding="async" />
            </picture>
          </button>
        ))}
      </div>
    </div>
  );
}
