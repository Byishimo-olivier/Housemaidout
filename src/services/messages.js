import api from './api';
import { ensureKeys, fetchUserPublicKey, encryptForRecipient, decryptPayloadIfPossible } from './crypto';

export async function fetchConversations() {
  const res = await api.get('/conversations/me');
  return res.data;
}

export async function fetchMessages(conversationId) {
  const res = await api.get(`/conversations/${conversationId}/messages`);
  const msgs = res.data || [];
  // attempt to decrypt contents if possible
  const withDecrypted = await Promise.all(msgs.map(async (m) => {
    try {
      const d = await decryptPayloadIfPossible(m.content);
      return { ...m, decryptedContent: d };
    } catch (e) {
      return m;
    }
  }));
  return withDecrypted;
}

export async function sendMessage(conversationId, { receiverId, content }) {
  await ensureKeys();
  // fetch recipient public key
  const pk = await fetchUserPublicKey(receiverId);
  if (!pk) throw new Error('Recipient has no public key set');
  const payload = await encryptForRecipient(pk, content);
  const res = await api.post(`/conversations/${conversationId}/messages`, { receiverId, content: JSON.stringify(payload) });
  return res.data;
}

export async function openConversation(otherUserId) {
  const res = await api.post('/conversations', { otherUserId });
  return res.data;
} 
