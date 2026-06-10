import { about } from '../data/data';

const About = () => (
  <section id="about" className="section about-section">
    <div className="container two-column">
      <div className="image-panel">
        <img src={about.image} alt="Luxury barber interior" />
      </div>
      <div className="content-panel">
        <h2>{about.title}</h2>
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <div className="stats-grid">
          {about.stats.map((stat) => (
            <div key={stat.label} className="glass-card stat-card">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
