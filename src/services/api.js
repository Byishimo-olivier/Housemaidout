import axios from 'axios';

const baseURL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    // avoid logging the full token; show a short preview and length
    const preview = token.length > 10 ? token.substring(0, 6) + '...' + token.substring(token.length - 4) : token;
    config.headers.Authorization = `Bearer ${token}`;
    console.debug(`[api] ${config.method ? config.method.toUpperCase() : ''} ${config.url} -> Authorization: present (preview=${preview}, len=${token.length})`);
  } else {
    console.debug(`[api] ${config.method ? config.method.toUpperCase() : ''} ${config.url} -> Authorization: absent`);
  }
  // log presence of bypass header if set on this request
  const bypassHeader = (config.headers && (config.headers['X-Bypass-Auth-Redirect'] || config.headers['x-bypass-auth-redirect'])) || null;
  if (bypassHeader) {
    console.debug('[api] X-Bypass-Auth-Redirect header present for request', bypassHeader);
  }
  return config;
});

// Global response interceptor: handle 401/403 centrally so UI can react (logout/redirect)
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;
    const headers = err?.config?.headers || {};
    // robust case-insensitive check for X-Bypass-Auth-Redirect in different header shapes
    const skipRedirect = headers['X-Bypass-Auth-Redirect'] === '1' || headers['x-bypass-auth-redirect'] === '1' || headers['X-Bypass-Auth-Redirect'] === 1 || headers['x-bypass-auth-redirect'] === 1
      || (headers && headers.common && (headers.common['X-Bypass-Auth-Redirect'] === '1' || headers.common['x-bypass-auth-redirect'] === '1'));

    if (status === 401) {
      const reqUrl = err?.config?.url || err?.config?.baseURL + err?.config?.url;
      console.debug('[api] 401 response for', reqUrl, '; headers:', err?.config?.headers, '; skipRedirect:', skipRedirect);
      if (skipRedirect) {
        console.debug('API responded with 401 but skipRedirect header present - not clearing token');
        return Promise.reject(err);
      }
      console.warn('API responded with 401 - clearing token and redirecting to login');
      localStorage.removeItem('auth_token');
      // force a reload to /login to clear app state
      window.location.href = '/login';
      return Promise.reject(err);
    }
    if (status === 403) {
      console.warn('API responded with 403 - access denied');
    }
    return Promise.reject(err);
  }
);

export function resolveAssetUrl(path) {
  if (!path) return path;
  // if already absolute (http:// or https:// or //) return as-is
  if (/^(https?:)?\/\//i.test(path)) return path;
  // if path starts with /uploads, point it at the backend root (strip trailing /api if present)
  if (path.startsWith('/uploads/')) {
    const apiBase = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080/api';
    const root = apiBase.replace(/\/api\/?$/, '');
    return `${root}${path}`;
  }
  return path;
}

export default api;
