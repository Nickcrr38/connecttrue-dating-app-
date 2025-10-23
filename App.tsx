
import React, { useState, useEffect } from 'react';

// Component Imports
import { BottomNav } from './components/Footer';
import { TopHeader } from './components/Header';
import { DiscoverView } from './components/DiscoverView';
import { ConversationsView } from './components/ConversationsView';
import { ChatView } from './components/ChatView';
import { ProfileView } from './components/ProfileView';
import { LiveView } from './components/LiveView';
import { StreamPlayerView } from './components/StreamPlayerView';
import { FriendsView } from './components/FriendsView';
import { RewardsView } from './components/RewardsView';
import { LoginView } from './components/LoginView';
import { AppTutorial } from './components/AppTutorial';

// Modal Imports
import { PreferencesModal } from './components/PreferencesModal';
import { NotificationsPanel } from './components/NotificationsPanel';
import { SettingsModal } from './components/SettingsModal';
import { EditProfileModal } from './components/EditProfileModal';
import { CreateGroupModal } from './components/CreateGroupModal';
import { DailyRewardModal } from './components/DailyRewardModal';

// Data and Type Imports
import * as ProdData from './constants';
import * as TestData from './test-constants';
import type { User, Conversation, Notification, LiveStream, Message } from './types';

// Gemini Service
import { generateCompatibilityReport } from './services/geminiService';

// Icons for Profile Detail Modal
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const MessageCircleIconModal = () => <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>;
const SparkleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );

// --- Profile Detail Modal Component (defined within App.tsx to avoid new file) ---
interface ProfileDetailModalProps {
    profile: User;
    currentUser: User;
    onClose: () => void;
    onMessage: (user: User) => void;
}

