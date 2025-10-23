import React, { useState } from 'react';

const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>;
const MusicIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>;
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;


const TONE_OPTIONS = ['Default', 'Chime', 'Ding', 'Buzz', 'Gentle', 'Upbeat', 'Classic', 'Silent'];

type NotificationSetting = {
    enabled: boolean;
    tone: string;
};

type SettingsState = {
    newMatches: NotificationSetting;
    newMessages: NotificationSetting;
    groupInvites: NotificationSetting;
    liveStreamAlerts: NotificationSetting;
    dailyRewards: NotificationSetting;
};

interface SettingsRowProps {
    label: string;
    description: string;
    setting: NotificationSetting;
    onToggle: () => void;
    onSelectTone: () => void;
}

const SettingsRow: React.FC<SettingsRowProps> = ({ label, description, setting, onToggle, onSelectTone }) => (
    <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
        <div className="flex-grow">
            <h3 className="font-semibold text-white">{label}</h3>
            <p className="text-sm text-slate-400">{description}</p>
             <button onClick={onSelectTone} className="flex items-center gap-2 mt-2 text-brand-cyan hover:text-cyan-300 transition">
                <MusicIcon />
                <span className="text-sm font-semibold">{setting.tone}</span>
            </button>
        </div>
        <button
            onClick={onToggle}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors flex-shrink-0 ${setting.enabled ? 'bg-brand-purple' : 'bg-slate-600'}`}
            role="switch"
            aria-checked={setting.enabled}
        >
            <span
                className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${setting.enabled ? 'translate-x-6' : 'translate-x-1'}`}
            />
        </button>
    </div>
);


interface TonePickerModalProps {
    currentTone: string;
    onSelect: (tone: string) => void;
    onClose: () => void;
}

const TonePickerModal: React.FC<TonePickerModalProps> = ({ currentTone, onSelect, onClose }) => {
    return (
        <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4" onClick={onClose}>
            <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-sm p-6 animate-scale-up border border-slate-700" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold text-center mb-4">Select a Tone</h3>
                <div className="flex flex-col gap-2">
                    {TONE_OPTIONS.map(tone => (
                        <button
                            key={tone}
                            onClick={() => onSelect(tone)}
                            className={`w-full flex justify-between items-center p-3 rounded-lg text-left font-semibold transition ${currentTone === tone ? 'bg-brand-purple/50 text-white' : 'bg-slate-700 hover:bg-slate-600 text-slate-300'}`}
                        >
                            <span>{tone}</span>
                            {currentTone === tone && <CheckIcon />}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

interface NotificationSettingsModalProps {
  onBack: () => void;
}

export const NotificationSettingsModal: React.FC<NotificationSettingsModalProps> = ({ onBack }) => {
    const [settings, setSettings] = useState<SettingsState>({
        newMatches: { enabled: true, tone: 'Default' },
        newMessages: { enabled: true, tone: 'Default' },
        groupInvites: { enabled: true, tone: 'Default' },
        liveStreamAlerts: { enabled: false, tone: 'Default' },
        dailyRewards: { enabled: true, tone: 'Default' },
    });
    const [editingToneFor, setEditingToneFor] = useState<keyof SettingsState | null>(null);

    const toggleSetting = (key: keyof SettingsState) => {
        setSettings(prev => ({ 
            ...prev, 
            [key]: { ...prev[key], enabled: !prev[key].enabled } 
        }));
    };
    
    const playTonePreview = (tone: string) => {
        // In a real app, you would have audio files.
        // This is a placeholder for the playback logic.
        if (tone !== 'Silent') {
            console.log(`Playing preview for: ${tone}`);
            // Example: const audio = new Audio(`/sounds/${tone.toLowerCase()}.mp3`);
            // audio.play();
        }
    };

    const handleSelectTone = (tone: string) => {
        if (!editingToneFor) return;
        setSettings(prev => ({
            ...prev,
            [editingToneFor]: { ...prev[editingToneFor], tone: tone }
        }));
        playTonePreview(tone);
        setEditingToneFor(null);
    };

    return (
        <>
            <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
                <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-md p-6 animate-scale-up border border-slate-700 flex flex-col max-h-[90vh]">
                    <div className="flex items-center mb-6 flex-shrink-0">
                        <button onClick={onBack} className="p-1 mr-2 -ml-2 text-slate-400 hover:text-white">
                            <ArrowLeftIcon />
                        </button>
                        <h2 className="text-2xl font-bold text-white">Notification Settings</h2>
                    </div>

                    <div className="flex-grow overflow-y-auto space-y-3 pr-2">
                        <SettingsRow 
                            label="New Matches"
                            description="When someone matches with you"
                            setting={settings.newMatches}
                            onToggle={() => toggleSetting('newMatches')}
                            onSelectTone={() => setEditingToneFor('newMatches')}
                        />
                        <SettingsRow 
                            label="New Messages"
                            description="When you receive a new message"
                            setting={settings.newMessages}
                            onToggle={() => toggleSetting('newMessages')}
                            onSelectTone={() => setEditingToneFor('newMessages')}
                        />
                        <SettingsRow 
                            label="Group Invites"
                            description="When you're invited to a group"
                            setting={settings.groupInvites}
                            onToggle={() => toggleSetting('groupInvites')}
                            onSelectTone={() => setEditingToneFor('groupInvites')}
                        />
                        <SettingsRow 
                            label="Live Stream Alerts"
                            description="When a friend goes live"
                            setting={settings.liveStreamAlerts}
                            onToggle={() => toggleSetting('liveStreamAlerts')}
                            onSelectTone={() => setEditingToneFor('liveStreamAlerts')}
                        />
                         <SettingsRow 
                            label="Daily Rewards"
                            description="Reminder for your daily gem bonus"
                            setting={settings.dailyRewards}
                            onToggle={() => toggleSetting('dailyRewards')}
                            onSelectTone={() => setEditingToneFor('dailyRewards')}
                        />
                    </div>
                </div>
            </div>
            
            {editingToneFor && (
                <TonePickerModal
                    currentTone={settings[editingToneFor].tone}
                    onSelect={handleSelectTone}
                    onClose={() => setEditingToneFor(null)}
                />
            )}
        </>
    );
};
