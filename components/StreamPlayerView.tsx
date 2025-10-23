import React, { useState, useEffect, useRef } from 'react';
import type { LiveStream, User, StreamChatMessage } from '../types';

// Icons
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
const HeartIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="currentColor" className="text-red-500"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>;
const GiftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-yellow-400"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>;


const MOCK_CHAT_MESSAGES = [
    { name: "Chris", message: "This is so cool! 🔥" },
    { name: "Jessica", message: "Loving the vibe!" },
    { name: "Mike", message: "Where did you get that shirt?" },
    { name: "Samantha", message: "Hey everyone!" },
    { name: "David", message: "Can you play 'Wonderwall'?" },
    { name: "Emily", message: "You're so talented!" },
];

const Heart: React.FC<{ id: number; onAnimationEnd: (id: number) => void }> = ({ id, onAnimationEnd }) => {
    const style = {
        right: `${Math.random() * 20 + 10}%`,
        animationDuration: `${Math.random() * 2 + 3}s`,
    };
    return (
        <div
            className="absolute bottom-20 text-3xl animate-[floatUp_5s_ease-out_forwards]"
            style={style}
            onAnimationEnd={() => onAnimationEnd(id)}
        >
            ❤️
        </div>
    );
};

interface StreamPlayerViewProps {
  stream: LiveStream;
  streamer: User;
  onClose: () => void;
}

export const StreamPlayerView: React.FC<StreamPlayerViewProps> = ({ stream, streamer, onClose }) => {
    const [messages, setMessages] = useState<StreamChatMessage[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const chatEndRef = useRef<HTMLDivElement>(null);
    const [hearts, setHearts] = useState<{ id: number }[]>([]);
    const [viewerCount, setViewerCount] = useState(stream.viewerCount);

    useEffect(() => {
        const interval = setInterval(() => {
            const randomMsg = MOCK_CHAT_MESSAGES[Math.floor(Math.random() * MOCK_CHAT_MESSAGES.length)];
            const chatMessage: StreamChatMessage = {
                id: Date.now() + Math.random(),
                senderName: randomMsg.name,
                message: randomMsg.message,
                isCurrentUser: false,
            };
            setMessages(prev => [...prev.slice(-50), chatMessage]);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    
    const addHeart = () => {
        const newHeart = { id: Date.now() };
        setHearts(prev => [...prev, newHeart]);
        setViewerCount(prev => prev + 1);
    };

    const removeHeart = (id: number) => {
        setHearts(prev => prev.filter(heart => heart.id !== id));
    };

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '') return;

        const message: StreamChatMessage = {
            id: Date.now(),
            senderName: 'You',
            message: newMessage,
            isCurrentUser: true,
        };
        setMessages(prev => [...prev, message]);
        setNewMessage('');
    };

    return (
        <div className="fixed inset-0 bg-dark-bg z-50 animate-fade-in text-white">
            <style>
                {`
                @keyframes floatUp {
                    0% { transform: translateY(0); opacity: 1; }
                    100% { transform: translateY(-500px); opacity: 0; }
                }
                `}
            </style>
            <img src={stream.previewUrl} alt={stream.title} className="absolute top-0 left-0 w-full h-full object-cover" />
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
            
            <div className="relative z-10 flex flex-col h-full">
                {/* Header */}
                <header className="p-4 flex justify-between items-start">
                    <div className="flex items-center gap-3 bg-black/40 p-2 rounded-full">
                        <img src={streamer.imageUrl} alt={streamer.name} className="w-10 h-10 rounded-full object-cover"/>
                        <div>
                            <p className="font-bold">{streamer.name}</p>
                            <p className="text-xs text-slate-300">{viewerCount.toLocaleString()} viewers</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 bg-black/40 rounded-full">
                        <XIcon />
                    </button>
                </header>

                <div className="flex-grow"></div>

                {/* Chat and Controls */}
                <footer className="p-4 flex gap-4 items-end">
                    <div className="flex-grow h-64 overflow-y-auto pr-2" style={{maskImage: 'linear-gradient(to top, black 70%, transparent 100%)'}}>
                       <div className="flex flex-col gap-2">
                            {messages.map(msg => (
                                <div key={msg.id} className="text-sm bg-black/30 p-2 rounded-lg max-w-xs animate-fade-in">
                                    <span className={`font-bold ${msg.isCurrentUser ? 'text-brand-cyan' : 'text-brand-pink'}`}>{msg.senderName}: </span>
                                    <span className="text-slate-200">{msg.message}</span>
                                </div>
                            ))}
                            <div ref={chatEndRef}></div>
                       </div>
                    </div>

                    <div className="flex flex-col items-center gap-4">
                        <form onSubmit={handleSendMessage} className="flex items-center gap-2 w-full">
                            <input
                                type="text"
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                placeholder="Send a message"
                                className="flex-grow bg-black/40 border border-slate-600 rounded-full px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-purple"
                            />
                            <button type="submit" className="bg-brand-purple p-2.5 rounded-full text-white hover:bg-purple-600 transition disabled:opacity-50" disabled={!newMessage.trim()}>
                                <SendIcon />
                            </button>
                        </form>
                        <div className="flex items-center gap-4">
                           <button onClick={addHeart} className="p-3 bg-black/40 rounded-full hover:bg-black/60 transition-transform hover:scale-110">
                               <HeartIcon />
                           </button>
                           <button onClick={() => alert('Sending a virtual gift!')} className="p-3 bg-black/40 rounded-full hover:bg-black/60 transition-transform hover:scale-110">
                               <GiftIcon />
                           </button>
                        </div>
                    </div>
                </footer>
            </div>
             {/* Heart Animations */}
            <div className="absolute bottom-0 right-0 h-full w-1/4 pointer-events-none">
                {hearts.map(heart => (
                    <Heart key={heart.id} id={heart.id} onAnimationEnd={removeHeart} />
                ))}
            </div>
        </div>
    );
};