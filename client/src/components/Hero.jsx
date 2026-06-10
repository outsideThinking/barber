import { hero } from '../data/data';
import { scrollToSection } from '../utils/scroll';

const Hero = () => (
  <section id="home" className="hero-section" style={{ '--hero-image': `url(${hero.image})` }}>
    <div className="container hero-content">
      <p className="eyebrow">{hero.eyebrow}</p>
      <h1>
        <span>{hero.titleLead}</span> {hero.titleRest}
      </h1>
      <p className="hero-subtitle">{hero.subtitle}</p>
      <div className="hero-actions">
        <button className="primary-btn" onClick={() => scrollToSection('appointment')}>
          Book Appointment
        </button>
        <button className="secondary-btn" onClick={() => scrollToSection('services')}>
          View Services
        </button>
      </div>
    </div>
    <button className="scroll-indicator" onClick={() => scrollToSection('about')} aria-label="Scroll to about">
      <i className="fa-solid fa-chevron-down" aria-hidden="true" />
    </button>
  </section>
);

export default Hero;
