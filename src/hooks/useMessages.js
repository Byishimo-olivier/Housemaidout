import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchConversations, fetchMessages, sendMessage } from '../services/messages';

export function useConversations(enabled = true) {
  return useQuery({ queryKey: ['conversations'], queryFn: fetchConversations, enabled });
}

export function useMessages(conversationId, enabled = true) {
  return useQuery({ queryKey: ['messages', conversationId], queryFn: () => fetchMessages(conversationId), enabled: !!conversationId && enabled });
}

export function useSendMessage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ conversationId, receiverId, content }) => sendMessage(conversationId, { receiverId, content }),
    onSuccess: (data, variables) => {
      // optimistic update: push message into cache so UI updates immediately
      qc.invalidateQueries({ queryKey: ['conversations'] });
      qc.setQueriesData(['messages', variables.conversationId], (old = []) => {
        const pushed = [...old, data];
        return pushed;
      });
    },
  });
} 
