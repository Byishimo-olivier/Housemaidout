import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/ui/Card';
import { useJobs } from '../../hooks/useJobs';

export default function JobsList() {
  const { data, isLoading, error } = useJobs();

  if (isLoading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-600">Failed to load jobs</div>;

  return (
    <section className="container mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Job listings</h2>
        <Link to="/jobs/create" className="text-blue-600">Post a job</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data?.map((job) => (
          <Card key={job.id} className="p-4">
            <h3 className="font-semibold">{job.title}</h3>
            <p className="text-sm text-gray-600">{job.location} • {job.type}</p>
            <p className="mt-2 text-sm">{job.description}</p>
            <Link to={`/jobs/${job.id}`} className="text-blue-600 mt-2 inline-block">View</Link>
          </Card>
        )) || <div>No jobs yet</div>}
      </div>
    </section>
  );
}
