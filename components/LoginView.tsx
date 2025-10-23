import React from 'react';

const LoadingSpinner = () => <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white/80"></div>;

interface LoginViewProps {
  onSignIn: () => void;
  isLoading: boolean;
}

export const LoginView: React.FC<LoginViewProps> = ({ onSignIn, isLoading }) => {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-gradient-to-br from-dark-bg to-slate-900 p-8 text-center animate-fade-in">
      <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-pink to-brand-orange mb-4">
        ConnectTrue
      </h1>
      <p className="text-slate-300 text-lg max-w-md mb-12">
        Real connections start here. Find friends, join groups, and discover your community.
      </p>
      
      <button
        onClick={onSignIn}
        disabled={isLoading}
        className="w-full max-w-xs flex items-center justify-center px-8 py-4 bg-gradient-to-r from-brand-purple to-brand-pink text-white font-bold text-lg rounded-full shadow-lg hover:scale-105 transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/50 disabled:opacity-75 disabled:cursor-not-allowed"
      >
        {isLoading ? <LoadingSpinner /> : 'Sign In & Explore'}
      </button>
    </div>
  );
};