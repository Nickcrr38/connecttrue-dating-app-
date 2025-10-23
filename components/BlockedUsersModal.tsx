import React from 'react';
import type { User } from '../types';

const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>;

interface BlockedUsersModalProps {
  blockedUserIds: number[];
  allUsers: User[];
  onUnblock: (userId: number) => void;
  onBack: () => void;
}

export const BlockedUsersModal: React.FC<BlockedUsersModalProps> = ({ blockedUserIds, allUsers, onUnblock, onBack }) => {
  const blockedUsers = allUsers.filter(user => blockedUserIds.includes(user.id));

  return (
    <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-md p-6 animate-scale-up border border-slate-700 flex flex-col max-h-[90vh]">
        <div className="flex items-center mb-6 flex-shrink-0">
            <button onClick={onBack} className="p-1 mr-2 -ml-2 text-slate-400 hover:text-white">
                <ArrowLeftIcon />
            </button>
            <h2 className="text-2xl font-bold text-white">Blocked Users</h2>
        </div>
        
        <div className="flex-grow overflow-y-auto space-y-3 pr-2">
            {blockedUsers.length > 0 ? (
                blockedUsers.map(user => (
                    <div key={user.id} className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                        <div className="flex items-center gap-3">
                            <img src={user.imageUrl} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                            <span className="font-semibold">{user.name}</span>
                        </div>
                        <button
                            onClick={() => onUnblock(user.id)}
                            className="px-4 py-1.5 bg-brand-cyan text-slate-900 font-semibold rounded-full text-sm hover:bg-cyan-300 transition"
                        >
                            Unblock
                        </button>
                    </div>
                ))
            ) : (
                <div className="flex items-center justify-center h-full text-slate-500">
                    <p>Your blocked list is empty.</p>
                </div>
            )}
        </div>

        <div className="mt-8 flex-shrink-0">
          <button
            type="button"
            onClick={onBack}
            className="w-full px-5 py-2.5 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-500 transition"
          >
            Back to Settings
          </button>
        </div>
      </div>
    </div>
  );
};