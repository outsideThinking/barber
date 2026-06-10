import { whyChoose } from '../data/data';
import SectionHeading from './SectionHeading';

const WhyChoose = () => (
  <section className="section why-section">
    <div className="container">
      <SectionHeading title="Why Choose Us" />
      <div className="why-grid">
        {whyChoose.map((item) => (
          <div key={item} className="glass-card why-card">
            <i className="fa-solid fa-circle-check" aria-hidden="true" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChoose;
