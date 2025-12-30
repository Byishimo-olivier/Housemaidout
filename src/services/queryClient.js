import { QueryClient } from '@tanstack/react-query';

// Shared QueryClient instance used across the app and by STOMP handlers
export const queryClient = new QueryClient();
