
import React, { useState, useRef, useEffect } from 'react';
import type { User } from '../types';

const MessageSquareIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const MoreVerticalIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>;
const UserMinusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" y1="11" x2="16" y2="11"/></svg>;
const BanIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg>;
const FlagIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>;

interface FriendsViewProps {
  users: User[];
  onMessageFriend: (user: User) => void;
  onRemoveFriend: (user: User) => void;
  onBlockUser: (user: User) => void;
  onReportUser: (user: User) => void;
}

export const FriendsView: React.FC<FriendsViewProps> = ({ users, onMessageFriend, onRemoveFriend, onBlockUser, onReportUser }) => {
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  
  const handleMenuAction = (action: () => void) => {
    action();
    setOpenMenuId(null);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold mb-4 text-brand-orange">My Connections</h2>
        <div className="flex flex-col gap-3">
          {users.length > 0 ? (
            users.map(user => (
              <div key={user.id} className="flex items-center justify-between p-3 bg-dark-card rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={user.imageUrl} alt={user.name} className="w-14 h-14 rounded-full object-cover" />
                    {user.status === 'online' && <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-dark-card"></span>}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{user.name}</h3>
                    <p className="text-slate-400 text-sm">{user.status === 'online' ? 'Online' : 'Offline'}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                    <button onClick={() => onMessageFriend(user)} className="flex items-center justify-center gap-2 px-4 py-2 bg-brand-purple text-white font-semibold rounded-full text-sm hover:bg-purple-600 transition">
                      <MessageSquareIcon />
                      <span>Message</span>
                    </button>
                    <div className="relative" ref={openMenuId === user.id ? menuRef : null}>
                        <button 
                            onClick={() => setOpenMenuId(prev => prev === user.id ? null : user.id)}
                            className="p-2 rounded-full text-slate-400 hover:bg-slate-700 hover:text-white transition"
                            aria-label={`More options for ${user.name}`}
                        >
                            <MoreVerticalIcon />
                        </button>
                        {openMenuId === user.id && (
                             <div className="absolute right-0 top-10 w-56 bg-slate-800 rounded-lg shadow-lg border border-slate-700 z-10 animate-scale-up origin-top-right">
                                <button onClick={() => handleMenuAction(() => onRemoveFriend(user))} className="w-full flex items-center gap-3 px-4 py-3 text-left text-brand-orange hover:bg-slate-700 rounded-t-lg">
                                    <UserMinusIcon />
                                    <span>Remove Friend</span>
                                </button>
                                <button onClick={() => handleMenuAction(() => onBlockUser(user))} className="w-full flex items-center gap-3 px-4 py-3 text-left text-red-500 hover:bg-slate-700">
                                    <BanIcon />
                                    <span>Block User</span>
                                </button>
                                 <button onClick={() => handleMenuAction(() => onReportUser(user))} className="w-full flex items-center gap-3 px-4 py-3 text-left text-red-500 hover:bg-slate-700 rounded-b-lg border-t border-slate-700">
                                    <FlagIcon />
                                    <span>Report & Block</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>
              </div>
            ))
          ) : (
             <div className="text-center py-8 text-slate-500">
                <p>No connections yet. Start discovering!</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};
