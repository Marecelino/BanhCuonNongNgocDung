import { useState, useEffect } from 'react';
import { SiteHeader } from '../sections/SiteHeader';
import { SiteFooter } from '../sections/SiteFooter';
import { ContactDock } from '../sections/ContactDock';
import { FloatingZalo } from './FloatingZalo';
import { ScrollToTop } from './ScrollToTop';

export function SiteLayout({
  currentPath = '/',
  children,
  dockVisibleOverride,
  hideContactDock = false,
}) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (dockVisibleOverride !== undefined || hideContactDock) return;

    const onScroll = () => {
      setIsScrolled(window.scrollY > 160);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [dockVisibleOverride, hideContactDock]);

  const isDockVisible = hideContactDock
    ? false
    : dockVisibleOverride !== undefined
      ? dockVisibleOverride
      : isScrolled;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Chuyển đến nội dung chính
      </a>
      <SiteHeader currentPath={currentPath} />
      <main
        id="main-content"
        className={hideContactDock ? 'main-content--no-dock' : undefined}
      >
        {children}
      </main>
      <SiteFooter home={currentPath === '/'} />
      {!hideContactDock && <ContactDock isVisible={isDockVisible} />}
      <FloatingZalo />
      <ScrollToTop />
    </>
  );
}
