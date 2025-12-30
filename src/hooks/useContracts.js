import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchMyContracts, terminateContract } from '../services/contracts';

export function useContracts(options = {}) {
  return useQuery({ queryKey: ['contracts', 'me'], queryFn: fetchMyContracts, ...options });
}

export function useTerminateContract() {
  const qc = useQueryClient();
  // Debug: inspect QueryClient to diagnose defaultMutationOptions runtime error
  try {
    // keep logs minimal in production usage
    // eslint-disable-next-line no-console
    console.debug('useTerminateContract - queryClient type:', typeof qc, 'defaultMutationOptions:', typeof qc.defaultMutationOptions);
  } catch (e) {
    // ignore
  }

  return useMutation({
    mutationFn: (id) => terminateContract(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['contracts', 'me'] }),
  });
}
