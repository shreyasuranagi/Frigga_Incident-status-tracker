const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, method = 'GET', body) {
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: body && { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error('Cannot reach the API. Is the backend running?');
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const details = data.details?.map((d) => `${d.field}: ${d.message}`).join('; ');
    throw new Error(details || data.error || 'Request failed');
  }
  return data;
}

export const api = {
  services: () => request('/services'),
  incidents: (filters) => request(`/incidents?${new URLSearchParams(filters)}`),
  createService: (body) => request('/services', 'POST', body),
  setServiceStatus: (id, status) => request(`/services/${id}/status`, 'PATCH', { status }),
  checkService: (id) => request(`/services/${id}/check`, 'POST'),
  createIncident: (body) => request('/incidents', 'POST', body),
  moveIncident: (id, body) => request(`/incidents/${id}/status`, 'PATCH', body),
  deleteIncident: (id) => request(`/incidents/${id}`, 'DELETE'),
};
