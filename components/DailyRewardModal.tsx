import React from 'react';

const GemIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-pink"><path d="M6 3h12l4 6-10 13L2 9Z" /><path d="M12 22 6 9l-4-6h12" /></svg>
);

interface DailyRewardModalProps {
  amount: number;
  onClose: () => void;
}

export const DailyRewardModal: React.FC<DailyRewardModalProps> = ({ amount, onClose }) => {
  return (
    <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="relative bg-dark-card rounded-3xl shadow-2xl w-full max-w-sm text-center p-8 animate-scale-up border-2 border-brand-purple">
        <h2 className="text-2xl font-bold text-white mb-2">Daily Login Bonus!</h2>
        <p className="text-slate-400 mb-6">Thanks for coming back!</p>
        
        <div className="flex flex-col items-center justify-center my-4">
            <GemIcon />
            <p className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-pink to-brand-orange mt-4">
                +{amount}
            </p>
            <p className="text-slate-300 font-semibold mt-1">Gems Added</p>
        </div>

        <button 
          onClick={onClose}
          className="mt-6 w-full px-6 py-3 bg-brand-purple hover:bg-purple-600 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/50"
        >
          Awesome!
        </button>
      </div>
    </div>
  );
};
