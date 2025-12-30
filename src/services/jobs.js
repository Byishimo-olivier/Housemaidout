import api from './api';

export async function fetchJobs() {
  const res = await api.get('/jobs');
  return res.data;
}

export async function fetchJob(id) {
  const res = await api.get(`/jobs/${id}`);
  return res.data;
}

export async function createJob(payload) {
  const res = await api.post('/jobs', payload);
  return res.data;
}
