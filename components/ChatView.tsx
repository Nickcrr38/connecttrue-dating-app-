
import React, { useState, useEffect, useRef } from 'react';
import type { Conversation, Message, User } from '../types';

// Icons
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>;
const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const UserPlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>;
const UserCheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>;


interface ChatViewProps {
  conversation: Conversation;
  currentUser: User;
  otherUser: User;
  onBack: () => void;
  onSendMessage: (text: string) => void;
  isFriend: boolean;
  isRequestPending: boolean;
  onSendFriendRequest: () => void;
  onRespondToFriendRequest: (messageId: number, accepted: boolean) => void;
}

const MessageBubble: React.FC<{ message: Message; isCurrentUser: boolean }> = ({ message, isCurrentUser }) => {
    const bubbleClasses = isCurrentUser 
        ? "bg-brand-purple self-end"
        : "bg-slate-700 self-start";

    return (
        <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'} max-w-xs md:max-w-md`}>
            <div className={`px-4 py-2 rounded-2xl ${bubbleClasses}`}>
                <p className="text-white">{message.text}</p>
            </div>
            <p className="text-xs text-slate-500 mt-1 px-1">{message.timestamp}</p>
        </div>
    );
};

const FriendRequestBubble: React.FC<{
    message: Message;
    currentUser: User;
    otherUser: User;
    onRespond: (messageId: number, accepted: boolean) => void;
}> = ({ message, currentUser, otherUser, onRespond }) => {
    const isRecipient = message.senderId !== currentUser.id;
    const sender = message.senderId === currentUser.id ? currentUser : otherUser;

    let content = null;
    
    if (message.status === 'pending') {
        content = (
            <div>
                <p className="text-center text-slate-300 font-semibold">{sender.id === currentUser.id ? 'You sent' : sender.name + ' sent'} a friend request.</p>
                {isRecipient && (
                    <div className="flex gap-3 mt-3">
                        <button onClick={() => onRespond(message.id, true)} className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-2 rounded-lg transition">Accept</button>
                        <button onClick={() => onRespond(message.id, false)} className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold py-2 rounded-lg transition">Decline</button>
                    </div>
                )}
            </div>
        );
    } else if (message.status === 'accepted') {
        content = <p className="text-center text-green-400 font-semibold">You are now friends! ✓</p>;
    } else { // declined
        content = <p className="text-center text-red-400 font-semibold">Friend request declined.</p>;
    }

    return (
        <div className="self-center my-2 w-full max-w-sm">
            <div className="bg-slate-700/50 rounded-lg p-3">
                {content}
            </div>
            <p className="text-xs text-slate-500 mt-1 text-center">{message.timestamp}</p>
        </div>
    );
}

export const ChatView: React.FC<ChatViewProps> = ({ conversation, currentUser, otherUser, onBack, onSendMessage, isFriend, isRequestPending, onSendFriendRequest, onRespondToFriendRequest }) => {
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [conversation.messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim()) {
            onSendMessage(newMessage.trim());
            setNewMessage('');
        }
    };

    return (
        <div className="fixed inset-0 bg-dark-bg z-50 flex flex-col font-sans">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-40 flex items-center p-4 bg-dark-card/80 backdrop-blur-sm text-white shadow-md h-16">
                <button onClick={onBack} className="p-2 -ml-2 mr-2">
                    <ArrowLeftIcon />
                </button>
                <img src={otherUser.imageUrl} alt={otherUser.name} className="w-10 h-10 rounded-full object-cover mr-3" />
                <h2 className="font-bold text-lg">{otherUser.name}</h2>
                <div className="ml-auto">
                    {isFriend ? (
                        <div className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-green-500/20 text-green-400 font-semibold rounded-full">
                            <UserCheckIcon />
                            <span>Friends</span>
                        </div>
                    ) : isRequestPending ? (
                        <button className="px-3 py-1.5 text-sm bg-slate-600 text-slate-400 font-semibold rounded-full cursor-not-allowed" disabled>
                            Request Pending
                        </button>
                    ) : (
                        <button onClick={onSendFriendRequest} className="flex items-center gap-2 px-3 py-1.5 text-sm bg-brand-cyan hover:bg-cyan-300 text-slate-900 font-bold rounded-full transition">
                            <UserPlusIcon />
                            <span>Add Friend</span>
                        </button>
                    )}
                </div>
            </header>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto pt-20 pb-24 px-4">
                <div className="flex flex-col gap-4">
                    {conversation.messages.map(msg => (
                        msg.type === 'friend_request'
                        ? <FriendRequestBubble key={msg.id} message={msg} currentUser={currentUser} otherUser={otherUser} onRespond={onRespondToFriendRequest} />
                        : <MessageBubble key={msg.id} message={msg} isCurrentUser={msg.senderId === currentUser.id} />
                    ))}
                    <div ref={messagesEndRef} />
                </div>
            </div>
            
            {/* Input Area */}
            <footer className="fixed bottom-0 left-0 right-0 p-4 bg-dark-card/80 backdrop-blur-sm">
                <form onSubmit={handleSendMessage} className="flex items-center gap-3">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-grow bg-slate-800 border border-slate-600 rounded-full px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    />
                    <button type="submit" className="bg-brand-purple p-3 rounded-full text-white hover:bg-purple-600 transition disabled:opacity-50" disabled={!newMessage.trim()}>
                        <SendIcon />
                    </button>
                </form>
            </footer>
        </div>
    );
};
