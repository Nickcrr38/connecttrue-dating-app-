
import React from 'react';
import type { User } from '../types';

// Icons
const PencilIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>;
const SettingsIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2.24l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2.24l.15.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>;
const MapPinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>;
const LogOutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;

interface ProfileViewProps {
  user: User;
  onEdit: () => void;
  onSettings: () => void;
  onSignOut: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user, onEdit, onSettings, onSignOut }) => {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      {/* Profile Header */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <img
            src={user.imageUrl}
            alt={user.name}
            className="w-32 h-32 rounded-full object-cover border-4 border-brand-purple shadow-lg"
          />
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold">{user.name}, <span className="font-light">{user.age}</span></h1>
          <div className="flex items-center justify-center gap-2 text-slate-400 mt-1">
            <MapPinIcon />
            <span>{user.location}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-4">
        <button onClick={onEdit} className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold px-6 py-2 rounded-full transition">
          <PencilIcon />
          Edit Profile
        </button>
        <button onClick={onSettings} className="flex items-center justify-center w-10 h-10 bg-slate-700 hover:bg-slate-600 text-white font-semibold p-2 rounded-full transition" aria-label="Settings">
          <SettingsIcon />
        </button>
      </div>
      
      {/* Bio Section */}
      <div className="bg-dark-card rounded-lg p-4">
        <h2 className="text-lg font-bold text-brand-cyan mb-2">About Me</h2>
        <p className="text-slate-300 leading-relaxed">{user.bio}</p>
      </div>
      
      {/* Interests Section */}
      <div className="bg-dark-card rounded-lg p-4">
        <h2 className="text-lg font-bold text-brand-cyan mb-3">Interests</h2>
        <div className="flex flex-wrap gap-2">
            {user.interests.map(interest => (
              <span key={interest} className="bg-brand-purple/50 text-white text-sm font-semibold px-3 py-1.5 rounded-full">{interest}</span>
            ))}
        </div>
      </div>
      
      {/* Sign Out Button */}
      <div className="mt-4">
        <button
          onClick={onSignOut}
          className="w-full flex items-center justify-center gap-2 bg-slate-700/50 hover:bg-slate-600/50 text-red-400 font-semibold px-6 py-3 rounded-lg transition"
        >
          <LogOutIcon />
          Sign Out
        </button>
      </div>

    </div>
  );
};
