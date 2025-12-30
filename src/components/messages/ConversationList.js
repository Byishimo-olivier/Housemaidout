import React from 'react';
import ConversationItem from './ConversationItem';

export default function ConversationList({ conversations = [], onSelect, selectedId }) {
  const [filter, setFilter] = React.useState('');
  const filtered = (conversations || []).filter(c => {
    const title = (c.title || c.participants?.join(' ') || '').toLowerCase();
    return title.includes(filter.toLowerCase());
  });

  return (
    <aside className="w-80 bg-white border-r p-4">
      <div className="mb-4">
        <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Search conversations" className="w-full p-2 border rounded text-sm" />
      </div>

      <ul className="space-y-2">
        {filtered.length === 0 && (
          <li className="p-3 text-sm text-gray-500">No conversations yet</li>
        )}
        {filtered.map((c) => (
          <li key={c.id} onClick={() => onSelect(c)}>
            <ConversationItem conversation={c} selected={selectedId === c.id} />
          </li>
        ))}
      </ul>
    </aside>
  );
}
