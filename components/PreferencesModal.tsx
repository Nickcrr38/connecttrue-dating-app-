import React, { useState } from 'react';

export interface Preferences {
  minAge: number;
  maxAge: number;
  distance: number;
  lookingFor: 'friends' | 'dating' | 'both';
  bodyType: string;
  children: string;
  smokeVape: string[];
  drinking: string;
  ethnicities: string[];
  religions: string[];
  interests: string[];
  languages: string[];
}

interface PreferencesModalProps {
  onClose: () => void;
  onSave: (prefs: Partial<Preferences>) => void;
}

// Icons for the modal sections
const CalendarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>;
const CompassIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>;
const HeartIcon = () => <svg xmlns="http://www.w.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>;
const BodyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a5 5 0 0 0-5 5v10a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5Z"/><path d="M6 12h12"/></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const WindIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>;
const DrinkIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 22h8"/><path d="M12 11v11"/><path d="m19 3-7 8-7-8Z"/></svg>;
const HandHelpingIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14"/><path d="m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.25 4.25"/><path d="m18 19 2-2"/><path d="M12 13v9"/></svg>;
const StarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>;
const GlobeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>;

const BODY_TYPES = ['Slender', 'Athletic and Tone', 'About Average', 'A few extra pounds', 'Stocky'];
const CHILDREN_OPTIONS = ['No children', 'Yes, living with me', 'Yes, not living with me'];
const SMOKE_VAPE_OPTIONS = ['I dont smoke', 'I do smoke', 'I do vape', 'I dont vape'];
const DRINKING_OPTIONS = ['yes i do drink', 'no i dont drink'];
const ETHNICITIES = ['Asian', 'Black', 'Caucasian/White', 'Hispanic/Latino', 'Middle Eastern', 'Native American', 'Pacific Islander', 'South Asian', 'Other'];
const RELIGIONS = ['Agnostic', 'Atheist', 'Buddhist', 'Catholic', 'Christian', 'Hindu', 'Jewish', 'Muslim', 'Spiritual', 'Other'];
const INTERESTS = ['Photography', 'Hiking', 'Travel', 'Cooking', 'Technology', 'Food', 'Yoga', 'Wellness', 'Reading', 'Fitness', 'Business', 'Adventure', 'Music', 'Art', 'Sports', 'Gaming', 'Anime', 'Wrestling', 'Pool', 'Swimming', 'TikTok', 'Instagram', 'Texting', 'Party', 'Cuddling', 'Kissing', 'Movies', 'Conversations', 'Other'];
const LANGUAGES = ['English', 'German', 'Finnish', 'Russian', 'Portuguese', 'Croatian', 'French', 'Hungarian', 'Ukrainian', 'Slovak', 'Indonesian', 'Catalan', 'Serbian', 'Swedish', 'Korean', 'Malay', 'Greek', 'Italian', 'Chinese', 'Spanish', 'Czech', 'Arabic', 'Vietnamese', 'Norwegian Bokmål', 'Thai', 'Japanese', 'Polish', 'Danish', 'Hebrew', 'Romanian', 'Dutch', 'Turkish'];

