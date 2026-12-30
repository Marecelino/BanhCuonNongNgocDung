import { useState, useEffect, useRef } from 'react';
import { Container } from '../components/Container';
import { ButtonLink } from '../components/ButtonLink';
import { restaurant } from '../data/restaurant';
import { primaryNavItems } from '../data/siteConfig';

function isNavItemActive(currentPath, itemHref) {
  if (!currentPath) return false;
  if (currentPath === itemHref) return true;
  if (itemHref === '/tin-tuc/' && currentPath.startsWith('/tin-tuc/')) return true;
  return false;
}

export function SiteHeader({ currentPath = '/' }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggle = useRef(null);
  const drawer = useRef(null);

  function closeMenu() {
    setIsMenuOpen(false);
    toggle.current?.focus();
  }

  useEffect(() => {
    if (!isMenuOpen) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const links = drawer.current.querySelectorAll('a');
    const last = links[links.length - 1];
    links[0]?.focus();
    function onKey(event) {
      if (event.key === 'Escape') closeMenu();
      if (event.key !== 'Tab') return;
      if (event.shiftKey && document.activeElement === toggle.current) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        toggle.current.focus();
      }
    }
    desktop.addEventListener('change', closeMenu);
    window.addEventListener('keydown', onKey);
    return () => {
      desktop.removeEventListener('change', closeMenu);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <header className="site-header">
      <Container className="site-header__container">
        {/* Brand Wordmark */}
        <a href="/" className="site-header__brand">
          <span className="site-header__brand-title">{restaurant.name}</span>
          <span className="site-header__brand-tag">Món ngon ăn sáng</span>
        </a>

        {/* Desktop Navigation (DLN™ Strategic URLs) */}
        <nav className="site-header__nav-desktop" aria-label="Điều hướng chính">
          <ul className="site-header__nav-list">
            {primaryNavItems.map((item) => {
              const active = isNavItemActive(currentPath, item.href);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`site-header__nav-link ${active ? 'site-header__nav-link--active' : ''}`.trim()}
                    aria-current={currentPath === item.href ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Phone CTA */}
        <div className="site-header__action-desktop">
          <ButtonLink
            href={restaurant.phoneHref}
            variant="white"
            size="sm"
            ariaLabel={`Gọi đặt món: ${restaurant.phoneDisplay}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>{restaurant.phoneDisplay}</span>
          </ButtonLink>
        </div>

        {/* Mobile / Tablet Hamburger Toggle */}
        <button
          ref={toggle}
          type="button"
          className="site-header__toggle"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isMenuOpen ? 'Đóng thực đơn điều hướng' : 'Mở thực đơn điều hướng'}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="site-header__toggle-box" aria-hidden="true">
            <span className={`site-header__toggle-bar ${isMenuOpen ? 'site-header__toggle-bar--open' : ''}`} />
          </span>
        </button>
      </Container>

      {/* Mobile / Tablet Drawer */}
      <div
        ref={drawer}
        inert={!isMenuOpen}
        id="mobile-nav-drawer"
        className={`site-header__drawer ${isMenuOpen ? 'site-header__drawer--open' : ''}`}
        aria-hidden={!isMenuOpen}
      >
        <nav className="site-header__drawer-nav" aria-label="Điều hướng di động">
          <ul className="site-header__drawer-list">
            <li>
              <a
                href="/"
                className={`site-header__drawer-link ${currentPath === '/' ? 'site-header__drawer-link--active' : ''}`.trim()}
                aria-current={currentPath === '/' ? 'page' : undefined}
                onClick={closeMenu}
              >
                Trang chủ
              </a>
            </li>
            {primaryNavItems.map((item) => {
              const active = isNavItemActive(currentPath, item.href);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`site-header__drawer-link ${active ? 'site-header__drawer-link--active' : ''}`.trim()}
                    aria-current={currentPath === item.href ? 'page' : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="site-header__drawer-cta">
            <ButtonLink
              href={restaurant.phoneHref}
              variant="primary"
              size="lg"
              className="btn--full"
              onClick={closeMenu}
            >
              Gọi {restaurant.phoneDisplay}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
