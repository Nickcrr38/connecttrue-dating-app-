import React from 'react';

// SVG Icon components
const CompassIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={active ? "text-brand-cyan" : "text-slate-400"}><circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1-4.2-2.1 4.2-4.2 2.1 4.2 2.1 2.1 4.2 2.1-4.2 4.2-2.1z"/></svg>
);
const VideoIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={active ? "text-brand-cyan" : "text-slate-400"}><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>
);
const MessageCircleIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={active ? "text-brand-cyan" : "text-slate-400"}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
);
const UserIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={active ? "text-brand-cyan" : "text-slate-400"}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);
const HeartHandshakeIcon = ({ active }: { active: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={active ? "text-brand-cyan" : "text-slate-400"}>
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
        <path d="m12 18-2-2a4 4 0 0 0-5.66-5.66l-.42-.42a2 2 0 0 1 0-2.82l2.82-2.82a2 2 0 0 1 2.84 0l.42.42a4 4 0 0 0 5.66 5.66l2 2"/>
    </svg>
);
// ADD: Icon for new Rewards tab
const GiftIcon = ({ active }: { active: boolean }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={active ? "text-brand-cyan" : "text-slate-400"}><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
);


interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { name: 'Discover', icon: CompassIcon, tourId: 'discover-tab' },
    { name: 'Live', icon: VideoIcon, tourId: 'live-tab' },
    // ADD: New Rewards tab
    { name: 'Rewards', icon: GiftIcon, tourId: 'rewards-tab' },
    { name: 'Messages', icon: MessageCircleIcon, tourId: 'messages-tab' },
    { name: 'Friends', icon: HeartHandshakeIcon, tourId: 'friends-tab' },
    { name: 'Profile', icon: UserIcon, tourId: 'profile-tab' },
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-40 bg-dark-card/80 backdrop-blur-sm">
      <div className="flex justify-around items-center h-20 border-t border-slate-700">
        {navItems.map(item => (
          <button 
            key={item.name} 
            onClick={() => setActiveTab(item.name)}
            className="flex flex-col items-center justify-center gap-1 transition-transform duration-200 ease-out hover:scale-110 w-1/7" // Use flex-1 or fixed width
            aria-label={item.name}
            data-tour={item.tourId}
          >
            <item.icon active={activeTab === item.name} />
            <span className={`text-[10px] font-medium ${activeTab === item.name ? 'text-brand-cyan' : 'text-slate-400'}`}>
              {item.name}
            </span>
          </button>
        ))}
      </div>
    </footer>
  );
};