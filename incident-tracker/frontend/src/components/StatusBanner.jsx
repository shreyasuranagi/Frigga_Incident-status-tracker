import { SERVICE_STATUSES, label } from '../labels.js';

export default function StatusBanner({ services, at }) {
  const worst = Math.max(0, ...services.map((s) => SERVICE_STATUSES.indexOf(s.status)));
  const status = SERVICE_STATUSES[worst];
  const headline = !services.length ? 'No services yet'
    : worst === 0 ? 'All systems operational' : `System status: ${label(status)}`;
  return (
    <header className={`banner ${status}`}>
      <h1>{headline}</h1>
      <p>Last updated {at.toLocaleString()}</p>
    </header>
  );
}
