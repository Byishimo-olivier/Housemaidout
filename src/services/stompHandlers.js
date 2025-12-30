// Central place to handle STOMP inbound messages and route them to the react-query cache
import { queryClient } from '../services/queryClient';

export function handleIncomingMessage(payload) {
  try {
    const convId = payload?.conversation?.id;
    if (convId) {
      const key = ['messages', convId];
      queryClient.setQueryData(key, (old = []) => {
        // avoid duplicates
        if (old.some(m => m.id === payload.id)) return old;
        return [...old, payload];
      });
    }
    // also invalidate conversation list to get last-message and ordering
    queryClient.invalidateQueries({ queryKey: ['conversations'] });
  } catch (e) {
    console.error('stomp handler failed', e);
  }
}
