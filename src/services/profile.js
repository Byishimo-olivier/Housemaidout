import api from './api';

/**
 * Convenience helpers for profile-related API calls
 */

/**
 * Convert a comma-separated string or array into an array of trimmed strings
 * @param {string|string[]|undefined|null} skills
 * @returns {string[]}
 */
function toSkillsArray(skills) {
  if (!skills) return [];
  if (Array.isArray(skills)) return skills.filter(Boolean).map(s => String(s).trim());
  return String(skills)
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
}

export async function getProfile() {
  const token = localStorage.getItem('auth_token');
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await api.get('/users/me', { headers });
  return res.data;
}

export async function updateUser(payload) {
  // normalize skills if provided as string
  const body = { ...payload };
  if (body.skills && typeof body.skills === 'string') body.skills = toSkillsArray(body.skills);
  // add a debug log to capture what headers are actually sent by axios for this request
  console.debug('[profile] updateUser - preparing request to /users/me');
  const token = localStorage.getItem('auth_token');
  const headers = { 'X-Bypass-Auth-Redirect': '1' };
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const preview = token ? (token.length>8? token.substring(0,6)+'...'+token.substring(token.length-4): token) : null;
    console.debug('[profile] updateUser - token preview:', preview, 'headers:', headers, 'body preview:', { skills: body.skills, avatar: body.avatar });
  } catch (e) { console.debug('[profile] updateUser - debug failed', e); }
  const res = await api.put('/users/me', body, { headers });
  console.debug('[profile] updateUser - response status', res.status);
  return res.data;
}

export async function uploadResume(file) {
  if (!file) throw new Error('No file provided');
  const fd = new FormData();
  fd.append('file', file);
  const token = localStorage.getItem('auth_token');
  const headers = { 'Content-Type': 'multipart/form-data', 'X-Bypass-Auth-Redirect': '1' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await api.post('/users/me/resume', fd, { headers });
  // server returns { url: '/uploads/...'}
  return res.data && res.data.url ? res.data.url : res.data;
}

export async function uploadAvatar(file) {
  if (!file) throw new Error('No file provided');
  const fd = new FormData();
  fd.append('file', file);
  const token = localStorage.getItem('auth_token');
  const headers = { 'Content-Type': 'multipart/form-data', 'X-Bypass-Auth-Redirect': '1' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await api.post('/users/me/avatar', fd, { headers });
  // server returns { url: '/uploads/...'}
  return res.data && res.data.url ? res.data.url : res.data;
}

export async function findByEmail(email) {
  if (!email) throw new Error('email is required');
  const token = localStorage.getItem('auth_token');
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await api.get(`/users/by-email?email=${encodeURIComponent(email)}`, { headers });
  return res.data;
}

export async function searchUsers(q) {
  const token = localStorage.getItem('auth_token');
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const res = await api.get(`/users${q ? `?search=${encodeURIComponent(q)}` : ``}`, { headers });
  return res.data;
}

export async function updateMaidProfile(payload) {
  // payload expected to match UpdateMaidProfileRequest
  // Ensure list fields are sent as real arrays (not JSON strings) so jsonb columns receive valid JSON
  const body = { ...payload };
  // If the caller passed comma-separated strings, convert them to arrays
  const normalizeList = v => {
    if (!v) return null;
    if (Array.isArray(v)) return v.filter(Boolean);
    if (typeof v === 'string') return v.split(',').map(s => s.trim()).filter(Boolean);
    return v;
  };
  body.specializations = normalizeList(body.specializations);
  body.languages = normalizeList(body.languages);
  body.certifications = normalizeList(body.certifications);

  const token = localStorage.getItem('auth_token');
  const headers = { 'X-Bypass-Auth-Redirect': '1' };
  if (token) headers.Authorization = `Bearer ${token}`;
  // debug the headers and token_preview just before sending
  try {
    const preview = token ? (token.length>8? token.substring(0,6)+'...'+token.substring(token.length-4): token) : null;
    console.debug('[profile] updateMaidProfile - sending PUT /maids/me; token preview:', preview, 'headers:', headers, 'body preview:', { specializations: body.specializations, languages: body.languages, certifications: body.certifications });
  } catch (e) { console.debug('[profile] updateMaidProfile - debug failed', e); }
  const res = await api.put('/maids/me', body, { headers });
  return res.data;
}

export async function updateEmployerProfile(payload) {
  const token = localStorage.getItem('auth_token');
  const headers = { 'X-Bypass-Auth-Redirect': '1' };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await api.put('/employers/me', payload, { headers });
  return res.data;
}

const profileService = {
  getProfile,
  updateUser,
  uploadResume,
  uploadAvatar,
  updateMaidProfile,
  updateEmployerProfile,
};

export default profileService;
