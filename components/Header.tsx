import React from 'react';

const SlidersHorizontalIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/></svg>;

const BellIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
);

// ADD: Icon for Gem balance
const GemIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-pink"><path d="M6 3h12l4 6-10 13L2 9Z" /><path d="M12 22 6 9l-4-6h12" /></svg>
);


interface TopHeaderProps {
  title: string;
  onPreferencesClick: () => void;
  onNotificationsClick: () => void;
  unreadCount: number;
  gemBalance?: number; // ADD: Prop for gem balance
}

export const TopHeader: React.FC<TopHeaderProps> = ({ title, onPreferencesClick, onNotificationsClick, unreadCount, gemBalance }) => {
  const isDiscover = title === 'Discover';

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between p-4 bg-dark-card/80 backdrop-blur-sm text-white shadow-md h-16">
      <h1 className="text-xl font-bold">
        {title}
      </h1>
      <div className="flex items-center gap-2">
        {isDiscover && (
           <button onClick={onPreferencesClick} className="p-2" aria-label="Preferences">
            <SlidersHorizontalIcon />
          </button>
        )}
        {/* ADD: Display Gem Balance */}
        {gemBalance !== undefined && (
            <div className="flex items-center gap-1 bg-slate-700/50 px-3 py-1.5 rounded-full" data-tour="rewards">
                <GemIcon />
                <span className="font-bold text-sm">{gemBalance.toLocaleString()}</span>
            </div>
        )}
        <button onClick={onNotificationsClick} className="p-2 relative" aria-label="Notifications" data-tour="notifications">
          <BellIcon />
          {unreadCount > 0 && (
            <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-pink opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-pink"></span>
            </span>
          )}
        </button>
      </div>
    </header>
  );
};