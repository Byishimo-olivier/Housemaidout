import api from './api';

// Fetch current user's applications (backend exposes /api/applications/me for maids)
export async function fetchApplications() {
  const res = await api.get('/jobs');
  return res.data;
}

export async function fetchMyApplications() {
  return fetchApplications();
}
