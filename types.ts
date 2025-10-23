
import React from 'react';

export interface User {
  id: number;
  name: string;
  age: number;
  imageUrl: string;
  bio: string;
  interests: string[];
  location: string;
  status?: 'online' | 'offline';
  languages?: string[];
  ethnicity?: string;
  religion?: string;
  gems?: number;
  lastLoginDate?: string;
  boostExpiry?: number;
  friendIds?: number[];
}

export interface Notification {
  id: number;
  // FIX: Added 'group' to the Notification type union to resolve a type error in NotificationsPanel.tsx.
  type: 'match' | 'message' | 'reward' | 'group';
  text: string;
  timestamp: string;
  isRead: boolean;
  actorImageUrl?: string;
}

export interface Message {
  id: number;
  senderId: number;
  text?: string;
  imageUrl?: string;
  videoUrl?: string;
  timestamp: string;
  type?: 'friend_request';
  status?: 'pending' | 'accepted' | 'declined';
}

export interface Conversation {
  id: number;
  participantIds: number[];
  messages: Message[];
}

export interface LiveStream {
  id: number;
  streamerId: number;
  title: string;
  previewUrl: string;
  viewerCount: number;
}

export interface RewardItem {
    id: string;
    name: string;
    description: string;
    cost: number;
    icon: React.FC;
}

export interface EarnTask {
    id: string;
    name: string;
    description: string;
    reward: number;
    type: 'daily' | 'onetime';
    isCompleted: (user: User) => boolean;
    icon: React.FC;
}

export interface StreamChatMessage {
    id: number;
    senderName: string;
    message: string;
    isCurrentUser: boolean;
}
