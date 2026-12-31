import 'dotenv/config';
import mongoose from 'mongoose';
import { app } from './app.js';

const { PORT = 5000, MONGODB_URI = 'mongodb://127.0.0.1:27017/incident_tracker' } = process.env;
try {
  await mongoose.connect(MONGODB_URI);
  app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
} catch (err) {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
}
