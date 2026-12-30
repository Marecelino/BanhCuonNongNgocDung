import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { menuGroups } from '../data/menu';

export function GallerySection() {
  const dishes = menuGroups.find(group => group.id === 'mon-nong').items;
  return (
    <section id="hinh-anh" className="gallery-section section-padding">
      <Container>
        <SectionHeading title="Hình ảnh món sáng" align="center" />
        <div className="gallery-section__grid">
          {dishes.map(item => (
            <figure key={item.id} className="gallery-card">
              <picture className="gallery-card__image-frame">
                <source type="image/webp" srcSet={item.imageThumb} />
                <img className="gallery-card__image" src={item.imageFallback}
                  alt={item.imageAlt} width="400" height="300" loading="lazy" decoding="async" />
              </picture>
              <figcaption className="gallery-card__caption">
                <span className="gallery-card__label">{item.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
