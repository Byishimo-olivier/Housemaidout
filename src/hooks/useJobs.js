import { useQuery } from '@tanstack/react-query';
import { fetchJobs, fetchJob } from '../services/jobs';

export function useJobs() {
  return useQuery({ queryKey: ['jobs'], queryFn: fetchJobs });
}

export function useJob(id) {
  return useQuery({ queryKey: ['job', id], queryFn: () => fetchJob(id), enabled: !!id });
} 
