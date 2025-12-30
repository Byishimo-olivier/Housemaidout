import React, { useEffect, useState } from 'react';
import * as profileService from '../../services/profile';

export default function UserSearchList({ onSelect, className }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);
  const [debounce, setDebounce] = useState(null);

  useEffect(() => {
    // fetch initial set (first page)
    let mounted = true;
    setLoading(true);
    profileService.searchUsers('').then((u) => { if (mounted) setUsers(u); }).catch((e) => { if (mounted) setError('Failed to load users'); }).finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  function doSearch(q) {
    setLoading(true);
    setError(null);
    profileService.searchUsers(q).then((u) => setUsers(u)).catch(() => setError('Search failed')).finally(() => setLoading(false));
  }

  useEffect(() => {
    if (debounce) clearTimeout(debounce);
    setDebounce(setTimeout(() => doSearch(query), 250));
    return () => { if (debounce) clearTimeout(debounce); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return (
    <div className={`w-80 bg-white shadow rounded border p-2 ${className || ''}`}> 
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search users by name" className="w-full p-2 border rounded mb-2" />
      {loading && <div className="text-sm text-gray-500">Loading...</div>}
      {error && <div className="text-sm text-red-600">{error}</div>}
      <ul className="max-h-64 overflow-auto -mx-2">
        {users.map(u => (
          <li key={u.id} onClick={() => onSelect && onSelect(u)} className="flex items-center gap-3 px-2 py-2 hover:bg-gray-50 cursor-pointer">
            <img src={u.avatar || '/default-avatar.png'} alt={u.name || u.email} className="w-10 h-10 rounded-full object-cover" />
            <div>
              <div className="font-medium">{u.name || u.email}</div>
              <div className="text-xs text-gray-500">{u.email}</div>
            </div>
          </li>
        ))}
        {(!loading && users.length === 0) && <li className="text-sm text-gray-500 p-2">No users found</li>}
      </ul>
    </div>
  );
}