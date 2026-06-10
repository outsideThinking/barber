import { useState } from 'react';
import { brand, navItems } from '../data/data';
import { scrollToSection } from '../utils/scroll';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (target) => {
    scrollToSection(target);
    setIsOpen(false);
  };

  const openAdmin = () => {
    window.location.href = '/admin';
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button className="brand-mark" onClick={() => handleNavigate('home')} aria-label="Go to home">
          <i className="fa-solid fa-scissors" aria-hidden="true" />
          <span>{brand.name}</span>
        </button>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button key={item.target} onClick={() => handleNavigate(item.target)}>
              {item.label}
            </button>
          ))}
        </nav>

        <button className="header-cta" onClick={() => handleNavigate('appointment')}>
          Book Appointment
        </button>

        <button className="admin-link" onClick={openAdmin}>
          Admin
        </button>

        <button className="menu-toggle" onClick={() => setIsOpen((value) => !value)} aria-label="Toggle menu" aria-expanded={isOpen}>
          <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
        </button>
      </div>

      {isOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <button key={item.target} onClick={() => handleNavigate(item.target)}>
              {item.label}
            </button>
          ))}
          <button className="mobile-cta" onClick={() => handleNavigate('appointment')}>
            Book Appointment
          </button>
          <button className="mobile-admin" onClick={openAdmin}>
            Admin Panel
          </button>
        </nav>
      )}
    </header>
  );
};

export default Header;
