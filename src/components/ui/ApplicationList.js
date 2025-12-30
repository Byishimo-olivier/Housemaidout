import React from 'react';

export default function ApplicationList({ applications = [], onView, onMessage }) {
  if (!applications.length) return <div className="text-gray-500">No applications yet</div>;

  return (
    <div className="space-y-3">
      {applications.map((a) => (
        <div key={a.id} className="bg-white rounded p-3 shadow">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{a.title}</div>
              <div className="text-sm text-gray-500">{a.status} • {a.employer}</div>
            </div>
            <div className="text-sm text-gray-500">{a.date}</div>
          </div>

          <div className="mt-3 flex gap-2">
            <button onClick={() => onView?.(a)} className="px-3 py-1 rounded border text-sm">View Job</button>
            <button onClick={() => onMessage?.(a)} className="px-3 py-1 rounded border text-sm">Message</button>
          </div>
        </div>
      ))}
    </div>
  );
}