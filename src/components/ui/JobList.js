import React from 'react';
import JobCard from './JobCard';

export default function JobList({ jobs = [], onApply, onView, onSave }) {
  if (!jobs.length) return <div className="text-gray-500">No jobs found</div>;

  return (
    <div className="space-y-4">
      {jobs.map((j) => (
        <JobCard key={j.id} job={j} onApply={onApply} onView={onView} onSave={onSave} />
      ))}
    </div>
  );
}