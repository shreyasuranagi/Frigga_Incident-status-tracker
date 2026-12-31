import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from './api.js';
import StatusBanner from './components/StatusBanner.jsx';
import Services from './components/Services.jsx';
import IncidentFeed from './components/IncidentFeed.jsx';
import CreateIncident from './components/CreateIncident.jsx';

export default function App() {
  const [data, setData] = useState(null);
  const [filters, setFilters] = useState({});
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);
  const latest = useRef(0);

  const load = useCallback(async () => {
    const id = ++latest.current;
    try {
      const [services, incidents] = await Promise.all([api.services(), api.incidents(filters)]);
      if (id !== latest.current) return; // ignore stale responses
      setData({ services, incidents, at: new Date() });
      setError('');
    } catch (e) {
      if (id === latest.current) setError(e.message);
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  // Runs a mutation, then refreshes so services and incidents stay in step.
  const act = async (fn) => {
    try { await fn(); await load(); return true; }
    catch (e) { setError(e.message); return false; }
  };

  return (
    <main>
      {data && <StatusBanner services={data.services} at={data.at} />}
      {error && <p className="error" role="alert">{error} <button onClick={load}>Retry</button></p>}
      {!data ? (!error && <p>Loading status…</p>) : (
        <>
          <Services services={data.services} act={act} />
          <IncidentFeed incidents={data.incidents} filters={filters} setFilters={setFilters}
            act={act} onCreate={() => setCreating(true)} />
          {creating && <CreateIncident services={data.services} onDone={load} onClose={() => setCreating(false)} />}
        </>
      )}
    </main>
  );
}
