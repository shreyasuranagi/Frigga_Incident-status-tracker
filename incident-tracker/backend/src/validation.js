import { z } from 'zod';
import { SERVICE_STATUSES, SEVERITIES, INCIDENT_STATUSES } from './constants.js';

const text = (max) => z.string().trim().min(1, 'Required').max(max);
export const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id');

export const serviceBody = z.object({
  name: text(60),
  category: text(40),
  status: z.enum(SERVICE_STATUSES).optional(),
}).strict();
export const serviceStatusBody = z.object({ status: z.enum(SERVICE_STATUSES) }).strict();
export const incidentQuery = z.object({
  status: z.enum(INCIDENT_STATUSES).optional(),
  severity: z.enum(SEVERITIES).optional(),
}).strict();
export const incidentBody = z.object({
  title: text(120),
  summary: text(1000),
  severity: z.enum(SEVERITIES),
  affectedServices: z.array(objectId).min(1, 'Select at least one service'),
  serviceStatus: z.enum(SERVICE_STATUSES).optional(),
}).strict();
export const transitionBody = z.object({
  status: z.enum(INCIDENT_STATUSES),
  message: text(500),
  reopen: z.boolean().optional(),
}).strict();
