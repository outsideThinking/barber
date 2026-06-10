import { useState } from 'react';
import { services } from '../data/data';
import { scrollToSection } from '../utils/scroll';
import SectionHeading from './SectionHeading';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const bookService = (service) => {
    window.dispatchEvent(new CustomEvent('select-service', { detail: service.name }));
    scrollToSection('appointment');
  };

  return (
    <section id="services" className="section services-section">
      <div className="container">
        <SectionHeading title="Premium Services" text="Tailored grooming for the modern gentleman" />
        <div className="card-grid service-grid">
          {services.map((service) => (
            <article key={service.name} className="glass-card service-card">
              <i className={`fa-solid ${service.icon}`} aria-hidden="true" />
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
              <div className="service-meta">
                <strong>{service.price}</strong>
                <span>{service.duration}</span>
              </div>
              <div className="button-row">
                <button className="outline-small" onClick={() => setSelectedService(service)}>
                  Learn More
                </button>
                <button className="gold-small" onClick={() => bookService(service)}>
                  Book
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedService && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedService(null)}>
          <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="service-modal-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedService(null)} aria-label="Close service details">
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
            <i className={`fa-solid ${selectedService.icon} modal-icon`} aria-hidden="true" />
            <h3 id="service-modal-title">{selectedService.name}</h3>
            <p>{selectedService.desc}. Session duration is approximately {selectedService.duration}.</p>
            <strong>{selectedService.price}</strong>
            <button className="primary-btn" onClick={() => bookService(selectedService)}>
              Book This Service
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;
