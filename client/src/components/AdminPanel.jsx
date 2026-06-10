import { useEffect, useMemo, useState } from 'react';
import { requestJson } from '../api';
import { brand } from '../data/data';

const statuses = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

const AdminPanel = () => {
  const [appointments, setAppointments] = useState([]);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const loadAppointments = async () => {
    setIsLoading(true);
    setMessage('');

    try {
      const data = await requestJson('/api/submissions');
      setAppointments(data.appointments || []);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const filteredAppointments = useMemo(() => {
    const search = query.trim().toLowerCase();

    return appointments.filter((appointment) => {
      const matchesSearch = !search || [
        appointment.name,
        appointment.phone,
        appointment.email,
        appointment.service,
        appointment.date,
        appointment.time
      ].some((value) => String(value || '').toLowerCase().includes(search));

      const matchesStatus = statusFilter === 'All' || (appointment.status || 'Pending') === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [appointments, query, statusFilter]);

  const stats = {
    total: appointments.length,
    pending: appointments.filter((item) => (item.status || 'Pending') === 'Pending').length,
    confirmed: appointments.filter((item) => item.status === 'Confirmed').length,
    completed: appointments.filter((item) => item.status === 'Completed').length
  };

  const updateStatus = async (id, status) => {
    try {
      const data = await requestJson(`/api/appointments/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status })
      });

      setAppointments((current) => current.map((item) => (item.id === id ? data.appointment : item)));
      setMessage(data.message);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const deleteAppointment = async (id) => {
    const shouldDelete = window.confirm('Delete this appointment?');
    if (!shouldDelete) return;

    try {
      const data = await requestJson(`/api/appointments/${id}`, { method: 'DELETE' });
      setAppointments((current) => current.filter((item) => item.id !== id));
      setMessage(data.message);
    } catch (error) {
      setMessage(error.message);
    }
  };

  const exportCsv = () => {
    const header = ['Name', 'Phone', 'Email', 'Service', 'Date', 'Time', 'Status', 'Message'];
    const rows = filteredAppointments.map((appointment) => [
      appointment.name,
      appointment.phone,
      appointment.email,
      appointment.service,
      appointment.date,
      appointment.time,
      appointment.status || 'Pending',
      appointment.message || ''
    ]);

    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell || '').replaceAll('"', '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'royal-cut-appointments.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="admin-page">
      <section className="admin-hero">
        <div className="container admin-topbar">
          <div>
            <p className="eyebrow">{brand.fullName}</p>
            <h1>Appointment Admin Panel</h1>
            <p>View, search, update, and export booked appointment data.</p>
          </div>
          <a className="primary-btn" href="/">
            Back to Website
          </a>
        </div>
      </section>

      <section className="admin-section">
        <div className="container">
          <div className="admin-stats">
            <div className="glass-card"><span>Total</span><strong>{stats.total}</strong></div>
            <div className="glass-card"><span>Pending</span><strong>{stats.pending}</strong></div>
            <div className="glass-card"><span>Confirmed</span><strong>{stats.confirmed}</strong></div>
            <div className="glass-card"><span>Completed</span><strong>{stats.completed}</strong></div>
          </div>

          <div className="glass-card admin-card">
            <div className="admin-toolbar">
              <input placeholder="Search by name, phone, email, service, date..." value={query} onChange={(event) => setQuery(event.target.value)} />
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
                <option>All</option>
                {statuses.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
              <button onClick={loadAppointments}>Refresh</button>
              <button onClick={exportCsv} disabled={!filteredAppointments.length}>Export CSV</button>
            </div>

            {message && <p className="admin-message">{message}</p>}

            {isLoading ? (
              <p className="empty-state">Loading appointments...</p>
            ) : filteredAppointments.length ? (
              <div className="table-wrap">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Phone</th>
                      <th>Email</th>
                      <th>Service</th>
                      <th>Date</th>
                      <th>Time</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAppointments.map((appointment) => (
                      <tr key={appointment.id}>
                        <td>
                          <strong>{appointment.name}</strong>
                          {appointment.message && <small>{appointment.message}</small>}
                        </td>
                        <td><a href={`tel:${appointment.phone}`}>{appointment.phone}</a></td>
                        <td><a href={`mailto:${appointment.email}`}>{appointment.email}</a></td>
                        <td>{appointment.service}</td>
                        <td>{appointment.date}</td>
                        <td>{appointment.time}</td>
                        <td>
                          <select value={appointment.status || 'Pending'} onChange={(event) => updateStatus(appointment.id, event.target.value)}>
                            {statuses.map((status) => (
                              <option key={status}>{status}</option>
                            ))}
                          </select>
                        </td>
                        <td>
                          <button className="danger-btn" onClick={() => deleteAppointment(appointment.id)}>
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="empty-state">No appointments found. Book one from the website, then refresh this page.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AdminPanel;
