
import React from 'react';
import type { User, Notification, Conversation, LiveStream, RewardItem, EarnTask } from './types';

// Icons for Rewards
// FIX: Converted icon components from JSX to React.createElement to be compatible with a .ts file extension.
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
  name: 'Alex',
  age: 28,
  imageUrl: 'https://picsum.photos/seed/currentUser/400',
  bio: 'Software engineer by day, aspiring chef by night. Looking for someone to join my culinary adventures. I love hiking, trying new craft beers, and cheesy sci-fi movies.',
  interests: ['Cooking', 'Hiking', 'Sci-Fi Movies', 'Craft Beer'],
  location: 'San Francisco, CA',
  languages: ['English', 'Spanish'],
  ethnicity: 'Caucasian/White',
  religion: 'Spiritual',
  gems: 1250,
  lastLoginDate: '2024-01-01', // YYYY-MM-DD
  friendIds: [1],
};

export const USERS: User[] = [
  {
    id: 1,
    name: 'Bella',
    age: 26,
    imageUrl: 'https://picsum.photos/seed/user1/400/600',
    bio: 'Graphic designer with a passion for plants and pottery. My happy place is a quiet cafe with a good book. Let\'s swap stories and recommendations!',
    interests: ['Art', 'Reading', 'Gardening', 'Coffee'],
    location: 'Portland, OR',
    status: 'online',
    languages: ['English', 'Italian'],
    ethnicity: 'Hispanic/Latino',
    religion: 'Catholic',
    friendIds: [0],
  },
  {
    id: 2,
    name: 'Charlie',
    age: 30,
    imageUrl: 'https://picsum.photos/seed/user2/400/600',
    bio: 'Fitness enthusiast and dog lover. You can usually find me at the gym or exploring a new trail with my golden retriever, Max. Open to new adventures!',
    interests: ['Fitness', 'Dogs', 'Traveling', 'Rock Climbing'],
    location: 'Denver, CO',
    status: 'offline',
    languages: ['English', 'German'],
    ethnicity: 'Black',
    religion: 'Christian',
    friendIds: [],
  },
  {
    id: 3,
    name: 'Diana',
    age: 29,
    imageUrl: 'https://picsum.photos/seed/user3/400/600',
    bio: 'Musician and dreamer. I play guitar in a local band and spend my free time writing songs. Looking for someone who appreciates live music and spontaneous road trips.',
    interests: ['Music', 'Concerts', 'Songwriting', 'Road Trips'],
    location: 'Austin, TX',
    status: 'online',
    languages: ['English', 'French'],
    ethnicity: 'Caucasian/White',
    religion: 'Agnostic',
    friendIds: [],
  },
  {
    id: 4,
    name: 'Ethan',
    age: 27,
    imageUrl: 'https://picsum.photos/seed/user4/400/600',
    bio: 'Film photographer and vintage fashion collector. I see the world in analog. Let\'s explore hidden gems and create something beautiful together.',
    interests: ['Photography', 'Fashion', 'History', 'Museums'],
    location: 'New York, NY',
    status: 'offline',
    languages: ['English', 'Japanese', 'Korean'],
    ethnicity: 'Asian',
    religion: 'Buddhist',
    friendIds: [],
  },
    {
    id: 5,
    name: 'Fiona',
    age: 31,
    imageUrl: 'https://picsum.photos/seed/user5/400/600',
    bio: 'Yoga instructor and mindfulness advocate. I believe in living a balanced life. Seeking a partner for deep conversations and quiet moments.',
    interests: ['Yoga', 'Meditation', 'Healthy Eating', 'Nature'],
    location: 'Los Angeles, CA',
    status: 'online',
    languages: ['English', 'Swedish'],
    ethnicity: 'Middle Eastern',
    religion: 'Spiritual',
    friendIds: [],
  },
  {
    id: 6,
    name: 'George',
    age: 25,
    imageUrl: 'https://picsum.photos/seed/user6/400/600',
    bio: 'Gamer, streamer, and tech geek. Let\'s team up in a co-op game or debate the latest in tech. Also a big fan of anime and bubble tea.',
    interests: ['Gaming', 'Technology', 'Anime', 'Streaming'],
    location: 'Seattle, WA',
    status: 'online',
    languages: ['English', 'Chinese'],
    ethnicity: 'Asian',
    religion: 'Atheist',
    friendIds: [],
  },
];

export const NOTIFICATIONS: Notification[] = [
  {
    id: 1,
    type: 'match',
    text: 'You have a new match with Diana!',
    timestamp: '15m ago',
    isRead: false,
    actorImageUrl: 'https://picsum.photos/seed/user3/100'
  },
  {
    id: 3,
    type: 'message',
    text: 'Bella sent you a new message.',
    timestamp: '3h ago',
    isRead: true,
    actorImageUrl: 'https://picsum.photos/seed/user1/100'
  },
];

