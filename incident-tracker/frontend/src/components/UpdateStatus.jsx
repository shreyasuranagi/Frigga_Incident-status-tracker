import { useState } from 'react';
import { api } from '../api.js';
import { NEXT, label } from '../labels.js';
import Modal from './Modal.jsx';

export default function UpdateStatus({ incident, act, onClose }) {
  const [status, setStatus] = useState(NEXT[incident.status][0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return setError('Write an update note.');
    const body = { status, message, reopen: incident.status === 'resolved' };
    const ok = await act(() => api.moveIncident(incident._id, body).catch((err) => {
      setError(err.message);
      throw err;
    }));
    if (ok) onClose();
  };

  return (
    <Modal title={`Update: ${incident.title}`} onClose={onClose}>
      <form onSubmit={submit} noValidate>
        <label>New status
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {NEXT[incident.status].map((v) => <option key={v} value={v}>{label(v)}</option>)}
          </select>
        </label>
        <label>Update note<textarea value={message} onChange={(e) => setMessage(e.target.value)} /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button>Post update</button>
      </form>
    </Modal>
  );
}
