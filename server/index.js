import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');

app.use(cors());
app.use(express.json());

const submissions = {
  appointments: [],
  contacts: [],
  newsletters: []
};

const connectDb = async () => {
  if (!process.env.MONGO_URI) return;

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');
  } catch (error) {
    console.warn('MongoDB connection skipped:', error.message);
  }
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'Royal Cut Barber API' });
});

app.get('/api/submissions', (_req, res) => {
  res.json(submissions);
});

app.post('/api/appointments', (req, res) => {
  const { name, phone, email, service, date, time } = req.body;

  if (!name || !phone || !email || !service || !date || !time) {
    return res.status(400).json({ message: 'Please fill all required appointment fields.' });
  }

  const appointment = { id: Date.now(), status: 'Pending', ...req.body, createdAt: new Date().toISOString() };
  submissions.appointments.push(appointment);
  return res.status(201).json({ message: 'Appointment booked. We will confirm shortly.', appointment });
});

app.patch('/api/appointments/:id', (req, res) => {
  const appointment = submissions.appointments.find((item) => String(item.id) === req.params.id);

  if (!appointment) {
    return res.status(404).json({ message: 'Appointment not found.' });
  }

  appointment.status = req.body.status || appointment.status;
  return res.json({ message: 'Appointment updated.', appointment });
});

app.delete('/api/appointments/:id', (req, res) => {
  const index = submissions.appointments.findIndex((item) => String(item.id) === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Appointment not found.' });
  }

  const [appointment] = submissions.appointments.splice(index, 1);
  return res.json({ message: 'Appointment deleted.', appointment });
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Please complete the contact form.' });
  }

  const contact = { id: Date.now(), ...req.body, createdAt: new Date().toISOString() };
  submissions.contacts.push(contact);
  return res.status(201).json({ message: 'Message received. We will reply soon.', contact });
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Please enter your email address.' });
  }

  const signup = { id: Date.now(), email, createdAt: new Date().toISOString() };
  submissions.newsletters.push(signup);
  return res.status(201).json({ message: 'You are subscribed to Royal Cut updates.', signup });
});

app.use(express.static(clientDistPath));

app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ message: 'API route not found.' });
  }

  return res.sendFile(path.join(clientDistPath, 'index.html'));
});

connectDb().finally(() => {
  app.listen(port, () => {
    console.log(`Royal Cut Barber API running on http://localhost:${port}`);
  });
});
