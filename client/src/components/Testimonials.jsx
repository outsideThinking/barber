import { useRef } from 'react';
import { testimonials } from '../data/data';
import SectionHeading from './SectionHeading';

const Testimonials = () => {
  const sliderRef = useRef(null);

  const scrollSlider = (direction) => {
    sliderRef.current?.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <SectionHeading title="Client Love" />
        <div className="slider-controls">
          <button onClick={() => scrollSlider(-1)} aria-label="Previous reviews">
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
          </button>
          <button onClick={() => scrollSlider(1)} aria-label="Next reviews">
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
        <div ref={sliderRef} className="testimonial-slider">
          {testimonials.map((review) => (
            <article key={review.name} className="glass-card testimonial-card">
              <div className="review-person">
                <img src={review.img} alt={review.name} />
                <div>
                  <h3>{review.name}</h3>
                  <div className="stars" aria-label={`${review.rating} star rating`}>
                    {'★'.repeat(Math.floor(review.rating))}
                    {review.rating % 1 ? '½' : ''}
                  </div>
                </div>
              </div>
              <p>"{review.text}"</p>
            </article>
          ))}
        </div>
        <p className="review-count">Customer Review Counter: 5000+ ★★★★★</p>
      </div>
    </section>
  );
};

export default Testimonials;
