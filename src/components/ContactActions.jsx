import { ButtonLink } from './ButtonLink';
import { restaurant } from '../data/restaurant';

export function ContactActions({ ref }) {
  return (
    <div ref={ref} className="contact-section__actions">
      <ButtonLink href={restaurant.phoneHref}>Gọi {restaurant.phoneDisplay}</ButtonLink>
      {restaurant.zaloUrl && <ButtonLink href={restaurant.zaloUrl} variant="secondary">Nhắn Zalo ↗</ButtonLink>}
      <ButtonLink href={restaurant.mapUrl} variant="secondary">Chỉ đường ↗</ButtonLink>
    </div>
  );
}
