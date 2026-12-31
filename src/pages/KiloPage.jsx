import { Container } from '../components/Container';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MenuItemRow } from '../components/MenuItemRow';
import { ButtonLink } from '../components/ButtonLink';
import { SiteLayout } from '../components/SiteLayout';
import { menuGroups, foodSrcSet, formatVnd } from '../data/menu';
import { restaurant } from '../data/restaurant';

export function KiloPage({ route }) {
  const kiloGroup = menuGroups.find((g) => g.id === 'banh-cuon-banh-uot-theo-ky');
  const extraGroup = menuGroups.find((g) => g.id === 'mon-them');
  const mixedKiloTotal = kiloGroup.items.reduce((total, item) => total + item.price, 0);

  return (
    <SiteLayout currentPath={route.path}>
      <section className="page-hero">
        <Container>
          <Breadcrumbs items={route.breadcrumbs} />
          <div className="page-hero__content">
            <h1 className="page-hero__title">{route.h1}</h1>
            <p className="page-hero__subtitle">{restaurant.orderNote}</p>
          </div>
        </Container>
      </section>

      <section className="kilo-page-section section-padding">
        <Container>
          <div className="kilo-page__grid">
            <div className="kilo-page__media-card">
              <div className="kilo-page__image-frame">
                <picture>
                  <source
                    type="image/webp"
                    srcSet={foodSrcSet(kiloGroup?.categoryImage, kiloGroup?.categoryImageThumb)}
                    sizes="(max-width: 767px) 100vw, 480px"
                  />
                  <img
                    src={kiloGroup?.categoryImageFallback || kiloGroup?.categoryImage}
                    alt="Bánh cuốn bán theo ký tại quán Ngọc Dung"
                    width="600"
                    height="450"
                    loading="lazy"
                    className="kilo-page__image"
                  />
                </picture>
              </div>
            </div>

            <div className="kilo-page__details">
              <div className="menu-card">
                <h2 className="kilo-page__heading">Bảng giá bán theo ký</h2>
                <ul className="menu-card__list">
                  {(kiloGroup?.items || []).map((item) => (
                    <MenuItemRow key={item.id} item={item} />
                  ))}
                </ul>
                <p>Mua một ký bánh cuốn và một ký bánh ướt hết {formatVnd(mixedKiloTotal)} tiền bánh.</p>
              </div>

              {extraGroup && (
                <div className="menu-card">
                  <h2 className="kilo-page__heading">Món thêm dùng kèm</h2>
                  <ul className="menu-card__list">
                    {extraGroup.items.map((item) => (
                      <MenuItemRow key={item.id} item={item} />
                    ))}
                  </ul>
                </div>
              )}

              <div className="kilo-page__steps">
                <h2 className="kilo-page__heading">Cách đặt bánh theo ký (3 bước)</h2>
                <ol className="kilo-page__step-list">
                  <li>
                    Chọn loại bánh (<strong>Bánh cuốn ký</strong> hoặc <strong>Bánh ướt ký</strong>) và số ký cần dùng.
                  </li>
                  <li>
                    Gọi <strong>{restaurant.phoneDisplay}</strong> hoặc nhắn Zalo để báo số lượng và giờ ghé lấy.
                  </li>
                  <li>
                    Chờ quán xác nhận giờ lấy, rồi ghé <strong>{restaurant.address.formatted}</strong> trong khung giờ{' '}
                    <strong>{restaurant.openingHoursDisplay}</strong> hằng ngày.
                  </li>
                </ol>
              </div>

              <div className="dln-cross-links">
                <ButtonLink href={restaurant.phoneHref} variant="primary" size="md">
                  Gọi {restaurant.phoneDisplay}
                </ButtonLink>
                {restaurant.zaloUrl && (
                  <ButtonLink href={restaurant.zaloUrl} variant="secondary" size="md" external>
                    Nhắn Zalo ↗
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>

          <div className="related-strip">
            <h2 className="related-strip__title">Xem thêm thông tin liên quan</h2>
            <div className="dln-cross-links">
              <ButtonLink href="/thuc-don/" variant="ghost" size="sm">
                Thực đơn &amp; Bảng giá
              </ButtonLink>
              <ButtonLink href="/tin-tuc/huong-dan-dat-banh-cuon-ky-long-phuoc/" variant="ghost" size="sm">
                Bài hướng dẫn đặt bánh cuốn ký
              </ButtonLink>
              <ButtonLink href="/lien-he/" variant="ghost" size="sm">
                Liên hệ &amp; chỉ đường
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </SiteLayout>
  );
}
