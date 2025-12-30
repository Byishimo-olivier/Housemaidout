import React, { useState } from 'react';
import { useSendMessage } from '../../hooks/useMessages';
import { encryptForRecipient } from '../../services/crypto';

export default function MessageComposer({ conversationId, receiverId, onSent }) {
  const [text, setText] = useState('');
  const mutation = useSendMessage();
  const [sending, setSending] = useState(false);

  async function onSend() {
    if (!text.trim()) return;
    setSending(true);
    try {
      // get receiver public key
      const payload = await encryptForRecipient(receiverId, text.trim());
      await mutation.mutateAsync({ conversationId, receiverId, content: JSON.stringify(payload) });
      setText('');
      onSent && onSent();
    } catch (e) {
      console.error('Send failed', e);
      alert('Failed to send message');
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="sticky bottom-0 bg-white p-3 border-t flex items-center gap-3">
      <label className="p-2 text-gray-500 rounded hover:bg-gray-100 cursor-pointer" title="Attach">
        <input type="file" className="hidden" onChange={() => alert('Attachment not implemented yet')} />
        📎
      </label>
      <textarea value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onSend(); } }} placeholder="Write a message..." rows={1} className="flex-1 p-3 border rounded-lg resize-none focus:outline-none" />
      <button className={`px-4 py-2 rounded-lg ${text.trim() ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`} disabled={!text.trim() || sending} onClick={onSend}>Send</button>
    </div>
  );
}
