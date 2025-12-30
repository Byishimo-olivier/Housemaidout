import React from 'react';

export default function SearchBar({ value = '', onChange, onSearch }) {
  return (
    <div className="flex items-center gap-2">
      <input value={value} onChange={(e) => onChange && onChange(e.target.value)} className="flex-1 rounded border px-3 py-2" placeholder="Search jobs by title, location, salary or employer..." />
      <button onClick={() => onSearch && onSearch()} className="px-3 py-2 rounded bg-black text-white">Search</button>
    </div>
  );
}