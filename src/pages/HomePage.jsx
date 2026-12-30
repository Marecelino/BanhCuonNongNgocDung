import { useRef, useState, useEffect } from 'react';
import { SiteLayout } from '../components/SiteLayout';
import { HeroSection } from '../sections/HeroSection';
import { MenuSection } from '../sections/MenuSection';
import { LatestNewsSection } from '../sections/LatestNewsSection';
import { ContactSection } from '../sections/ContactSection';

export function HomePage() {
  const heroRef = useRef(null);
  const contactRef = useRef(null);
  const [isHeroVisible, setIsHeroVisible] = useState(true);
  const [isContactVisible, setIsContactVisible] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    // Only hide the dock when all inline actions are within the usable viewport.
    const hero = heroRef.current;
    const contact = contactRef.current;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const visible = entry.intersectionRatio >= 0.99;
        if (entry.target === hero) setIsHeroVisible(visible);
        if (entry.target === contact) setIsContactVisible(visible);
      }
    }, { rootMargin: '-64px 0px 0px', threshold: 0.99 });

    observer.observe(hero);
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  const isDockVisible = !isHeroVisible && !isContactVisible;

  return (
    <SiteLayout currentPath="/" dockVisibleOverride={isDockVisible}>
      <HeroSection heroRef={heroRef} />
      <MenuSection />
      <LatestNewsSection />
      <ContactSection contactRef={contactRef} />
    </SiteLayout>
  );
}
