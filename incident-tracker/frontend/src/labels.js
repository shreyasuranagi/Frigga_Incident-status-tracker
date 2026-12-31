export const SERVICE_STATUSES = ['operational', 'degraded', 'partial_outage', 'major_outage'];
export const SEVERITIES = ['minor', 'major', 'critical'];
export const INCIDENT_STATUSES = ['investigating', 'identified', 'monitoring', 'resolved'];
// Mirrors backend/src/transitions.js; the server remains the authority.
export const NEXT = {
  investigating: ['identified'],
  identified: ['monitoring'],
  monitoring: ['resolved', 'identified'],
  resolved: ['investigating'],
};
export const label = (s) => (s[0].toUpperCase() + s.slice(1)).replace('_', ' ');
