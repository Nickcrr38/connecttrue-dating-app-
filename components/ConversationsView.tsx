
import React from 'react';
import type { Conversation, User } from '../types';

const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500 group-hover:text-red-500 transition-colors"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>;

interface ConversationsViewProps {
  conversations: Conversation[];
  allUsers: User[];
  currentUser: User;
  onConversationClick: (conversation: Conversation) => void;
  onDeleteConversation: (conversationId: number) => void;
}

export const ConversationsView: React.FC<ConversationsViewProps> = ({ conversations, allUsers, currentUser, onConversationClick, onDeleteConversation }) => {
  // FIX: Explicitly typed userMap to resolve type inference errors on `otherUser`.
  const userMap: Map<number, User> = new Map(allUsers.map(user => [user.id, user]));

  const handleDelete = (e: React.MouseEvent, conversationId: number) => {
    e.stopPropagation();
    onDeleteConversation(conversationId);
  }

  return (
    <div className="flex flex-col gap-2 animate-fade-in">
      {conversations.map(convo => {
        const otherParticipantId = convo.participantIds.find(id => id !== currentUser.id);
        const otherUser = otherParticipantId !== undefined ? userMap.get(otherParticipantId) : undefined;
        const lastMessage = convo.messages[convo.messages.length - 1];

        if (!otherUser) return null;

        return (
          <div
            key={convo.id}
            onClick={() => onConversationClick(convo)}
            className="w-full flex items-center p-3 bg-dark-card hover:bg-slate-800 rounded-lg transition cursor-pointer group"
          >
              <img src={otherUser.imageUrl} alt={otherUser.name} className="w-14 h-14 rounded-full object-cover mr-4 flex-shrink-0" />
              <div className="flex-grow overflow-hidden">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-lg">{otherUser.name}</h3>
                  <p className="text-xs text-slate-500 flex-shrink-0 ml-2">{lastMessage?.timestamp}</p>
                </div>
                <p className="text-slate-400 text-sm truncate">{lastMessage?.text}</p>
              </div>
            <button 
              onClick={(e) => handleDelete(e, convo.id)}
              className="ml-4 p-2 rounded-full hover:bg-red-500/10 flex-shrink-0"
              aria-label={`Delete conversation with ${otherUser.name}`}
            >
              <TrashIcon />
            </button>
          </div>
        );
      })}
    </div>
  );
};
