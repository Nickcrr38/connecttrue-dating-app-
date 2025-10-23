import React, { useState } from 'react';
import type { User } from '../types';

// Icons
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;

interface EditProfileModalProps {
  user: User;
  onClose: () => void;
  onSave: (updatedUser: User) => void;
}

const ALL_INTERESTS = [
    'Photography', 'Hiking', 'Travel', 'Cooking', 'Technology', 'Food', 'Yoga', 'Wellness', 
    'Reading', 'Fitness', 'Business', 'Adventure', 'Music', 'Art', 'Sports', 'Gaming', 
    'Anime', 'Wrestling', 'Pool', 'Swimming', 'TikTok', 'Instagram', 'Texting', 'Party', 
    'Cuddling', 'Kissing', 'Movies', 'Good Conversations', 'Other'
];

export const EditProfileModal: React.FC<EditProfileModalProps> = ({ user, onClose, onSave }) => {
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);
  const [interests, setInterests] = useState(user.interests);
  const [photos, setPhotos] = useState(['https://picsum.photos/seed/currentUser/200', 'https://picsum.photos/seed/userPhoto2/200', 'https://picsum.photos/seed/userPhoto3/200']);
  const [videos, setVideos] = useState(['https://picsum.photos/seed/userVideo1/200']);
  const [location, setLocation] = useState(user.location);
  const [distanceUnit, setDistanceUnit] = useState('miles');

  const MAX_BIO_LENGTH = 1000;

  const toggleInterest = (interest: string) => {
    setInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleSave = () => {
    // Note: Photos and videos are managed with local state in this example.
    // In a real app, you would handle uploads and get back URLs to save.
    onSave({
      ...user,
      name,
      bio,
      interests,
      location,
    });
  };

  return (
    <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-lg p-6 animate-scale-up border border-slate-700 max-h-[90vh] flex flex-col">
        <h2 className="text-2xl font-bold text-white mb-4 flex-shrink-0">Edit Profile</h2>
        
        <div className="overflow-y-auto pr-2 space-y-6 flex-grow">
            {/* Personal Information */}
            <section>
                <h3 className="text-lg font-semibold text-brand-cyan mb-3">Personal Information</h3>
                <div className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Name</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white" />
                    </div>
                    <div>
                        <label htmlFor="bio" className="block text-sm font-medium text-slate-300 mb-1">Your Bio / About Me</label>
                        <textarea
                          id="bio"
                          value={bio}
                          onChange={(e) => setBio(e.target.value)}
                          maxLength={MAX_BIO_LENGTH}
                          className="w-full h-40 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-purple resize-none"
                        />
                        <p className="text-right text-xs text-slate-500 mt-1">{bio.length}/{MAX_BIO_LENGTH} characters</p>
                    </div>
                </div>
            </section>
          
            {/* Interests Section */}
            <section>
                <h3 className="text-lg font-semibold text-brand-cyan mb-3">Interests</h3>
                <div className="flex flex-wrap gap-2 p-3 bg-slate-800/50 rounded-lg">
                  {ALL_INTERESTS.map(interest => (
                    <button
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      className={`px-3 py-1.5 rounded-full text-sm font-semibold transition ${
                        interests.includes(interest)
                          ? 'bg-brand-purple text-white'
                          : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
            </section>

             {/* Photos & Videos Section */}
            <section>
                <h3 className="text-lg font-semibold text-brand-cyan mb-3">Photos & Videos</h3>
                 {/* Photos */}
                <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Photos ({photos.length}/5)</label>
                    <div className="grid grid-cols-3 gap-2">
                        {photos.map((photoUrl, index) => (
                            <div key={index} className="relative group aspect-square">
                                <img src={photoUrl} className="w-full h-full object-cover rounded-lg" alt={`User photo ${index + 1}`} />
                                <button className="absolute top-1 right-1 bg-black/50 p-1 rounded-full text-white opacity-0 group-hover:opacity-100 transition"><TrashIcon /></button>
                            </div>
                        ))}
                        {photos.length < 5 && <button className="flex items-center justify-center bg-slate-800 border-2 border-dashed border-slate-600 rounded-lg text-slate-400 hover:bg-slate-700 aspect-square"><PlusIcon /></button>}
                    </div>
                </div>
                 {/* Videos */}
                <div className="mt-4">
                    <label className="block text-sm font-medium text-slate-300 mb-2">Videos ({videos.length}/5)</label>
                    <div className="grid grid-cols-3 gap-2">
                        {videos.map((videoUrl, index) => (
                            <div key={index} className="relative group aspect-square bg-slate-700 rounded-lg flex items-center justify-center">
                                <span className="text-xs">Video {index+1}</span>
                                <button className="absolute top-1 right-1 bg-black/50 p-1 rounded-full text-white opacity-0 group-hover:opacity-100 transition"><TrashIcon /></button>
                            </div>
                        ))}
                        {videos.length < 5 && <button className="flex items-center justify-center bg-slate-800 border-2 border-dashed border-slate-600 rounded-lg text-slate-400 hover:bg-slate-700 aspect-square"><PlusIcon /></button>}
                    </div>
                </div>
            </section>
            
             {/* Location Section */}
            <section>
                <h3 className="text-lg font-semibold text-brand-cyan mb-3">Location</h3>
                 <div className="p-3 bg-slate-800 rounded-lg">
                    <p className="text-slate-400">Current Location: {location}</p>
                    <button onClick={() => alert('Updating location using device GPS...')} className="text-brand-cyan font-semibold mt-2">Update Location</button>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-700">
                         <label className="text-slate-300">Distance Unit</label>
                         <div className="flex items-center bg-slate-700 rounded-full p-0.5">
                            <button onClick={() => setDistanceUnit('miles')} className={`px-3 py-1 text-sm rounded-full ${distanceUnit === 'miles' ? 'bg-brand-purple text-white' : 'text-slate-300'}`}>Miles</button>
                            <button onClick={() => setDistanceUnit('km')} className={`px-3 py-1 text-sm rounded-full ${distanceUnit === 'km' ? 'bg-brand-purple text-white' : 'text-slate-300'}`}>Kilometers</button>
                         </div>
                    </div>
                </div>
            </section>
        </div>

        <div className="flex justify-end gap-3 mt-6 flex-shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-500 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2.5 bg-brand-purple text-white font-semibold rounded-lg hover:bg-purple-600 transition"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};