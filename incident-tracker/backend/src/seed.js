import 'dotenv/config';
import mongoose from 'mongoose';
import { Service, Incident } from './models/index.js';

await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/incident_tracker');
await Promise.all([Service.deleteMany({}), Incident.deleteMany({})]); // wipes both collections
const services = await Service.create([
  { name: 'Public API', slug: 'public-api', category: 'Core' },
  { name: 'Web App', slug: 'web-app', category: 'Core' },
  { name: 'Payments', slug: 'payments', category: 'Billing', status: 'degraded' },
  { name: 'Email Delivery', slug: 'email-delivery', category: 'Messaging' },
]);
await Incident.create({
  title: 'Slow payment confirmations',
  summary: 'Some confirmations take over a minute.',
  severity: 'minor',
  affectedServices: [services[2]._id],
  updates: [{ status: 'investigating', message: 'We are looking into delayed confirmations.' }],
});
console.log('Seeded 4 services and 1 incident');
await mongoose.disconnect();
