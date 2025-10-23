import React, { useState } from 'react';
import type { User } from '../types';

// New Detailed Settings Screens
import { AccountSettings } from './AccountSettings';
import { PrivacySettings } from './PrivacySettings';
import { HelpSettings } from './HelpSettings';
import { AboutSettings } from './AboutSettings';
import { NotificationSettingsModal } from './NotificationSettingsModal';


// Icons
const UserCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3" /><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" /></svg>;
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>;
const ShieldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
const HelpCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>;
const InfoIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const ChevronRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6" /></svg>;


interface SettingsModalProps {
  onClose: () => void;
  blockedUsers: User[];
  allUsers: User[];
  onUnblock: (userId: number) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose, blockedUsers, allUsers, onUnblock }) => {
    const [activeSubView, setActiveSubView] = useState<'main' | 'account' | 'notifications' | 'privacy' | 'help' | 'about'>('main');

    const handleBack = () => setActiveSubView('main');

    // Render sub-views based on state
    if (activeSubView === 'account') {
        return <AccountSettings onBack={handleBack} />;
    }
     if (activeSubView === 'privacy') {
        return <PrivacySettings onBack={handleBack} blockedUsers={blockedUsers} onUnblock={onUnblock} />;
    }
     if (activeSubView === 'help') {
        return <HelpSettings onBack={handleBack} />;
    }
     if (activeSubView === 'about') {
        return <AboutSettings onBack={handleBack} />;
    }
    if (activeSubView === 'notifications') {
        return <NotificationSettingsModal onBack={handleBack} />;
    }

    // Main Settings Menu
    return (
        <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-md p-6 animate-scale-up border border-slate-700 max-h-[90vh] flex flex-col">
                <header className="flex items-center justify-between mb-6 flex-shrink-0">
                    <h2 className="text-2xl font-bold text-white">Settings</h2>
                    <button onClick={onClose} className="p-1 text-slate-400 hover:text-white transition">
                        <XIcon />
                    </button>
                </header>

                <div className="flex-grow overflow-y-auto space-y-3">
                    <button onClick={() => setActiveSubView('account')} className="w-full flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition text-left">
                        <div className="flex items-center gap-4">
                            <UserCircleIcon />
                            <span>Account</span>
                        </div>
                        <ChevronRightIcon />
                    </button>
                     <button onClick={() => setActiveSubView('notifications')} className="w-full flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition text-left">
                        <div className="flex items-center gap-4">
                            <BellIcon />
                            <span>Notifications</span>
                        </div>
                        <ChevronRightIcon />
                    </button>
                    <button onClick={() => setActiveSubView('privacy')} className="w-full flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition text-left">
                        <div className="flex items-center gap-4">
                            <ShieldIcon />
                            <span>Privacy & Blocked Users</span>
                        </div>
                        <ChevronRightIcon />
                    </button>
                    <button onClick={() => setActiveSubView('help')} className="w-full flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition text-left">
                        <div className="flex items-center gap-4">
                            <HelpCircleIcon />
                            <span>Help & Support</span>
                        </div>
                        <ChevronRightIcon />
                    </button>
                     <button onClick={() => setActiveSubView('about')} className="w-full flex items-center justify-between p-4 bg-slate-800 hover:bg-slate-700 rounded-lg transition text-left">
                        <div className="flex items-center gap-4">
                            <InfoIcon />
                            <span>About</span>
                        </div>
                        <ChevronRightIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};
