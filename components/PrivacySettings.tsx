import React, { useState } from 'react';
import type { User } from '../types';

// Icons
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>;

interface PrivacySettingsProps {
  onBack: () => void;
  blockedUsers: User[];
  onUnblock: (userId: number) => void;
}

const ToggleSwitch: React.FC<{ checked: boolean, onChange: () => void }> = ({ checked, onChange }) => (
    <button
        onClick={onChange}
        className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors flex-shrink-0 ${checked ? 'bg-brand-purple' : 'bg-slate-600'}`}
        role="switch"
        aria-checked={checked}
    >
        <span
            className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`}
        />
    </button>
);


export const PrivacySettings: React.FC<PrivacySettingsProps> = ({ onBack, blockedUsers, onUnblock }) => {
    const [toggles, setToggles] = useState({
        hideProfile: false,
        showOnline: true,
        showLastActive: true,
        showLocation: true,
    });

    const handleToggle = (key: keyof typeof toggles) => {
        setToggles(prev => ({...prev, [key]: !prev[key]}));
    };

    return (
        <div className="fixed inset-0 bg-dark-bg z-50 animate-fade-in flex flex-col">
            <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-md p-6 border border-slate-700 flex flex-col max-h-[90vh] mx-auto my-auto animate-scale-up">
                <header className="flex items-center mb-6 flex-shrink-0">
                    <button onClick={onBack} className="p-1 mr-2 -ml-2 text-slate-400 hover:text-white">
                        <ArrowLeftIcon />
                    </button>
                    <h2 className="text-2xl font-bold text-white">Privacy & Blocked Users</h2>
                </header>

                <div className="flex-grow overflow-y-auto space-y-6 pr-2">
                    {/* Blocked Users Section */}
                    <section>
                        <h3 className="text-lg font-semibold text-brand-cyan mb-3">Blocked Users</h3>
                        <div className="bg-slate-800 rounded-lg p-3 space-y-2 max-h-40 overflow-y-auto">
                            {blockedUsers.length > 0 ? (
                                blockedUsers.map(user => (
                                    <div key={user.id} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <img src={user.imageUrl} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                                            <span className="font-semibold text-sm">{user.name}</span>
                                        </div>
                                        <button onClick={() => onUnblock(user.id)} className="px-3 py-1 bg-slate-600 text-white rounded-full text-xs hover:bg-slate-500">Unblock</button>
                                    </div>
                                ))
                            ) : (
                                <p className="text-slate-500 text-sm text-center py-2">You haven't blocked anyone yet.</p>
                            )}
                        </div>
                    </section>
                    
                    {/* Profile Visibility */}
                    <section>
                        <h3 className="text-lg font-semibold text-brand-cyan mb-3">Profile Visibility</h3>
                         <div className="space-y-3">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Who Can See My Profile</label>
                                <select className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white">
                                    <option>Everyone</option>
                                    <option>Friends Only</option>
                                    <option>No One (Invisible)</option>
                                </select>
                            </div>
                            <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                                <label className="font-medium text-slate-200">Hide Profile from Discover</label>
                                <ToggleSwitch checked={toggles.hideProfile} onChange={() => handleToggle('hideProfile')} />
                            </div>
                         </div>
                    </section>
                    
                    {/* Privacy Toggles */}
                    <section>
                        <h3 className="text-lg font-semibold text-brand-cyan mb-3">Activity Status</h3>
                        <div className="space-y-2">
                             <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                                <label className="font-medium text-slate-200">Show Online Status</label>
                                <ToggleSwitch checked={toggles.showOnline} onChange={() => handleToggle('showOnline')} />
                            </div>
                             <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                                <label className="font-medium text-slate-200">Show Last Active</label>
                                <ToggleSwitch checked={toggles.showLastActive} onChange={() => handleToggle('showLastActive')} />
                            </div>
                        </div>
                    </section>
                    
                    {/* Data Privacy */}
                    <section>
                        <h3 className="text-lg font-semibold text-brand-cyan mb-3">Data Privacy</h3>
                        <button onClick={() => alert("Your data is being prepared. We'll email you when it's ready.")} className="w-full text-left p-3 bg-slate-800 rounded-lg hover:bg-slate-700">Download My Data</button>
                    </section>
                </div>
            </div>
        </div>
    );
};
