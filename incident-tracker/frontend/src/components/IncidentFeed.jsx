import { useState } from 'react';
import { api } from '../api.js';
import { INCIDENT_STATUSES, SEVERITIES, label } from '../labels.js';
import UpdateStatus from './UpdateStatus.jsx';

export default function IncidentFeed({ incidents, filters, setFilters, act, onCreate }) {
  const [updating, setUpdating] = useState(null);
  const filter = (key, options) => (
    <select aria-label={`Filter by ${key}`} value={filters[key] || ''}
      onChange={(e) => {
        const next = { ...filters, [key]: e.target.value };
        if (!e.target.value) delete next[key];
        setFilters(next);
      }}>
      <option value="">Any {key}</option>
      {options.map((v) => <option key={v} value={v}>{label(v)}</option>)}
    </select>
  );

  return (
    <section className="incident-section">
      <h2><u>Incidents</u></h2>
      <h3>Report NEW Incident</h3>
      <button onClick={onCreate}>Report incident</button>
      <br></br>
      <div className="incident-controls">
        <div className="incident-filters">
          <h3>Search and filter</h3>
          <div className="row">
            {filter('status', INCIDENT_STATUSES)}{filter('severity', SEVERITIES)}
          </div>
        </div>
      </div>
      {!incidents.length && <p>No incidents match.</p>}
      {incidents.map((i) => (
        <article key={i._id} className="incident">
          <h3>{i.title}</h3>
          <p>{label(i.severity)} severity, {i.status}. Affects {i.affectedServices.map((s) => s.name).join(', ')}</p>
          <p>{i.summary}</p>
          <details>
            <summary>Timeline ({i.updates.length})</summary>
            <ol>
              {i.updates.map((u) => (
                <li key={u._id}><b>{label(u.status)}</b> {new Date(u.createdAt).toLocaleString()}<br />{u.message}</li>
              ))}
            </ol>
          </details>
          <div className="row">
            <button onClick={() => setUpdating(i)}>{i.status === 'resolved' ? 'Reopen' : 'Update status'}</button>
            <button onClick={() => window.confirm('Delete this incident?') && act(() => api.deleteIncident(i._id))}>Delete</button>
          </div>
        </article>
      ))}
      {updating && <UpdateStatus incident={updating} act={act} onClose={() => setUpdating(null)} />}
    </section>
  );
}
