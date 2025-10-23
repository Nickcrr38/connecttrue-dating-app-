import React, { useState } from 'react';

interface CreateGroupModalProps {
  onClose: () => void;
  onCreate: (groupData: { name: string, description: string }) => void;
}

export const CreateGroupModal: React.FC<CreateGroupModalProps> = ({ onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      setError('Both name and description are required.');
      return;
    }
    if (name.length > 50) {
      setError('Group name cannot exceed 50 characters.');
      return;
    }
    if (description.length > 150) {
      setError('Description cannot exceed 150 characters.');
      return;
    }
    onCreate({ name, description });
  };

  return (
    <div className="fixed inset-0 bg-dark-overlay backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
      <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-md p-6 animate-scale-up border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-4">Create a New Group</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="group-name" className="block text-sm font-medium text-slate-300 mb-1">Group Name</label>
            <input
              id="group-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Weekend Hikers"
              maxLength={50}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-purple"
              required
            />
          </div>
          <div>
            <label htmlFor="group-description" className="block text-sm font-medium text-slate-300 mb-1">Description</label>
            <textarea
              id="group-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this group about?"
              maxLength={150}
              rows={3}
              className="w-full bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-purple resize-none"
              required
            ></textarea>
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-500 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-brand-purple text-white font-semibold rounded-lg hover:bg-purple-600 transition"
            >
              Create Group
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};