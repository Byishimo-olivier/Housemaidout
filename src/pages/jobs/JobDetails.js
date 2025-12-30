import React from 'react';
import { useParams } from 'react-router-dom';
import { useJob } from '../../hooks/useJobs';
import Card from '../../components/ui/Card';

export default function JobDetails() {
  const { id } = useParams();
  const { data: job, isLoading, error } = useJob(id);

  if (isLoading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-600">Failed to load job</div>;
  if (!job) return <div className="p-4">Job not found</div>;

  return (
    <section className="container mx-auto p-4">
      <Card>
        <h2 className="text-xl font-semibold">{job.title}</h2>
        <div className="text-sm text-gray-600 mt-2">{job.location} • {job.type}</div>
        <p className="mt-4 text-gray-700">{job.description}</p>
      </Card>
    </section>
  );
}
