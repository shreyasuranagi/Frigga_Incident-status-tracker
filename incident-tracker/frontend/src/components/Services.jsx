import { useState } from 'react';
import { api } from '../api.js';
import { SERVICE_STATUSES, label } from '../labels.js';

export default function Services({ services, act }) {
  const [form, setForm] = useState({ name: '', category: '' });
  const field = (key, text) => (
    <input aria-label={text} placeholder={text} required value={form[key]}
      onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
  );
  const add = async (e) => {
    e.preventDefault();
    if (await act(() => api.createService(form))) setForm({ name: '', category: '' });
  };

  return (
    <section>
      <h2>Services</h2>
      {!services.length && <p>Add your first service below.</p>}
      <div className="grid">
        {services.map((s) => (
          <article key={s._id} className={`card ${s.status}`}>
            <h3>{s.name}</h3>
            <p>{s.category}, checked {new Date(s.lastCheckedAt).toLocaleTimeString()}</p>
            <span className="badge">{label(s.status)}</span>
            <div className="row">
              <select aria-label={`Status of ${s.name}`} value={s.status}
                onChange={(e) => act(() => api.setServiceStatus(s._id, e.target.value))}>
                {SERVICE_STATUSES.map((v) => <option key={v} value={v}>{label(v)}</option>)}
              </select>
              <button onClick={() => act(() => api.checkService(s._id))}>Simulate check</button>
            </div>
          </article>
        ))}
      </div>
      <form className="row" onSubmit={add}>
        {field('name', 'Service name')}{field('category', 'Category')}
        <button>Add service</button>
      </form>
    </section>
  );
}