export const PreferencesModal: React.FC<PreferencesModalProps> = ({ onClose, onSave }) => {
    const [prefs, setPrefs] = useState<Partial<Preferences>>({
        minAge: 21,
        maxAge: 70,
        distance: 1000,
        lookingFor: 'dating',
        bodyType: 'A few extra pounds',
        children: 'No children',
        smokeVape: ['I do vape'],
        drinking: 'yes i do drink',
        ethnicities: [],
        religions: [],
        interests: [],
        languages: [],
    });

    const handleSave = () => {
        onSave(prefs);
    };
    
    const toggleMultiSelect = (key: 'ethnicities' | 'religions' | 'smokeVape' | 'interests' | 'languages', value: string) => {
        setPrefs(p => {
            const currentValues = p[key] || [];
            return {
                ...p,
                [key]: currentValues.includes(value)
                    ? currentValues.filter(item => item !== value)
                    : [...currentValues, value]
            };
        });
    };

    const lookingForOptions = [
        { key: 'friends', label: 'Friends & Connections' },
        { key: 'dating', label: 'Dating & Romance' },
        { key: 'both', label: 'Open to Both' },
    ] as const;

    return (
        <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
            <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-md p-6 animate-scale-up border border-slate-700 max-h-[90vh] flex flex-col">
                <div className="text-center mb-6 flex-shrink-0">
                    <h2 className="text-3xl font-bold text-white">Search Preferences</h2>
                    <p className="text-slate-400 mt-1">Customize who you want to see</p>
                </div>
                
                <div className="overflow-y-auto pr-2 space-y-8 flex-grow">
                    {/* Age Range */}
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><CalendarIcon /> Age Range</h3>
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between items-center text-slate-300 mb-1"><label>Minimum Age</label><span className="font-semibold">{prefs.minAge}</span></div>
                                <input type="range" min="21" max="100" value={prefs.minAge} onChange={(e) => setPrefs(p => ({ ...p, minAge: Math.min(parseInt(e.target.value), (p.maxAge || 100) - 1)}))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-purple" />
                            </div>
                            <div>
                                <div className="flex justify-between items-center text-slate-300 mb-1"><label>Maximum Age</label><span className="font-semibold">{prefs.maxAge}</span></div>
                                <input type="range" min="21" max="100" value={prefs.maxAge} onChange={(e) => setPrefs(p => ({ ...p, maxAge: Math.max(parseInt(e.target.value), (p.minAge || 21) + 1)}))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-purple" />
                            </div>
                        </div>
                    </div>
                    
                    {/* Distance */}
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><CompassIcon /> Maximum Distance</h3>
                        <div>
                             <div className="flex justify-between items-center text-slate-300 mb-1"><label>Distance</label><span className="font-semibold">{prefs.distance} miles</span></div>
                            <input type="range" min="1" max="1000" value={prefs.distance} onChange={(e) => setPrefs(p => ({...p, distance: parseInt(e.target.value)}))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-brand-cyan" />
                        </div>
                    </div>

                    {/* Looking For */}
                     <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><HeartIcon /> Looking For</h3>
                        <div className="flex flex-col gap-2">
                           {lookingForOptions.map(option => (
                                <button key={option.key} onClick={() => setPrefs(p => ({ ...p, lookingFor: option.key }))} className={`w-full py-2.5 rounded-lg font-semibold transition text-md ${prefs.lookingFor === option.key ? 'bg-brand-purple text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{option.label}</button>
                           ))}
                        </div>
                    </div>

                    {/* Body Type */}
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><BodyIcon /> Body Type</h3>
                        <div className="grid grid-cols-2 gap-2">
                           {BODY_TYPES.map(type => (
                                <button key={type} onClick={() => setPrefs(p => ({ ...p, bodyType: type }))} className={`py-2.5 rounded-lg font-semibold transition text-sm ${prefs.bodyType === type ? 'bg-brand-purple text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{type}</button>
                           ))}
                        </div>
                    </div>

                    {/* Children */}
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><UsersIcon /> Children</h3>
                        <div className="flex flex-col gap-2">
                           {CHILDREN_OPTIONS.map(option => (
                                <button key={option} onClick={() => setPrefs(p => ({ ...p, children: option }))} className={`w-full py-2.5 rounded-lg font-semibold transition text-md ${prefs.children === option ? 'bg-brand-purple text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{option}</button>
                           ))}
                        </div>
                    </div>

                    {/* Smoke/Vape */}
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><WindIcon /> Smoke / Vape</h3>
                        <div className="grid grid-cols-2 gap-2">
                           {SMOKE_VAPE_OPTIONS.map(option => (
                                <button key={option} onClick={() => toggleMultiSelect('smokeVape', option)} className={`py-2.5 rounded-lg font-semibold transition text-sm ${(prefs.smokeVape || []).includes(option) ? 'bg-brand-purple text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{option}</button>
                           ))}
                        </div>
                    </div>

                    {/* Drink */}
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><DrinkIcon /> Drink</h3>
                        <div className="grid grid-cols-2 gap-2">
                           {DRINKING_OPTIONS.map(option => (
                                <button key={option} onClick={() => setPrefs(p => ({ ...p, drinking: option }))} className={`py-2.5 rounded-lg font-semibold transition text-sm ${prefs.drinking === option ? 'bg-brand-purple text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{option}</button>
                           ))}
                        </div>
                    </div>
                    
                    {/* Ethnicity */}
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><UsersIcon /> Ethnicity</h3>
                        <div className="flex flex-wrap gap-2">
                            {ETHNICITIES.map(option => (
                                <button key={option} onClick={() => toggleMultiSelect('ethnicities', option)} className={`px-3 py-1.5 rounded-full text-sm font-semibold transition ${(prefs.ethnicities || []).includes(option) ? 'bg-brand-purple text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{option}</button>
                            ))}
                        </div>
                    </div>

                    {/* Religion */}
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><HandHelpingIcon /> Religion</h3>
                        <div className="flex flex-wrap gap-2">
                            {RELIGIONS.map(option => (
                                <button key={option} onClick={() => toggleMultiSelect('religions', option)} className={`px-3 py-1.5 rounded-full text-sm font-semibold transition ${(prefs.religions || []).includes(option) ? 'bg-brand-purple text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{option}</button>
                            ))}
                        </div>
                    </div>

                    {/* Interests */}
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><StarIcon /> Interests</h3>
                        <p className="text-slate-400 text-sm mb-3">Select interests to find people with common hobbies</p>
                        <div className="flex flex-wrap gap-2">
                            {INTERESTS.map(option => (
                                <button key={option} onClick={() => toggleMultiSelect('interests', option)} className={`px-3 py-1.5 rounded-full text-sm font-semibold transition ${(prefs.interests || []).includes(option) ? 'bg-brand-purple text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{option}</button>
                            ))}
                        </div>
                    </div>

                    {/* Languages */}
                    <div>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-brand-purple mb-3"><GlobeIcon /> Languages</h3>
                        <p className="text-slate-400 text-sm mb-3">Find people who speak your language.</p>
                        <div className="flex flex-wrap gap-2">
                            {LANGUAGES.map(option => (
                                <button key={option} onClick={() => toggleMultiSelect('languages', option)} className={`px-3 py-1.5 rounded-full text-sm font-semibold transition ${(prefs.languages || []).includes(option) ? 'bg-brand-purple text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}>{option}</button>
                            ))}
                        </div>
                    </div>

                </div>

                <div className="flex justify-end gap-3 mt-8 flex-shrink-0">
                    <button type="button" onClick={onClose} className="px-5 py-2.5 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-500 transition">
                        Cancel
                    </button>
                    <button type="button" onClick={handleSave} className="w-full bg-gradient-to-r from-brand-pink to-brand-orange text-white font-bold py-3 rounded-lg hover:opacity-90 transition">
                        Save Preferences
                    </button>
                </div>
            </div>
        </div>
    );
};