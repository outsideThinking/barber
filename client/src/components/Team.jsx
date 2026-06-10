import { teamMembers } from '../data/data';
import SectionHeading from './SectionHeading';

const Team = () => (
  <section id="team" className="section team-section">
    <div className="container">
      <SectionHeading title="Elite Barbers" />
      <div className="card-grid team-grid">
        {teamMembers.map((member) => (
          <article key={member.name} className="glass-card team-card">
            <img src={member.img} alt={member.name} />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
            <span>Experience: {member.exp}</span>
            <div className="social-row">
              {member.social.map((icon) => (
                <a key={icon} href={icon === 'fa-whatsapp' ? 'https://wa.me/919876543210' : '#contact'} aria-label={`${member.name} ${icon}`}>
                  <i className={`fa-brands ${icon}`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Team;
