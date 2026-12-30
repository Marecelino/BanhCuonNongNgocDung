import { Container } from '../components/Container';
import { NewsCard } from '../components/NewsCard';
import { getFeaturedPosts } from '../data/posts';

export function LatestNewsSection() {
  const [post] = getFeaturedPosts(1);
  if (!post) return null;
  return (
    <section id="tin-tuc" className="latest-news-section section-padding">
      <Container>
        <div className="article-more__header">
          <h2>Tin mới</h2>
          <a className="inline-editorial-link" href="/tin-tuc/">Xem tất cả tin tức →</a>
        </div>
        <NewsCard post={post} />
      </Container>
    </section>
  );
}
