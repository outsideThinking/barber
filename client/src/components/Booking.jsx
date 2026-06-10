import { useEffect, useState } from 'react';
import { postJson } from '../api';
import { bookingTimes, services } from '../data/data';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  service: '',
  date: '',
  time: '',
  message: ''
};

const Booking = () => {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handler = (event) => {
      setForm((current) => ({ ...current, service: event.detail }));
    };

    window.addEventListener('select-service', handler);
    return () => window.removeEventListener('select-service', handler);
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const data = await postJson('/api/appointments', form);
      setStatus({ type: 'success', message: data.message });
      setForm(initialForm);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="appointment" className="section booking-section">
      <div className="container narrow">
        <div className="glass-card form-shell">
          <div className="section-heading">
            <h2>Book Your Royal Session</h2>
            <p>Choose your service, time, and preferred details.</p>
          </div>
          <form className="form-grid" onSubmit={handleSubmit}>
            <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
            <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <select name="service" value={form.service} onChange={handleChange} required>
              <option value="">Select Service</option>
              {services.map((service) => (
                <option key={service.name} value={service.name}>
                  {service.name}
                </option>
              ))}
              <option value="Basic Package">Basic Package</option>
              <option value="Premium Package">Premium Package</option>
              <option value="Luxury Package">Luxury Package</option>
            </select>
            <input type="date" name="date" value={form.date} onChange={handleChange} required />
            <select name="time" value={form.time} onChange={handleChange} required>
              <option value="">Select Time</option>
              {bookingTimes.map((time) => (
                <option key={time} value={time}>
                  {time}
                </option>
              ))}
            </select>
            <textarea name="message" placeholder="Special requests" value={form.message} onChange={handleChange} rows="3" />
            <button type="submit" className="primary-btn full-width" disabled={isSubmitting}>
              {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
            </button>
            {status && <p className={`form-status ${status.type}`}>{status.message}</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Booking;
