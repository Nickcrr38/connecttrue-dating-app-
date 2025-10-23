import React from 'react';
import type { User } from '../types';

interface ProfileCardProps {
  profile: User;
  onClick: (user: User) => void;
  isBoosted?: boolean;
}

const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
);

const BoostIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
);

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile, onClick, isBoosted }) => {
  const buttonClasses = isBoosted 
    ? 'ring-4 ring-brand-cyan shadow-lg shadow-brand-cyan/40' 
    : 'focus:ring-4 ring-brand-cyan/50';

  return (
    <div className={isBoosted ? 'animate-pulse-slow' : ''}>
        <button onClick={() => onClick(profile)} className={`w-full text-left focus:outline-none ${buttonClasses} rounded-2xl overflow-hidden aspect-[3/4] transition-all duration-300`}>
            <div className="relative bg-dark-card shadow-2xl w-full h-full flex flex-col">
                <img 
                    src={profile.imageUrl} 
                    alt={profile.name} 
                    className="absolute top-0 left-0 w-full h-full object-cover" 
                />
                
                {isBoosted && (
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-brand-cyan text-slate-900 text-xs font-bold px-2 py-1 rounded-full tracking-wider z-10">
                        <BoostIcon />
                        <span>BOOSTED</span>
                    </div>
                )}
                
                {profile.status === 'online' && !isBoosted && (
                  <div className="absolute top-3 right-3 w-4 h-4 bg-green-500 rounded-full border-2 border-dark-card shadow-lg" aria-label="Online"></div>
                )}

                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                <div className="relative mt-auto p-4 text-white z-10">
                    <h2 className="text-xl font-bold">{profile.name}, <span className="font-light">{profile.age}</span></h2>
                    <div className="flex items-center gap-2 text-slate-300 mt-1 text-sm">
                        <LocationIcon />
                        <span>{profile.location}</span>
                    </div>
                </div>
            </div>
        </button>
    </div>
  );
};