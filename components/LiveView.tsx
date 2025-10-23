import React from 'react';
import type { LiveStream, User } from '../types';
import { USERS } from '../constants';

// Icons
const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>;
const VideoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>;


interface StreamCardProps {
  stream: LiveStream;
  streamer: User;
  onClick: (stream: LiveStream) => void;
}

const StreamCard: React.FC<StreamCardProps> = ({ stream, streamer, onClick }) => {
  return (
    <button onClick={() => onClick(stream)} className="w-full text-left focus:outline-none focus:ring-4 ring-brand-pink/50 rounded-2xl overflow-hidden aspect-[3/4] animate-fade-in">
        <div className="relative bg-dark-card shadow-2xl w-full h-full flex flex-col">
            <img 
                src={stream.previewUrl} 
                alt={stream.title} 
                className="absolute top-0 left-0 w-full h-full object-cover" 
            />
            
            <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-md tracking-wider">
                LIVE
            </div>
            <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-black/50 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                <EyeIcon />
                <span>{stream.viewerCount}</span>
            </div>

            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

            <div className="relative mt-auto p-3 text-white z-10">
                <div className="flex items-center gap-2">
                    <img src={streamer.imageUrl} alt={streamer.name} className="w-9 h-9 rounded-full object-cover border-2 border-brand-cyan" />
                    <div>
                        <h2 className="font-bold">{streamer.name}</h2>
                        <p className="text-xs text-slate-300 truncate">{stream.title}</p>
                    </div>
                </div>
            </div>
        </div>
    </button>
  );
};


interface LiveViewProps {
    streams: LiveStream[];
    onStreamClick: (stream: LiveStream) => void;
}

export const LiveView: React.FC<LiveViewProps> = ({ streams, onStreamClick }) => {
    const userMap = new Map(USERS.map(user => [user.id, user]));

    return (
      <>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {streams.map(stream => {
            const streamer = userMap.get(stream.streamerId);
            if (!streamer) return null;
            return (
              <StreamCard key={stream.id} stream={stream} streamer={streamer} onClick={onStreamClick} />
            );
          })}
        </div>
        <button 
            onClick={() => alert('Starting your live stream!')}
            className="fixed bottom-24 right-6 bg-gradient-to-br from-brand-pink to-brand-orange text-white w-16 h-16 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-30"
            aria-label="Go Live"
        >
            <VideoIcon />
        </button>
      </>
    );
};
