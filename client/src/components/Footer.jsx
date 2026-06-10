import { useState } from 'react';
import { postJson } from '../api';
import { brand, navItems, services } from '../data/data';
import { scrollToSection } from '../utils/scroll';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const subscribe = async (event) => {
    event.preventDefault();
    setStatus('');

    try {
      const data = await postJson('/api/newsletter', { email });
      setStatus(data.message);
      setEmail('');
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>{brand.fullName}</h3>
          <p>Luxury grooming redefined.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          {navItems.slice(1, 5).map((item) => (
            <button key={item.target} onClick={() => scrollToSection(item.target)}>{item.label}</button>
          ))}
        </div>
        <div>
          <h4>Services</h4>
          {services.slice(0, 4).map((service) => (
            <button key={service.name} onClick={() => scrollToSection('services')}>{service.name}</button>
          ))}
        </div>
        <div>
          <h4>Contact Info</h4>
          <a href={brand.phoneHref}>{brand.phone}</a>
          <div className="social-row footer-social">
            <a href="#contact" aria-label="Instagram"><i className="fa-brands fa-instagram" /></a>
            <a href="#contact" aria-label="Facebook"><i className="fa-brands fa-facebook-f" /></a>
            <a href={brand.whatsappHref} aria-label="WhatsApp"><i className="fa-brands fa-whatsapp" /></a>
          </div>
        </div>
        <div>
          <h4>Newsletter</h4>
          <form className="newsletter-form" onSubmit={subscribe}>
            <input type="email" placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            <button aria-label="Subscribe">
              <i className="fa-solid fa-arrow-right" aria-hidden="true" />
            </button>
          </form>
          {status && <p className="newsletter-status">{status}</p>}
        </div>
      </div>
      <p className="copyright">© 2026 Royal Cut Barber | Privacy Policy | Terms and Conditions</p>
    </footer>
  );
};

export default Footer;
