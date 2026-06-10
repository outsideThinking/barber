import { useState } from 'react';
import { featureCards } from '../data/data';

const ExtraFeatures = () => {
  const [message, setMessage] = useState('');

  const handleClick = (feature) => {
    setMessage(`${feature.title} selected. Ask our desk team during your visit.`);
  };

  return (
    <section className="features-strip">
      <div className="container feature-grid">
        {featureCards.map((feature) => (
          <button key={feature.title} className="glass-card feature-card" onClick={() => handleClick(feature)}>
            <i className={`${feature.brandIcon ? 'fa-brands' : 'fa-solid'} ${feature.icon}`} aria-hidden="true" />
            <strong>{feature.title}</strong>
            <span>{feature.text}</span>
          </button>
        ))}
      </div>
      {message && <p className="feature-message">{message}</p>}
    </section>
  );
};

export default ExtraFeatures;
