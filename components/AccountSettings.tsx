import React from 'react';

// Icons
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>;
const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;

interface AccountSettingsProps {
  onBack: () => void;
}

export const AccountSettings: React.FC<AccountSettingsProps> = ({ onBack }) => {
    
    const handleDeleteAccount = () => {
        if (window.confirm("Are you sure you want to delete your account? This cannot be undone.")) {
            alert("Account deletion initiated. You will be logged out.");
            // In a real app, you would call an API here and then log the user out.
        }
    };

  return (
    <div className="fixed inset-0 bg-dark-bg z-50 animate-fade-in flex flex-col">
        <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-md p-6 border border-slate-700 flex flex-col max-h-[90vh] mx-auto my-auto animate-scale-up">
            <header className="flex items-center mb-6 flex-shrink-0">
                <button onClick={onBack} className="p-1 mr-2 -ml-2 text-slate-400 hover:text-white">
                    <ArrowLeftIcon />
                </button>
                <h2 className="text-2xl font-bold text-white">Account Settings</h2>
            </header>

            <div className="flex-grow overflow-y-auto space-y-6 pr-2">
                {/* Security Section */}
                <section>
                    <h3 className="text-lg font-semibold text-brand-cyan mb-3">Security</h3>
                    <button onClick={() => alert("Modal for changing password would show here.")} className="w-full text-left p-3 bg-slate-800 rounded-lg hover:bg-slate-700 font-semibold">Change Password</button>
                </section>
                
                {/* Connected Accounts Section */}
                <section>
                    <h3 className="text-lg font-semibold text-brand-cyan mb-3">Connected Accounts</h3>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                            <div className="flex items-center gap-3">
                                <InstagramIcon />
                                <span className="font-semibold">Instagram</span>
                            </div>
                            <button className="px-4 py-1.5 bg-brand-cyan text-slate-900 font-semibold rounded-full text-sm hover:bg-cyan-300">Connect</button>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                            <div className="flex items-center gap-3">
                                <FacebookIcon />
                                <span className="font-semibold">Facebook</span>
                            </div>
                            <div className="text-right">
                                <span className="text-green-400 text-sm font-semibold">Connected</span>
                                <button className="text-slate-400 text-xs ml-2 hover:text-white">Disconnect</button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Danger Zone */}
                <section>
                    <h3 className="text-lg font-semibold text-red-500 mb-3">Danger Zone</h3>
                    <div className="border border-red-500/50 bg-red-500/10 rounded-lg p-4">
                        <p className="text-red-300 text-sm mb-3">Once you delete your account, there is no going back. Please be certain.</p>
                        <button onClick={handleDeleteAccount} className="w-full text-red-400 font-bold py-2 rounded-lg bg-red-500/20 hover:bg-red-500/30">Delete Account</button>
                    </div>
                </section>
            </div>
        </div>
    </div>
  );
};