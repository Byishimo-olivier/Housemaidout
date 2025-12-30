import { useQuery } from '@tanstack/react-query';
import { fetchApplications } from '../services/applications';
import useAuth from '../hooks/useAuth';

export function useApplications() {
  const { user } = useAuth();
  const isMaid = user?.role === 'maid';

  return useQuery({
    queryKey: ['applications', isMaid ? 'me' : 'none'],
    queryFn: isMaid ? fetchApplications : async () => [],
    enabled: !!user,
  });
}