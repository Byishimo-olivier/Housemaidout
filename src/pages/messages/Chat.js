import React, { useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import { useMessages, useSendMessage, useConversations } from '../../hooks/useMessages';
import { AuthContext } from '../../context/AuthContext';

export default function Chat() {
  const { id } = useParams();
  const backendReady = process.env.REACT_APP_MESSAGES_BACKEND_READY === 'true';
  const { data: messages, isLoading, error } = useMessages(id, backendReady);
  const { data: conversations } = useConversations(backendReady);
  const { user } = useContext(AuthContext);
  const send = useSendMessage();
  const [text, setText] = useState('');

  async function handleSend(e) {
    e.preventDefault();
    if (!text.trim()) return;

    // determine receiver id from conversation participants (other than current user)
    const conv = conversations?.find((c) => String(c.id) === String(id));
    let receiverId = null;
    if (conv) {
      const user1Id = conv.user1?.id || conv.user1;
      const user2Id = conv.user2?.id || conv.user2;
      const meId = user?.id;
      receiverId = String(user1Id) === String(meId) ? user2Id : user1Id;
    }

    // fallback: try infer from messages
    if (!receiverId) {
      const other = messages?.find((m) => m.sender?.id && String(m.sender.id) !== String(user?.id));
      if (other) receiverId = other.sender?.id || other.sender;
    }

    if (!receiverId) {
      console.warn('Unable to determine receiver for conversation', id);
      return;
    }

    send.mutate({ conversationId: id, receiverId, content: text }, {
      onError: (err) => {
        alert(err?.response?.data?.message || err?.message || 'Failed to send message');
      }
    });
    setText('');
  }

  if (isLoading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-600">Failed to load messages</div>;

  return (
    <section className="container mx-auto p-4">
      <h2 className="text-xl font-semibold">Conversation #{id}</h2>
      {!backendReady ? (
        <div className="mt-4 p-6 bg-yellow-50 border border-yellow-200 rounded">
          <div className="font-medium">Messaging temporarily disabled</div>
          <div className="text-sm text-gray-600 mt-1">Messages will appear here when the backend is enabled. Set <code>REACT_APP_MESSAGES_BACKEND_READY=true</code> and restart the dev server to test messaging locally.</div>
        </div>
      ) : (
        <div className="mt-4 bg-white rounded shadow p-4 space-y-3">
        {messages?.length ? (
          messages.map((m) => {
            const senderName = m.sender?.fullName || m.sender?.email || m.senderName || (m.sender && m.sender.id) || 'Unknown';
            const textToShow = m.decryptedContent ?? m.content ?? '[Encrypted]';
            return (
              <div key={m.id} className="p-2 bg-gray-50 rounded">
                <div className="text-sm font-medium">{senderName}</div>
                <div className="text-sm text-gray-700">{textToShow}</div>
                <div className="text-xs text-gray-400">{new Date(m.createdAt).toLocaleString()}</div>
              </div>
            );
          })
        ) : (
          <div className="text-muted">No messages yet</div>
        )}
        </div>
      )}

      <form onSubmit={handleSend} className="mt-4 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 p-2 border rounded"
          placeholder={backendReady ? 'Type a message' : 'Messaging disabled until backend integration'}
          disabled={!backendReady}
        />
        <button type="submit" className="bg-primary text-white px-4 py-2 rounded" disabled={!backendReady}>Send</button>
      </form>
    </section>
  );
}
