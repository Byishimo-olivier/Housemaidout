import React from 'react';
import PresenceDot from './PresenceDot';

export default function ConversationItem({ conversation, selected }) {
  const title = conversation.title || conversation.participants?.join(', ') || `Conversation ${conversation.id}`;
  const last = conversation.lastMessagePreview || conversation.lastMessage || '[Encrypted message]';
  return (
    <div className={`p-3 rounded-lg hover:bg-gray-50 flex items-start gap-3 cursor-pointer ${selected ? 'bg-blue-50 border-l-4 border-blue-500' : ''}`}>
      <div className="flex-shrink-0 relative">
        <img src={conversation.avatar || '/default-avatar.png'} alt={title} className="w-12 h-12 rounded-full object-cover shadow-sm" />
        <span className="absolute -bottom-0.5 -right-0.5"><PresenceDot online={conversation.online} /></span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <div className="font-semibold text-sm truncate">{title}</div>
          <div className="text-xs text-gray-400 ml-2">{conversation.lastMessageAt ? new Date(conversation.lastMessageAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) : ''}</div>
        </div>
        <div className="flex items-center justify-between mt-1">
          <div className="text-sm text-gray-500 truncate">{last}</div>
          {conversation.unreadCount > 0 && <div className="ml-2 bg-blue-600 text-white rounded-full px-2 py-0.5 text-xs">{conversation.unreadCount}</div>}
        </div>
      </div>
    </div>
  );
}
