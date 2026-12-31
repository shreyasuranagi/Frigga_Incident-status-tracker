import { useState } from 'react';
import { api } from '../api.js';
import { SEVERITIES, SERVICE_STATUSES, label } from '../labels.js';
import Modal from './Modal.jsx';

export default function CreateIncident({ services, onDone, onClose }) {
  const [form, setForm] = useState({ title: '', summary: '', severity: 'minor', affectedServices: [], serviceStatus: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const toggle = (id) => setForm({
    ...form,
    affectedServices: form.affectedServices.includes(id)
      ? form.affectedServices.filter((x) => x !== id)
      : [...form.affectedServices, id],
  });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { serviceStatus, ...body } = form;
      await api.createIncident(serviceStatus ? { ...body, serviceStatus } : body);
      await onDone();
      onClose();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  // Validation is left to the API so its messages are the single source of truth.
  return (
    <Modal title="Report incident" onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <label>Title<input value={form.title} onChange={set('title')} /></label>
        <label>Summary<textarea value={form.summary} onChange={set('summary')} /></label>
        <label>Severity
          <select value={form.severity} onChange={set('severity')}>
            {SEVERITIES.map((v) => <option key={v} value={v}>{label(v)}</option>)}
          </select>
        </label>
        <fieldset>
          <legend>Affected services</legend>
          {services.map((s) => (
            <label key={s._id} className="check">
              <input type="checkbox" checked={form.affectedServices.includes(s._id)} onChange={() => toggle(s._id)} />{s.name}
            </label>
          ))}
        </fieldset>
        <label>Set their status to
          <select value={form.serviceStatus} onChange={set('serviceStatus')}>
            <option value="">Leave unchanged</option>
            {SERVICE_STATUSES.map((v) => <option key={v} value={v}>{label(v)}</option>)}
          </select>
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <button disabled={saving}>{saving ? 'Saving…' : 'Create incident'}</button>
      </form>
    </Modal>
  );
}
