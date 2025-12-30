import React, { useEffect, useState } from 'react';

export default function MessageBubble({ message, isMine }) {
  const [decrypted, setDecrypted] = useState(null);

  useEffect(() => {
    // attempt to decrypt if possible (crypto helper exposes decryptIfPossible)
    let cancelled = false;
    (async () => {
      try {
        const crypto = await import('../../services/crypto');
        const res = await crypto.decryptPayloadIfPossible(message.content);
        if (!cancelled && res) {
          setDecrypted(res);
        }
      } catch (e) {
        // ignore
      }
    })();
    return () => { cancelled = true; };
  }, [message]);

  return (
    <div className={`max-w-[70%] ${isMine ? 'text-right' : 'text-left'}`}>
      <div className={`flex items-end gap-2 ${isMine ? 'justify-end' : 'justify-start'}`}>
        {!isMine && <img src={message.sender?.avatar || '/default-avatar.png'} alt={message.sender?.name} className="w-8 h-8 rounded-full object-cover" />}
        <div className={`${isMine ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'} px-4 py-2 rounded-2xl whitespace-pre-wrap break-words`}>
          {decrypted ? decrypted.text : <em>Encrypted message</em>}
        </div>
      </div>
      <div className="text-xs text-gray-400 mt-1">{new Date(message.createdAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</div>
    </div>
  );
}
