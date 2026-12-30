import { resolveRoute } from './data/seoRoutes';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { KiloPage } from './pages/KiloPage';
import { NewsListPage } from './pages/NewsListPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App({ pathname = '/' }) {
  const route = resolveRoute(pathname);

  switch (route.pageKey) {
    case 'home':
      return <HomePage route={route} />;
    case 'menu':
      return <MenuPage route={route} />;
    case 'kilo':
      return <KiloPage route={route} />;
    case 'news-list':
      return <NewsListPage route={route} />;
    case 'news-detail':
      return <NewsDetailPage route={route} />;
    case 'contact':
      return <ContactPage route={route} />;
    default:
      return <NotFoundPage route={route} />;
  }
}
