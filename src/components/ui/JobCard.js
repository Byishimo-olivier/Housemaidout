import React from 'react';

export default function JobCard({ job, onApply, onView, onSave }) {
  return (
    <div className="bg-white rounded p-4 shadow flex flex-col md:flex-row md:items-center gap-4">
      <div className="flex-1">
        <div className="font-semibold">{job.title}</div>
        <div className="text-sm text-gray-500">{job.location} • {job.postedAgo} • {job.type}</div>
        <div className="mt-2 text-sm font-semibold">{job.salary}</div>
      </div>

      <div className="flex gap-2">
        <button onClick={() => onSave && onSave(job)} className="px-3 py-1 rounded border text-sm">Save</button>
        <button onClick={() => onView && onView(job)} className="px-3 py-1 rounded border text-sm">View Details</button>
        <button onClick={() => onApply && onApply(job)} className="px-3 py-1 rounded bg-black text-white text-sm">Apply Now</button>
      </div>
    </div>
  );
}