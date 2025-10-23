
import React, { useState } from 'react';
import type { Notification } from '../types';

const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>;
const EditIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>;

const getIconForType = (type: Notification['type']) => {
    switch (type) {
        case 'match':
            return <span className="text-brand-pink">❤️</span>;
        case 'group':
            return <span className="text-brand-cyan">👥</span>;
        case 'message':
            return <span className="text-green-400">💬</span>;
        case 'reward':
            return <span className="text-yellow-400">💎</span>;
        default:
            return null;
    }
};

interface NotificationsPanelProps {
    notifications: Notification[];
    onClose: () => void;
    onDeleteSelected: (ids: number[]) => void;
}

export const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ notifications, onClose, onDeleteSelected }) => {
    const [isDeleteMode, setIsDeleteMode] = useState(false);
    const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());

    const handleToggleSelect = (id: number) => {
        setSelectedIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    const handleDelete = () => {
        onDeleteSelected(Array.from(selectedIds));
        setIsDeleteMode(false);
        setSelectedIds(new Set());
    };
    
    const handleCancel = () => {
        setIsDeleteMode(false);
        setSelectedIds(new Set());
    };

    return (
        <div className="fixed inset-0 bg-dark-overlay z-50 animate-fade-in" onClick={onClose}>
            <div 
                className="fixed top-0 right-0 h-full w-full max-w-sm bg-dark-card shadow-2xl flex flex-col animate-[slide-in-from-right_0.3s_ease-out]"
                onClick={(e) => e.stopPropagation()}
            >
                <header className="flex items-center justify-between p-4 border-b border-slate-700 flex-shrink-0">
                    <h2 className="text-xl font-bold">Notifications</h2>
                    <button onClick={onClose} className="p-1 text-slate-400 hover:text-white transition">
                        <XIcon />
                    </button>
                </header>

                {notifications.length > 0 ? (
                    <div className="flex-grow overflow-y-auto">
                        {notifications.map(notification => (
                            <div 
                                key={notification.id} 
                                className={`p-4 flex items-center gap-4 border-b border-slate-800 transition-colors ${selectedIds.has(notification.id) ? 'bg-brand-purple/20' : ''}`}
                            >
                                {isDeleteMode && (
                                    <input 
                                        type="checkbox"
                                        className="h-5 w-5 rounded bg-slate-700 border-slate-500 text-brand-purple focus:ring-brand-purple shrink-0"
                                        checked={selectedIds.has(notification.id)}
                                        onChange={() => handleToggleSelect(notification.id)}
                                    />
                                )}
                                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-slate-700 text-xl flex-shrink-0">
                                    {getIconForType(notification.type)}
                                </div>
                                <div className="flex-grow">
                                    <p className="text-slate-200">{notification.text}</p>
                                    <p className="text-xs text-slate-500 mt-1">{notification.timestamp}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex-grow flex items-center justify-center text-slate-500">
                        <p>No new notifications.</p>
                    </div>
                )}
                
                <footer className="p-4 border-t border-slate-700 flex-shrink-0">
                    {isDeleteMode ? (
                        <div className="flex gap-3">
                            <button 
                                onClick={handleCancel}
                                className="w-1/3 px-4 py-2 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-500 transition"
                            >
                                Cancel
                            </button>
                            <button 
                                onClick={handleDelete}
                                disabled={selectedIds.size === 0}
                                className="w-2/3 flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-500 transition disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed"
                            >
                                <TrashIcon />
                                Delete ({selectedIds.size})
                            </button>
                        </div>
                    ) : (
                        <button 
                            onClick={() => setIsDeleteMode(true)} 
                            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-700 text-slate-300 font-semibold rounded-lg hover:bg-slate-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={notifications.length === 0}
                        >
                            <EditIcon />
                            Manage Notifications
                        </button>
                    )}
                </footer>
            </div>
        </div>
    );
};
