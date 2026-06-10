import { brand } from '../data/data';
import { scrollToSection } from '../utils/scroll';

const FloatingButtons = () => (
  <div className="floating-buttons" aria-label="Quick contact actions">
    <a href={brand.whatsappHref} target="_blank" rel="noreferrer" aria-label="Open WhatsApp">
      <i className="fa-brands fa-whatsapp" aria-hidden="true" />
    </a>
    <a href={brand.phoneHref} aria-label="Call Royal Cut Barber">
      <i className="fa-solid fa-phone" aria-hidden="true" />
    </a>
    <button onClick={() => scrollToSection('appointment')} aria-label="Book appointment">
      <i className="fa-solid fa-calendar-days" aria-hidden="true" />
    </button>
  </div>
);

export default FloatingButtons;
