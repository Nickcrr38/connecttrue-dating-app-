
import React from 'react';
import type { User } from '../types';
import { ProfileCard } from './ProfileCard';

interface DiscoverViewProps {
  users: User[];
  currentUser: User;
  onProfileClick: (user: User) => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({ users, currentUser, onProfileClick }) => {
  const isBoostActive = currentUser.boostExpiry && currentUser.boostExpiry > Date.now();

  const displayedUsers = [...users];
  if (isBoostActive) {
    // Add the current user to the top of the list when boosted
    displayedUsers.unshift(currentUser);
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {displayedUsers.map(user => (
        <ProfileCard 
          key={user.id} 
          profile={user} 
          onClick={onProfileClick} 
          isBoosted={user.id === currentUser.id && isBoostActive}
        />
      ))}
    </div>
  );
};
