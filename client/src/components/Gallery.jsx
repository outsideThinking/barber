import { useMemo, useState } from 'react';
import { galleryCategories, galleryImages } from '../data/data';
import SectionHeading from './SectionHeading';

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState(null);

  const filteredImages = useMemo(() => (
    filter === 'all' ? galleryImages : galleryImages.filter((image) => image.cat === filter)
  ), [filter]);

  return (
    <section id="gallery" className="section gallery-section">
      <div className="container">
        <SectionHeading title="Style Gallery" />
        <div className="filter-row" aria-label="Gallery filters">
          {galleryCategories.map((category) => (
            <button
              key={category.value}
              className={filter === category.value ? 'active' : ''}
              onClick={() => setFilter(category.value)}
            >
              {category.label}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {filteredImages.map((image) => (
            <button key={`${image.title}-${image.url}`} className="gallery-item" onClick={() => setLightbox(image)}>
              <img src={image.url} alt={image.title} />
              <span>{image.title}</span>
            </button>
          ))}
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" role="presentation" onClick={() => setLightbox(null)}>
          <button className="modal-close lightbox-close" onClick={() => setLightbox(null)} aria-label="Close image">
            <i className="fa-solid fa-xmark" aria-hidden="true" />
          </button>
          <img src={lightbox.url} alt={lightbox.title} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
    </section>
  );
};

export default Gallery;
