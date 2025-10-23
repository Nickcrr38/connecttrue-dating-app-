
import React from 'react';
import type { User, Notification, Conversation, LiveStream, RewardItem, EarnTask } from './types';

// Icons for Rewards (Copied from constants.ts)
const GiftIcon: React.FC = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
  React.createElement('polyline', { points: "20 12 20 22 4 22 4 12" }),
  React.createElement('rect', { x: "2", y: "7", width: "20", height: "5" }),
  React.createElement('line', { x1: "12", y1: "22", x2: "12", y2: "7" }),
  React.createElement('path', { d: "M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" }),
  React.createElement('path', { d: "M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" })
);
const ZapIcon: React.FC = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
  React.createElement('polygon', { points: "13 2 3 14 12 14 11 22 21 10 12 10 13 2" })
);
const StarIcon: React.FC = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
  React.createElement('polygon', { points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" })
);
const MessageSquareIcon: React.FC = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
  React.createElement('path', { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" })
);
const UserCheckIcon: React.FC = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
  React.createElement('path', { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }),
  React.createElement('circle', { cx: "9", cy: "7", r: "4" }),
  React.createElement('polyline', { points: "16 11 18 13 22 9" })
);
const CalendarIcon: React.FC = () => React.createElement('svg', { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" },
  React.createElement('rect', { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
  React.createElement('line', { x1: "16", y1: "2", x2: "16", y2: "6" }),
  React.createElement('line', { x1: "8", y1: "2", x2: "8", y2: "6" }),
  React.createElement('line', { x1: "3", y1: "10", x2: "21", y2: "10" })
);


export const CURRENT_USER: User = {
  id: 0,
  name: 'Test User',
  age: 99,
  imageUrl: 'https://picsum.photos/seed/testUser/400',
  bio: 'This is a test account for development purposes. I love finding bugs and trying new features. My favorite language is TypeScript.',
  interests: ['Testing', 'Debugging', 'Developing'],
  location: 'The Matrix',
  languages: ['Binary', 'English'],
  ethnicity: 'N/A',
  religion: 'N/A',
  gems: 99999,
  lastLoginDate: '2024-01-01',
  friendIds: [],
};

export const USERS: User[] = [
  {
    id: 1,
    name: 'Test Bella',
    age: 26,
    imageUrl: 'https://picsum.photos/seed/user1/400/600',
    bio: 'Test bio for Bella.',
    interests: ['Art', 'Reading', 'Gardening', 'Coffee'],
    location: 'Portland, OR',
    status: 'online',
    languages: ['English', 'Italian'],
    ethnicity: 'Hispanic/Latino',
    religion: 'Catholic',
    friendIds: [],
  },
  {
    id: 2,
    name: 'Test Charlie',
    age: 30,
    imageUrl: 'https://picsum.photos/seed/user2/400/600',
    bio: 'Test bio for Charlie.',
    interests: ['Fitness', 'Dogs', 'Traveling', 'Rock Climbing'],
    location: 'Denver, CO',
    status: 'offline',
    languages: ['English', 'German'],
    ethnicity: 'Black',
    religion: 'Christian',
    friendIds: [],
  },
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    type: 'match',
    text: 'You have a new TEST match with Test Bella!',
    timestamp: '1m ago',
    isRead: false,
    actorImageUrl: 'https://picsum.photos/seed/user1/100'
  },
];

export const CONVERSATIONS: Conversation[] = [
    {
        id: 1,
        participantIds: [0, 1], // Test User and Test Bella
        messages: [
            { id: 1, senderId: 1, text: 'This is a test message.', timestamp: 'Yesterday' },
            { id: 2, senderId: 0, text: 'Acknowledged. Test reply.', timestamp: 'Yesterday' },
        ]
    },
];

export const STREAMS: LiveStream[] = [
    {
        id: 1,
        streamerId: 1, // Test Bella
        title: "Test Stream 1",
        previewUrl: 'https://picsum.photos/seed/stream1/400/600',
        viewerCount: 123,
    },
];

export const REWARD_ITEMS: RewardItem[] = [
    {
        id: 'boost_30',
        name: 'Profile Boost (30 Min, Test)',
        description: 'Get seen by more people for 30 minutes.',
        cost: 1,
        icon: ZapIcon,
    },
    {
        id: 'boost_60',
        name: 'Profile Boost (1 Hour, Test)',
        description: 'Get seen by more people for 60 minutes.',
        cost: 2,
        icon: ZapIcon,
    },
];

export const EARN_TASKS: EarnTask[] = [
    {
        id: 'daily_login',
        name: 'Daily Login (Test)',
        description: 'Check in every day to claim your gems.',
        reward: 500,
        type: 'daily',
        isCompleted: (user: User) => {
            const today = new Date().toISOString().split('T')[0];
            return user.lastLoginDate === today;
        },
        icon: CalendarIcon,
    },
    {
        id: 'complete_profile',
        name: 'Complete Your Profile (Test)',
        description: 'A full profile gets more attention.',
        reward: 1000,
        type: 'onetime',
        isCompleted: (user: User) => !!(user.bio && user.interests.length > 2),
        icon: UserCheckIcon,
    },
];
