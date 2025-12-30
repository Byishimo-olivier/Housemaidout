import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Initialize user to a token placeholder if present so routes don't redirect immediately on page refresh
  const [user, setUser] = useState(() => {
    const t = localStorage.getItem('auth_token');
    return t ? { token: t } : null;
  });
  // loading indicates we're validating the token / fetching profile
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('auth_token')));

  // helper: normalize server user shape to include a `role` string ('maid'|'employer'|'admin')
  function normalizeUser(u) {
    if (!u) return u;
    const copy = { ...u };
    if (!copy.role && copy.userType) {
      // backend returns `userType` (enum like 'MAID'|'EMPLOYER'), normalize to lowercase
      copy.role = typeof copy.userType === 'string' ? copy.userType.toLowerCase() : (copy.userType.name || '').toLowerCase();
    }
    return copy;
  }

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      setLoading(true);
      // fetch current user profile when token exists
      (async () => {
        try {
          const res = await api.get('/users/me');
          setUser(normalizeUser(res.data));
        } catch (err) {
          // fallback to just token if profile fetch fails
          setUser({ token });
        } finally {
          setLoading(false);
        }
      })();
    } else {
      setLoading(false);
    }
  }, []);

  // returns the user object (fetched or provided)
  async function login(token, userData) {
    localStorage.setItem('auth_token', token);

    if (userData && userData.role) {
      const normalized = normalizeUser(userData);
      setUser(normalized);
      setLoading(false);
      return normalized;
    }

    try {
      setLoading(true);
      const res = await api.get('/users/me');
      const normalized = normalizeUser(res.data);
      setUser(normalized);
      return normalized;
    } catch (err) {
      const fallback = normalizeUser(userData || { token });
      setUser(fallback);
      return fallback;
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem('auth_token');
    setUser(null);
    setLoading(false);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
