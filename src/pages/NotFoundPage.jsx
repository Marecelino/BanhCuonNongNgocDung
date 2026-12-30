import { Container } from '../components/Container';
import { ButtonLink } from '../components/ButtonLink';
import { SiteLayout } from '../components/SiteLayout';

export function NotFoundPage({ route }) {
  return (
    <SiteLayout currentPath="/404.html" hideContactDock>
      <section className="not-found-section section-padding">
        <Container className="not-found-section__container">
          <span className="section-heading__eyebrow">404</span>
          <h1 className="page-hero__title">{route.h1}</h1>
          <p className="page-hero__subtitle">
            Đường dẫn có thể đã thay đổi hoặc không còn tồn tại. Bạn có thể quay về các mục chính bên dưới.
          </p>
          <div className="dln-cross-links">
            <ButtonLink href="/" variant="primary" size="md">
              Về Trang chủ
            </ButtonLink>
            <ButtonLink href="/thuc-don/" variant="secondary" size="md">
              Thực đơn
            </ButtonLink>
            <ButtonLink href="/tin-tuc/" variant="ghost" size="md">
              Tin tức
            </ButtonLink>
            <ButtonLink href="/lien-he/" variant="ghost" size="md">
              Liên hệ
            </ButtonLink>
          </div>
        </Container>
      </section>
    </SiteLayout>
  );
}
