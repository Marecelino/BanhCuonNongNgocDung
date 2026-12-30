import { ButtonLink } from '../components/ButtonLink';
import { restaurant } from '../data/restaurant';

export function ContactDock({ isVisible }) {
  if (!isVisible) return null;
  return (
    <aside className="contact-dock" aria-label="Thao tác nhanh">
      <div className="contact-dock__container">
        <ButtonLink href={restaurant.phoneHref} ariaLabel={`Gọi ${restaurant.phoneDisplay}`}>Gọi</ButtonLink>
        {restaurant.zaloUrl && <ButtonLink href={restaurant.zaloUrl} variant="secondary">Zalo</ButtonLink>}
        <ButtonLink href={restaurant.mapUrl} variant="secondary">Chỉ đường</ButtonLink>
      </div>
    </aside>
  );
}
