import { pricingPlans } from '../data/data';
import { scrollToSection } from '../utils/scroll';
import SectionHeading from './SectionHeading';

const Pricing = () => {
  const selectPlan = (plan) => {
    window.dispatchEvent(new CustomEvent('select-service', { detail: `${plan.name} Package` }));
    scrollToSection('appointment');
  };

  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        <SectionHeading title="Elegant Pricing" />
        <div className="pricing-grid">
          {pricingPlans.map((plan) => (
            <article key={plan.name} className={`pricing-card ${plan.highlight ? 'featured' : 'glass-card'}`}>
              {plan.highlight && <span className="badge">Most Popular</span>}
              <h3>{plan.name}</h3>
              <strong>{plan.price}</strong>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <i className="fa-solid fa-circle-check" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="primary-btn full-width" onClick={() => selectPlan(plan)}>
                Select Plan
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