export const CONVERSATIONS: Conversation[] = [
    {
        id: 1,
        participantIds: [0, 1], // Alex and Bella
        messages: [
            { id: 1, senderId: 1, text: 'Hey! I saw you\'re into gardening too. Any favorite plants you\'re growing right now?', timestamp: 'Yesterday' },
            { id: 2, senderId: 0, text: 'Hi Bella! Yeah, I\'ve got a small herb garden going. Mostly basil and mint. Yours?', timestamp: 'Yesterday' },
        ]
    },
    {
        id: 2,
        participantIds: [0, 3], // Alex and Diana
        messages: [
            { id: 3, senderId: 3, text: 'That\'s a cool bio! A software engineer who cooks? Impressive.', timestamp: '2 days ago' },
            { id: 4, senderId: 0, text: 'Haha, thanks! I try my best. Love your music by the way, you have a great sound.', timestamp: '2 days ago' },
            { id: 5, senderId: 3, text: 'Thank you! Maybe you can come to a show sometime.', timestamp: '1 day ago' },
        ]
    },
    {
        id: 3,
        participantIds: [0, 4], // Alex and Ethan
        messages: [
            { id: 6, senderId: 4, text: 'Love your taste in sci-fi. Have you seen the latest Blade Runner?', timestamp: '4 days ago' },
        ]
    },
];

export const STREAMS: LiveStream[] = [
    {
        id: 1,
        streamerId: 3, // Diana
        title: "Live jam session! Taking requests 🎸",
        previewUrl: 'https://picsum.photos/seed/stream1/400/600',
        viewerCount: 1843,
    },
    {
        id: 2,
        streamerId: 6, // George
        title: "Trying to beat the final boss! #gaming",
        previewUrl: 'https://picsum.photos/seed/stream2/400/600',
        viewerCount: 789,
    },
    {
        id: 3,
        streamerId: 1, // Bella
        title: "Morning coffee & casual chat ☕️",
        previewUrl: 'https://picsum.photos/seed/stream3/400/600',
        viewerCount: 2310,
    },
    {
        id: 4,
        streamerId: 5, // Fiona
        title: "Sunset yoga flow by the beach 🧘‍♀️",
        previewUrl: 'https://picsum.photos/seed/stream4/400/600',
        viewerCount: 982,
    },
     {
        id: 5,
        streamerId: 2, // Charlie
        title: "Q&A while hiking with Max the dog 🐶",
        previewUrl: 'https://picsum.photos/seed/stream5/400/600',
        viewerCount: 1521,
    },
    {
        id: 6,
        streamerId: 4, // Ethan
        title: "Developing film in my darkroom. AMA.",
        previewUrl: 'https://picsum.photos/seed/stream6/400/600',
        viewerCount: 450,
    }
];

// ADD: Constants for the Rewards System

export const REWARD_ITEMS: RewardItem[] = [
    {
        id: 'boost_30',
        name: 'Profile Boost (30 Min)',
        description: 'Get seen by more people for 30 minutes.',
        cost: 250,
        icon: ZapIcon,
    },
    {
        id: 'boost_60',
        name: 'Profile Boost (1 Hour)',
        description: 'Get seen by more people for 60 minutes.',
        cost: 300,
        icon: ZapIcon,
    },
    {
        id: 'gift_pack',
        name: 'Stream Gift Pack',
        description: 'Send premium virtual gifts in live streams.',
        cost: 100,
        icon: GiftIcon,
    },
];

export const EARN_TASKS: EarnTask[] = [
    {
        id: 'daily_login',
        name: 'Daily Login',
        description: 'Check in every day to claim your gems.',
        reward: 25,
        type: 'daily',
        isCompleted: (user: User) => {
            const today = new Date().toISOString().split('T')[0];
            return user.lastLoginDate === today;
        },
        icon: CalendarIcon,
    },
    {
        id: 'complete_profile',
        name: 'Complete Your Profile',
        description: 'A full profile gets more attention.',
        reward: 100,
        type: 'onetime',
        // In a real app, this would be more complex.
        isCompleted: (user: User) => !!(user.bio && user.interests.length > 2 && user.ethnicity && user.religion),
        icon: UserCheckIcon,
    },
    {
        id: 'first_message',
        name: 'Send a Message',
        description: 'Break the ice and start a conversation.',
        reward: 50,
        type: 'onetime',
        // This is a simplified check. A real app would track this state.
        isCompleted: () => true, 
        icon: MessageSquareIcon,
    },
];
