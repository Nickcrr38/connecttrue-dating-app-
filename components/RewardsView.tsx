
import React, { useState, useEffect } from 'react';
import type { User, EarnTask, RewardItem } from './types';

interface RewardsViewProps {
    currentUser: User;
    tasks: EarnTask[];
    rewards: RewardItem[];
    onRedeem: (rewardId: string) => void;
}

const GemIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-pink"><path d="M6 3h12l4 6-10 13L2 9Z" /><path d="M12 22 6 9l-4-6h12" /></svg>
);
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-500"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

export const RewardsView: React.FC<RewardsViewProps> = ({ currentUser, tasks, rewards, onRedeem }) => {
    const [remainingTime, setRemainingTime] = useState('');
    const isBoostActive = !!currentUser.boostExpiry && currentUser.boostExpiry > Date.now();

    useEffect(() => {
        if (!isBoostActive) return;

        const intervalId = setInterval(() => {
            const now = Date.now();
            const expiry = currentUser.boostExpiry!;
            if (now >= expiry) {
                setRemainingTime('');
                clearInterval(intervalId);
                return;
            }
            const diff = expiry - now;
            const minutes = Math.floor(diff / 60000);
            const seconds = Math.floor((diff % 60000) / 1000).toString().padStart(2, '0');
            setRemainingTime(`${minutes}:${seconds} remaining`);
        }, 1000);

        return () => clearInterval(intervalId);
    }, [isBoostActive, currentUser.boostExpiry]);

    return (
        <div className="flex flex-col gap-8 animate-fade-in">
            {/* Header */}
            <div className="text-center bg-dark-card p-6 rounded-xl border border-slate-700">
                <h1 className="text-3xl font-bold text-white">Rewards Store</h1>
                <p className="text-slate-400 mt-1">Earn gems by using the app and redeem them for cool perks!</p>
                <div className="mt-4 inline-flex items-center gap-2 bg-brand-purple/20 px-4 py-2 rounded-full">
                    <GemIcon />
                    <span className="font-bold text-lg text-white">{currentUser.gems?.toLocaleString() || 0} Gems</span>
                </div>
            </div>

            {/* Earn Gems Section */}
            <div>
                <h2 className="text-2xl font-bold mb-4 text-brand-cyan">Earn Gems</h2>
                <div className="flex flex-col gap-3">
                    {tasks.map(task => {
                        const isCompleted = task.isCompleted(currentUser);
                        return (
                            <div key={task.id} className={`bg-dark-card rounded-lg p-4 flex items-center gap-4 border border-slate-700 ${isCompleted ? 'opacity-60' : ''}`}>
                                <div className="flex-shrink-0 w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center text-brand-cyan">
                                    <task.icon />
                                </div>
                                <div className="flex-grow">
                                    <h3 className="font-bold text-lg">{task.name}</h3>
                                    <p className="text-sm text-slate-400">{task.description}</p>
                                </div>
                                {isCompleted ? (
                                     <div className="flex-shrink-0 text-green-500">
                                        <CheckCircleIcon />
                                    </div>
                                ) : (
                                    <div className="flex-shrink-0 flex items-center gap-1 bg-green-500/20 text-green-400 font-bold text-sm px-3 py-1 rounded-full">
                                        <GemIcon />
                                        <span>+{task.reward}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
            
            {/* Redeem Rewards Section */}
            <div>
                <h2 className="text-2xl font-bold mb-4 text-brand-orange">Redeem Rewards</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {rewards.map(reward => {
                        const canAfford = (currentUser.gems || 0) >= reward.cost;
                        const isBoostReward = reward.id.startsWith('boost');

                        return (
                            <div key={reward.id} className="bg-dark-card rounded-lg p-5 flex flex-col items-center text-center border border-slate-700">
                                <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center text-brand-orange mb-3">
                                    <reward.icon />
                                </div>
                                <h3 className="font-bold text-xl">{reward.name}</h3>
                                <p className="text-sm text-slate-400 mt-1 flex-grow">{reward.description}</p>
                                <button
                                    onClick={() => onRedeem(reward.id)}
                                    disabled={!canAfford || (isBoostReward && isBoostActive)}
                                    className="w-full mt-4 bg-brand-orange text-white font-bold py-2.5 rounded-lg flex items-center justify-center gap-2 transition hover:bg-orange-600 disabled:bg-slate-600 disabled:cursor-not-allowed"
                                >
                                    {isBoostReward && isBoostActive ? (
                                        <span>{remainingTime}</span>
                                    ) : (
                                        <>
                                            <GemIcon />
                                            <span>{reward.cost.toLocaleString()}</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
