import api from './api';

export async function fetchMyContracts() {
  const res = await api.get('/contracts/me');
  return res.data;
}

export async function downloadContract(id) {
  // returns axios Response with blob
  const res = await api.get(`/contracts/${id}/download`, { responseType: 'blob' });
  return res;
}

export async function terminateContract(id) {
  const res = await api.post(`/contracts/${id}/terminate`);
  return res.data;
}
