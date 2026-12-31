import mongoose from 'mongoose';
import { SERVICE_STATUSES, SEVERITIES, INCIDENT_STATUSES } from '../constants.js';

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true, trim: true },
  status: { type: String, enum: SERVICE_STATUSES, default: 'operational' },
  lastCheckedAt: { type: Date, default: Date.now },
}, { timestamps: true });

const updateSchema = new mongoose.Schema({
  status: { type: String, enum: INCIDENT_STATUSES, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const incidentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  summary: { type: String, required: true },
  severity: { type: String, enum: SEVERITIES, required: true },
  status: { type: String, enum: INCIDENT_STATUSES, default: 'investigating' },
  affectedServices: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }],
  updates: [updateSchema],
}, { timestamps: true });

export const Service = mongoose.model('Service', serviceSchema);
export const Incident = mongoose.model('Incident', incidentSchema);
