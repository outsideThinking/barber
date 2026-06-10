import { useState } from 'react';
import { postJson } from '../api';
import { brand } from '../data/data';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus(null);

    try {
      const data = await postJson('/api/contact', form);
      setStatus({ type: 'success', message: data.message });
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <div>
          <h2>Visit Us</h2>
          <div className="contact-list">
            <p><i className="fa-solid fa-location-dot" aria-hidden="true" /> {brand.address}</p>
            <p><i className="fa-solid fa-phone" aria-hidden="true" /> <a href={brand.phoneHref}>{brand.phone}</a></p>
            <p><i className="fa-solid fa-envelope" aria-hidden="true" /> <a href={`mailto:${brand.email}`}>{brand.email}</a></p>
            <p><i className="fa-solid fa-clock" aria-hidden="true" /> {brand.hours}</p>
          </div>
          <iframe className="map-frame" src={brand.mapUrl} title="Royal Cut Barber map" loading="lazy" />
        </div>

        <div className="glass-card contact-form-card">
          <h3>Send a Message</h3>
          <form onSubmit={handleSubmit} className="stack-form">
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <textarea name="message" rows="4" placeholder="Your message" value={form.message} onChange={handleChange} required />
            <button className="primary-btn" type="submit">Submit</button>
            {status && <p className={`form-status ${status.type}`}>{status.message}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
