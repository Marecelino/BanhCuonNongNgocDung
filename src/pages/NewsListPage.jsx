import { Container } from '../components/Container';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ButtonLink } from '../components/ButtonLink';
import { NewsCard } from '../components/NewsCard';
import { SiteLayout } from '../components/SiteLayout';
import { getPublishedPosts } from '../data/posts';

export function NewsListPage({ route }) {
  return (
    <SiteLayout currentPath={route.path}>
      <section className="page-hero">
        <Container>
          <Breadcrumbs items={route.breadcrumbs} />
          <div className="page-hero__content">
            <h1 className="page-hero__title">{route.h1}</h1>
            <div className="dln-cross-links">
              <ButtonLink href="/thuc-don/" variant="secondary" size="sm">Thực đơn</ButtonLink>
              <ButtonLink href="/lien-he/" variant="ghost" size="sm">Đến quán</ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <Container className="news-grid section-padding">
        {getPublishedPosts().map(post => (
          <NewsCard key={post.id} post={post} headingAs="h2" />
        ))}
      </Container>
    </SiteLayout>
  );
}
