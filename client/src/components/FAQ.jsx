import { useState } from 'react';
import { faqs } from '../data/data';

const FAQ = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="section faq-section">
      <div className="container narrow">
        <div className="section-heading">
          <h2>FAQs</h2>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <div key={item.q} className="faq-item">
              <button onClick={() => setActive(active === index ? null : index)} aria-expanded={active === index}>
                <span>{item.q}</span>
                <i className={`fa-solid fa-chevron-${active === index ? 'up' : 'down'}`} aria-hidden="true" />
              </button>
              {active === index && <p>{item.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
