import React, { useState } from 'react';
import type { User } from '../types';
// FIX: Use `generateIcebreaker` for a more appropriate and personalized suggestion.
import { generateIcebreaker } from '../services/geminiService';

const SparkleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const CopyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
    <path d="M7 9a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2H9a2 2 0 01-2-2V9z" />
    <path d="M5 3a2 2 0 00-2 2v6a2 2 0 002 2V5h6a2 2 0 00-2-2H5z" />
  </svg>
);


const LoadingSpinner = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);

interface MatchModalProps {
  currentUser: User;
  user: User;
  onClose: () => void;
}

export const MatchModal: React.FC<MatchModalProps> = ({ currentUser, user, onClose }) => {
  const [icebreaker, setIcebreaker] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleGetIcebreaker = async () => {
    setIsLoading(true);
    setIcebreaker('');
    setIsCopied(false);
    // FIX: Call the new `generateIcebreaker` service with proper context for a better suggestion.
    const line = await generateIcebreaker(currentUser, user);
    setIcebreaker(line);
    setIsLoading(false);
  };

  const handleCopy = () => {
    if (!icebreaker || isCopied) return;
    navigator.clipboard.writeText(icebreaker);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="relative bg-dark-card rounded-3xl shadow-2xl w-full max-w-md text-center p-6 md:p-8 animate-scale-up border-2 border-brand-pink">
        <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-pink to-brand-orange">
          It's a Connection!
        </h2>
        <p className="text-slate-300 mt-2 text-lg">You and {user.name} are a match.</p>
        
        <div className="flex items-center justify-center space-x-[-2rem] my-6">
            <img src="https://picsum.photos/seed/currentUser/200" alt="You" className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-brand-purple shadow-lg" />
            <img src={user.imageUrl} alt={user.name} className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-brand-pink shadow-lg" />
        </div>

        <div className="min-h-[90px] flex flex-col items-center justify-center space-y-4">
          {!icebreaker && !isLoading && (
            <button
              onClick={handleGetIcebreaker}
              className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-brand-purple to-brand-pink text-white font-bold rounded-full shadow-lg hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/50"
            >
              <SparkleIcon /> Get an Icebreaker
            </button>
          )}

          {isLoading && (
            <div className="flex flex-col items-center justify-center text-slate-300 animate-fade-in">
                <LoadingSpinner />
                <p className="mt-2 text-sm italic">Gemini is crafting the perfect line...</p>
            </div>
          )}

          {icebreaker && (
             <div className="w-full flex items-center gap-2 p-3 bg-slate-800 rounded-lg animate-fade-in">
                <p className="flex-grow text-left text-slate-200 italic">"{icebreaker}"</p>
                <button
                    onClick={handleCopy}
                    disabled={isCopied}
                    className="flex-shrink-0 flex items-center justify-center gap-1.5 w-[90px] px-3 py-2 text-sm bg-brand-purple text-white font-semibold rounded-md hover:bg-purple-600 transition-all duration-200 disabled:bg-green-500 disabled:cursor-not-allowed"
                    aria-label="Copy icebreaker"
                >
                    {isCopied ? 'Copied!' : (
                      <>
                        <CopyIcon /> 
                        <span>Copy</span>
                      </>
                    )}
                </button>
             </div>
          )}
        </div>
        
        <button 
          onClick={onClose}
          className="mt-4 w-full px-6 py-3 bg-slate-600 hover:bg-slate-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-slate-500/50"
        >
          Keep Exploring
        </button>
      </div>
    </div>
  );
};
