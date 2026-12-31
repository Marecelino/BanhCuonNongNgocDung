import { useEffect, useRef, useState } from 'react';
import { Container } from '../components/Container';
import { ButtonLink } from '../components/ButtonLink';
import { HeroPlateShowcase } from '../components/HeroPlateShowcase';
import { restaurant } from '../data/restaurant';
import { menuGroups, formatVnd } from '../data/menu';

const dishes = menuGroups.find(group => group.id === 'mon-nong').items;

export function HeroSection({ heroRef }) {
  const [dish, setDish] = useState(dishes[0]);
  const choiceRef = useRef(null);
  const [showCaption, setShowCaption] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowCaption(entry.intersectionRatio < 1);
    }, { threshold: 1, rootMargin: '-80px 0px 0px' });
    observer.observe(choiceRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" className="hero-section section-padding">
      <Container className="hero-section__container">
        <div className="hero-section__content">
          <p className="hero-section__hours">Hằng ngày <strong>{restaurant.openingHoursDisplay}</strong></p>
          <h1 className="hero-section__title">Bánh cuốn nóng &amp; món ngon buổi sáng</h1>
          <p ref={choiceRef} className="hero-section__choice" aria-live="polite" aria-atomic="true">
            {dish.name} <strong>{formatVnd(dish.price)}</strong>
          </p>
          <a className="hero-section__address" href={restaurant.mapUrl} target="_blank" rel="noopener noreferrer">
            {restaurant.address.short}
          </a>
          <div ref={heroRef} className="hero-section__actions">
            <ButtonLink href={restaurant.phoneHref} ariaLabel={`Gọi đặt món ${restaurant.phoneDisplay}`}>
              Gọi {restaurant.phoneDisplay}
            </ButtonLink>
            <ButtonLink href="/thuc-don/" variant="secondary">Xem thực đơn</ButtonLink>
            {restaurant.zaloUrl && (
              <a className="inline-editorial-link" href={restaurant.zaloUrl} target="_blank" rel="noopener noreferrer">Zalo ↗</a>
            )}
            <a className="inline-editorial-link" href={restaurant.mapUrl} target="_blank" rel="noopener noreferrer">Chỉ đường ↗</a>
          </div>
        </div>
        <HeroPlateShowcase dishes={dishes} activeDish={dish} onSelect={setDish} showCaption={showCaption} />
      </Container>
    </section>
  );
}