const ProfileDetailModal: React.FC<ProfileDetailModalProps> = ({ profile, currentUser, onClose, onMessage }) => {
    const [compatibilityReport, setCompatibilityReport] = useState('');
    const [isLoadingReport, setIsLoadingReport] = useState(false);

    useEffect(() => {
        const getReport = async () => {
            setIsLoadingReport(true);
            const report = await generateCompatibilityReport(currentUser, profile);
            setCompatibilityReport(report);
            setIsLoadingReport(false);
        };
        getReport();
    }, [currentUser, profile]);

    return (
        <div className="fixed inset-0 bg-dark-bg z-50 animate-fade-in overflow-y-auto">
            <div className="relative min-h-screen">
                <img src={profile.imageUrl} alt={profile.name} className="absolute top-0 left-0 w-full h-[60vh] object-cover" />
                <div className="absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-t from-dark-bg via-dark-bg/50 to-transparent"></div>
                <button onClick={onClose} className="absolute top-4 right-4 z-20 p-2 bg-black/40 rounded-full text-white"><XIcon /></button>
                
                <div className="relative z-10 pt-[50vh] p-4 flex flex-col gap-4">
                    <h1 className="text-4xl font-bold">{profile.name}, <span className="font-light">{profile.age}</span></h1>
                    <div className="bg-dark-card p-4 rounded-lg">
                        <h2 className="font-bold text-lg text-brand-cyan mb-2">About</h2>
                        <p className="text-slate-300">{profile.bio}</p>
                    </div>

                    <div className="bg-dark-card p-4 rounded-lg">
                        <h2 className="font-bold text-lg text-brand-cyan mb-2 flex items-center gap-2"><SparkleIcon /> Compatibility Insights</h2>
                        {isLoadingReport ? (
                             <p className="text-slate-400 italic">Gemini is analyzing your compatibility...</p>
                        ) : (
                            <p className="text-slate-300 italic">"{compatibilityReport}"</p>
                        )}
                    </div>
                    
                    <div className="bg-dark-card p-4 rounded-lg">
                        <h2 className="font-bold text-lg text-brand-cyan mb-3">Interests</h2>
                        <div className="flex flex-wrap gap-2">
                            {profile.interests.map(interest => (
                                <span key={interest} className="bg-brand-purple/50 text-white text-sm font-semibold px-3 py-1.5 rounded-full">{interest}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="sticky bottom-0 left-0 right-0 p-4 bg-dark-bg/80 backdrop-blur-sm flex justify-center items-center gap-6 z-20">
                 <button onClick={() => onMessage(profile)} className="p-4 bg-brand-purple text-white rounded-full shadow-lg" aria-label={`Message ${profile.name}`}>
                    <MessageCircleIconModal />
                </button>
            </div>
        </div>
    );
};
// --- End Profile Detail Modal ---

// --- Action Modals ---
interface ConfirmationModalProps {
    title: string;
    description: string;
    confirmText: string;
    onConfirm: () => void;
    onCancel: () => void;
    confirmColor?: 'red' | 'orange';
}
const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ title, description, confirmText, onConfirm, onCancel, confirmColor = 'red' }) => {
    const colorClasses = confirmColor === 'red' ? 'bg-red-600 hover:bg-red-500' : 'bg-brand-orange hover:bg-orange-600';
    return (
        <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-scale-up border border-slate-700 text-center">
                <h2 className="text-xl font-bold text-white mb-2">{title}</h2>
                <p className="text-slate-400 mb-6">{description}</p>
                <div className="flex justify-center gap-4">
                    <button onClick={onCancel} className="w-full px-4 py-2.5 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-500 transition">Cancel</button>
                    <button onClick={onConfirm} className={`w-full px-4 py-2.5 text-white font-semibold rounded-lg transition ${colorClasses}`}>{confirmText}</button>
                </div>
            </div>
        </div>
    );
};

interface ReportModalProps {
    user: User;
    onSubmit: (reason: string) => void;
    onCancel: () => void;
}
const ReportModal: React.FC<ReportModalProps> = ({ user, onSubmit, onCancel }) => {
    const [reason, setReason] = useState('');
    const reportReasons = ["Harassment", "Inappropriate content", "Spam/Scam", "Fake profile", "Other"];

    const handleSubmit = () => {
        if (reason) onSubmit(reason);
    };

    return (
        <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-scale-up border border-slate-700">
                <h2 className="text-xl font-bold text-white mb-2">Report {user.name}</h2>
                <p className="text-slate-400 mb-4 text-sm">Your report is anonymous. If someone is in immediate danger, call local emergency services.</p>
                <div className="space-y-2">
                    {reportReasons.map(r => (
                        <button key={r} onClick={() => setReason(r)} className={`w-full p-3 rounded-lg text-left font-semibold transition ${reason === r ? 'bg-brand-purple text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>
                            {r}
                        </button>
                    ))}
                </div>
                <div className="flex justify-center gap-4 mt-6">
                    <button onClick={onCancel} className="w-full px-4 py-2.5 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-500 transition">Cancel</button>
                    <button onClick={handleSubmit} disabled={!reason} className="w-full px-4 py-2.5 bg-red-600 text-white font-semibold rounded-lg transition hover:bg-red-500 disabled:bg-slate-700 disabled:text-slate-400">Submit Report</button>
                </div>
            </div>
        </div>
    );
};
// --- End Action Modals ---

// --- Toast Component ---
const Toast: React.FC<{ message: string }> = ({ message }) => {
    if (!message) return null;
    return (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in">
            {message}
        </div>
    );
};
// --- End Toast Component ---

type ActionState = {
    user: User | null;
    type: 'remove' | 'block' | 'report' | null;
}

const App: React.FC = () => {
    // App State
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('Discover');
    
    // Data State
    const [data, setData] = useState(ProdData);
    const [currentUser, setCurrentUser] = useState(data.CURRENT_USER);
    const [users, setUsers] = useState(data.USERS);
    const [notifications, setNotifications] = useState(data.NOTIFICATIONS);
    const [conversations, setConversations] = useState(data.CONVERSATIONS);

    // UI State
    const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
    const [viewedProfile, setViewedProfile] = useState<User | null>(null);
    const [viewedStream, setViewedStream] = useState<LiveStream | null>(null);
    const [showPreferences, setShowPreferences] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [showEditProfile, setShowEditProfile] = useState(false);
    const [showCreateGroup, setShowCreateGroup] = useState(false);
    const [showDailyReward, setShowDailyReward] = useState(false);
    const [blockedUserIds, setBlockedUserIds] = useState<Set<number>>(new Set());
    const [actionState, setActionState] = useState<ActionState>({ user: null, type: null });
    const [toastMessage, setToastMessage] = useState('');

    // Toast message handler
    useEffect(() => {
        if (toastMessage) {
            const timer = setTimeout(() => setToastMessage(''), 3000);
            return () => clearTimeout(timer);
        }
    }, [toastMessage]);
    
    const showToast = (message: string) => {
        setToastMessage(message);
    };

    // Daily reward check on login
    useEffect(() => {
        if (!isLoggedIn) return;
        const today = new Date().toISOString().split('T')[0];
        const lastLogin = localStorage.getItem('lastLoginDate');
        if (lastLogin !== today) {
            const dailyTask = data.EARN_TASKS.find(t => t.id === 'daily_login');
            if (dailyTask && !dailyTask.isCompleted(currentUser)) {
                setShowDailyReward(true);
                setCurrentUser(u => ({ ...u, gems: (u.gems || 0) + dailyTask.reward, lastLoginDate: today }));
                localStorage.setItem('lastLoginDate', today);
            }
        }
    }, [isLoggedIn, data, currentUser]);

    // Handlers
    const handleLogin = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoggedIn(true);
            setIsLoading(false);
        }, 1000);
    };

    const handleSignOut = () => {
        setIsLoggedIn(false);
        setActiveTab('Discover');
    };

    const handleSendMessage = (conversationId: number, text: string) => {
        setConversations(prev => prev.map(convo => {
            if (convo.id === conversationId) {
                const newMessage: Message = { id: Date.now(), senderId: currentUser.id, text, timestamp: 'Just now' };
                return { ...convo, messages: [...convo.messages, newMessage] };
            }
            return convo;
        }));
    };

    const handleSendFriendRequest = (conversationId: number) => {
        setConversations(prev => prev.map(convo => {
            if (convo.id === conversationId) {
                const newRequestMessage: Message = {
                    id: Date.now(),
                    senderId: currentUser.id,
                    timestamp: 'Just now',
                    type: 'friend_request',
                    status: 'pending',
                };
                return { ...convo, messages: [...convo.messages, newRequestMessage] };
            }
            return convo;
        }));
    };

    const handleFriendRequestResponse = (conversationId: number, messageId: number, accepted: boolean) => {
        let requesterId: number | null = null;
        let recipientId: number | null = null;

        setConversations(prev => prev.map(convo => {
            if (convo.id === conversationId) {
                const updatedMessages = convo.messages.map(msg => {
                    if (msg.id === messageId && msg.type === 'friend_request') {
                        requesterId = msg.senderId;
                        recipientId = convo.participantIds.find(id => id !== requesterId) ?? -1;
                        const newStatus: 'accepted' | 'declined' = accepted ? 'accepted' : 'declined';
                        return { ...msg, status: newStatus };
                    }
                    return msg;
                });
                return { ...convo, messages: updatedMessages };
            }
            return convo;
        }));

        if (accepted && requesterId !== null && recipientId !== null) {
            setCurrentUser(u => ({ ...u, friendIds: [...(u.friendIds || []), requesterId!] }));
            setUsers(prevUsers => prevUsers.map(u => {
                if (u.id === requesterId) {
                    return { ...u, friendIds: [...(u.friendIds || []), recipientId!] };
                }
                return u;
            }));
        }
    };


    const handleRedeemReward = (rewardId: string) => {
        const reward = data.REWARD_ITEMS.find(r => r.id === rewardId);
        if (!reward) {
            console.error("Reward not found:", rewardId);
            return;
        }

        if ((currentUser.gems || 0) < reward.cost) {
            alert("You don't have enough gems to redeem this reward.");
            return;
        }

        if (reward.id.startsWith('boost')) {
            if (currentUser.boostExpiry && currentUser.boostExpiry > Date.now()) {
                alert("You already have an active boost.");
                return;
            }

            const durationMinutes = reward.id === 'boost_30' ? 30 : 60;
            setCurrentUser(u => ({
                ...u,
                gems: (u.gems || 0) - reward.cost,
                boostExpiry: Date.now() + durationMinutes * 60 * 1000
            }));
            alert(`Profile Boost activated for ${durationMinutes} minutes!`);
        } else {
             // Existing logic for other rewards
             setCurrentUser(u => ({...u, gems: (u.gems || 0) - reward.cost }));
             alert(`You redeemed: ${reward.name}!`);
        }
    };

    const handleDeleteNotifications = (ids: number[]) => {
        setNotifications(prev => prev.filter(n => !ids.includes(n.id)));
    };
    
    const handleSaveProfile = (updatedUser: User) => {
        setCurrentUser(updatedUser);
        setShowEditProfile(false);
    };

    const handleCreateGroup = (groupData: { name: string, description: string }) => {
        alert(`Group "${groupData.name}" created!`);
         setNotifications(prev => [
                { id: Date.now(), type: 'group', text: `You created the group: ${groupData.name}`, isRead: false, timestamp: 'Just now' },
                ...prev
            ]);
        setShowCreateGroup(false);
    };

    const handleDeleteConversation = (conversationId: number) => {
        setConversations(prev => prev.filter(convo => convo.id !== conversationId));
    };

    const handleMessageFromFriend = (friend: User) => {
        // Find if a conversation with this user already exists.
        let conversation = conversations.find(c =>
            c.participantIds.includes(currentUser.id) && c.participantIds.includes(friend.id)
        );

        // If it doesn't exist, create a new one.
        if (!conversation) {
            const newConversation: Conversation = {
                id: Date.now(),
                participantIds: [currentUser.id, friend.id],
                messages: [], // Start with an empty message array
            };
            // Add to state
            setConversations(prev => [newConversation, ...prev]);
            // Use the new conversation
            conversation = newConversation;
        }
        
        // Set the active tab to 'Messages' so when the chat is closed, we are on the messages list.
        setActiveTab('Messages');
        // Open the chat view for this conversation
        setActiveConversation(conversation);
    };

    const handleMessageFromProfile = (messagedUser: User) => {
        // Find if a conversation with this user already exists.
        let conversation = conversations.find(c =>
            c.participantIds.includes(currentUser.id) && c.participantIds.includes(messagedUser.id)
        );

        // If it doesn't exist, create a new one.
        if (!conversation) {
            const newConversation: Conversation = {
                id: Date.now(),
                participantIds: [currentUser.id, messagedUser.id],
                messages: [], // Start with an empty message array
            };
            // Add to state
            setConversations(prev => [newConversation, ...prev]);
            // Use the new conversation
            conversation = newConversation;
        }

        // Open the chat view for this conversation
        setActiveConversation(conversation);
        // Close the profile modal
        setViewedProfile(null);
    };
    
    // --- Friend Action Handlers ---
    const closeActionModal = () => setActionState({ user: null, type: null });

    const handleRemoveFriend = () => {
        if (!actionState.user) return;
        const friendId = actionState.user.id;
        // Remove from current user's friend list
        setCurrentUser(u => ({ ...u, friendIds: u.friendIds?.filter(id => id !== friendId) }));
        // Remove current user from the other user's friend list
        setUsers(prev => prev.map(u => 
            u.id === friendId 
            ? { ...u, friendIds: u.friendIds?.filter(id => id !== currentUser.id) } 
            : u
        ));
        showToast(`${actionState.user.name} removed from friends.`);
        closeActionModal();
    };

    const handleBlockUser = () => {
        if (!actionState.user) return;
        const userToBlock = actionState.user;
        setBlockedUserIds(prev => new Set(prev).add(userToBlock.id));
        // Blocking also removes them as a friend
        handleRemoveFriend(); // This will close the modal
        showToast(`${userToBlock.name} has been blocked.`);
    };
    
    const handleReportAndBlockUser = (reason: string) => {
        if (!actionState.user) return;
        const userToReport = actionState.user;
        console.log(`Report submitted for ${userToReport.name} (ID: ${userToReport.id}). Reason: ${reason}`);
        // Reporting also blocks them
        setBlockedUserIds(prev => new Set(prev).add(userToReport.id));
        // And removes them as a friend
        handleRemoveFriend(); // This will close the modal
        showToast(`Report submitted and ${userToReport.name} has been blocked.`);
    };

    // Main render logic
    if (!isLoggedIn) {
        return <LoginView onSignIn={handleLogin} isLoading={isLoading} />;
    }

    const unreadCount = notifications.filter(n => !n.isRead).length;

    const renderContent = () => {
        if (activeConversation) {
            const otherUserId = activeConversation.participantIds.find(id => id !== currentUser.id) as number;
            const otherUser = [...users, currentUser].find(u => u.id === otherUserId) as User;
            const isFriend = currentUser.friendIds?.includes(otherUserId) ?? false;
            const pendingRequest = activeConversation.messages.find(msg => msg.type === 'friend_request' && msg.status === 'pending');
            const isRequestPending = !!pendingRequest && pendingRequest.senderId === currentUser.id;

            return <ChatView 
                conversation={activeConversation}
                currentUser={currentUser}
                otherUser={otherUser}
                onBack={() => setActiveConversation(null)}
                onSendMessage={(text) => handleSendMessage(activeConversation.id, text)}
                isFriend={isFriend}
                isRequestPending={isRequestPending}
                onSendFriendRequest={() => handleSendFriendRequest(activeConversation.id)}
                onRespondToFriendRequest={(messageId, accepted) => handleFriendRequestResponse(activeConversation.id, messageId, accepted)}
            />;
        }
        
        const friends = users.filter(u => currentUser.friendIds?.includes(u.id) && !blockedUserIds.has(u.id));

        switch (activeTab) {
            case 'Discover': return <DiscoverView users={users.filter(u => !blockedUserIds.has(u.id))} currentUser={currentUser} onProfileClick={setViewedProfile} />;
            case 'Live': return <LiveView streams={data.STREAMS} onStreamClick={setViewedStream} />;
            case 'Messages': return <ConversationsView conversations={conversations} allUsers={[...users, currentUser]} currentUser={currentUser} onConversationClick={setActiveConversation} onDeleteConversation={handleDeleteConversation} />;
            case 'Profile': return <ProfileView user={currentUser} onEdit={() => setShowEditProfile(true)} onSettings={() => setShowSettings(true)} onSignOut={handleSignOut} />;
            case 'Friends': return <FriendsView 
                users={friends} 
                onMessageFriend={handleMessageFromFriend} 
                onRemoveFriend={(user) => setActionState({ user, type: 'remove' })}
                onBlockUser={(user) => setActionState({ user, type: 'block' })}
                onReportUser={(user) => setActionState({ user, type: 'report' })}
                />;
            case 'Rewards': return <RewardsView currentUser={currentUser} tasks={data.EARN_TASKS} rewards={data.REWARD_ITEMS} onRedeem={handleRedeemReward} />;
            default: return <DiscoverView users={users} currentUser={currentUser} onProfileClick={setViewedProfile} />;
        }
    };
    
    // Determine header title
    const headerTitle = activeConversation ? 'Chat' : activeTab;
    
    return (
        <div className="bg-slate-900 min-h-screen flex items-center justify-center p-0 md:p-4">
            {/* Mobile Frame Container */}
            <div className="bg-dark-bg text-white min-h-screen w-full max-w-[480px] font-sans relative shadow-2xl md:rounded-3xl overflow-hidden">
                <TopHeader 
                    title={headerTitle} 
                    onPreferencesClick={() => setShowPreferences(true)} 
                    onNotificationsClick={() => setShowNotifications(true)} 
                    unreadCount={unreadCount} 
                    gemBalance={currentUser.gems}
                />

            <main className="pt-20 pb-24 px-4">
                {renderContent()}
            </main>

            {!activeConversation && <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />}
            
            <Toast message={toastMessage} />

            {/* Modals */}
            {viewedProfile && <ProfileDetailModal profile={viewedProfile} currentUser={currentUser} onClose={() => setViewedProfile(null)} onMessage={handleMessageFromProfile} />}
            {viewedStream && <StreamPlayerView stream={viewedStream} streamer={users.find(u => u.id === viewedStream.streamerId) as User} onClose={() => setViewedStream(null)} />}
            {showPreferences && <PreferencesModal onClose={() => setShowPreferences(false)} onSave={() => { alert('Preferences saved!'); setShowPreferences(false); }} />}
            {showNotifications && <NotificationsPanel notifications={notifications} onClose={() => setShowNotifications(false)} onDeleteSelected={handleDeleteNotifications} />}
            {showSettings && <SettingsModal onClose={() => setShowSettings(false)} blockedUsers={users.filter(u => blockedUserIds.has(u.id))} allUsers={users} onUnblock={(id) => setBlockedUserIds(p => { const newSet = new Set(p); newSet.delete(id); return newSet; })} />}
            {showEditProfile && <EditProfileModal user={currentUser} onClose={() => setShowEditProfile(false)} onSave={handleSaveProfile} />}
            {showCreateGroup && <CreateGroupModal onClose={() => setShowCreateGroup(false)} onCreate={handleCreateGroup} />}
            {showDailyReward && <DailyRewardModal amount={data.EARN_TASKS.find(t => t.id === 'daily_login')?.reward || 0} onClose={() => setShowDailyReward(false)} />}

            {/* Action Modals */}
            {actionState.type === 'remove' && actionState.user && (
                <ConfirmationModal
                    title={`Remove ${actionState.user.name}?`}
                    description="They will be removed from your friends list, but you can still message them."
                    confirmText="Remove"
                    confirmColor="orange"
                    onConfirm={handleRemoveFriend}
                    onCancel={closeActionModal}
                />
            )}
            {actionState.type === 'block' && actionState.user && (
                <ConfirmationModal
                    title={`Block ${actionState.user.name}?`}
                    description="They won't be able to contact you or see your profile. This will also remove them from your friends."
                    confirmText="Block"
                    confirmColor="red"
                    onConfirm={handleBlockUser}
                    onCancel={closeActionModal}
                />
            )}
            {actionState.type === 'report' && actionState.user && (
                <ReportModal
                    user={actionState.user}
                    onSubmit={handleReportAndBlockUser}
                    onCancel={closeActionModal}
                />
            )}
            
            {/* Tutorial/Tour Component */}
            {isLoggedIn && <AppTutorial />}
            </div>
            {/* End Mobile Frame Container */}
        </div>
    );
};

export default App;
