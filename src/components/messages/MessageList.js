import React, { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

export default function MessageList({ messages = [], myUserId }) {
  const ref = useRef();

  useEffect(() => {
    // auto-scroll to bottom
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [messages]);

  return (
    <div ref={ref} className="overflow-auto p-4 h-[60vh]">
      {messages.map((m) => (
        <div key={m.id} className={`mb-4 ${m.sender?.id === myUserId ? 'flex justify-end' : 'flex justify-start'}`}>
          <MessageBubble message={m} isMine={m.sender?.id === myUserId} />
        </div>
      ))}
    </div>
  );
}
