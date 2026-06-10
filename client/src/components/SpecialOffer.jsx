import { useState } from 'react';
import { brand } from '../data/data';
import { scrollToSection } from '../utils/scroll';

const SpecialOffer = () => {
  const [claimed, setClaimed] = useState(false);

  const claimOffer = () => {
    setClaimed(true);
    window.dispatchEvent(new CustomEvent('select-service', { detail: 'Premium Grooming' }));
    scrollToSection('appointment');
  };

  return (
    <section className="offer-band">
      <div className="container offer-content">
        <div>
          <h2>Get 20% Off on First Visit</h2>
          <p>Mention code {brand.offerCode} when booking</p>
        </div>
        <button onClick={claimOffer}>{claimed ? 'Offer Applied' : 'Claim Offer'}</button>
      </div>
    </section>
  );
};

export default SpecialOffer;
