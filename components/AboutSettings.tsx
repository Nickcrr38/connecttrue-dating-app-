import React from 'react';

// Icons
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>;
const InstagramIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const FacebookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;

interface AboutSettingsProps {
  onBack: () => void;
}

export const AboutSettings: React.FC<AboutSettingsProps> = ({ onBack }) => {
  return (
    <div className="fixed inset-0 bg-dark-bg z-50 animate-fade-in flex flex-col">
        <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-md p-6 border border-slate-700 flex flex-col max-h-[90vh] mx-auto my-auto animate-scale-up">
            <header className="flex items-center mb-6 flex-shrink-0">
                <button onClick={onBack} className="p-1 mr-2 -ml-2 text-slate-400 hover:text-white">
                    <ArrowLeftIcon />
                </button>
                <h2 className="text-2xl font-bold text-white">About ConnectTrue</h2>
            </header>

            <div className="flex-grow overflow-y-auto space-y-6 pr-2 text-center">
                 {/* App Info */}
                <section className="flex flex-col items-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-brand-pink to-brand-orange rounded-3xl mb-4"></div>
                    <h1 className="text-3xl font-bold">ConnectTrue</h1>
                    <p className="text-slate-400">Version 1.0.2</p>
                </section>

                {/* Legal */}
                <section>
                     <div className="space-y-2">
                         <button onClick={() => alert("Displaying Terms of Service...")} className="w-full text-left p-3 bg-slate-800 rounded-lg hover:bg-slate-700">Terms of Service</button>
                         <button onClick={() => alert("Displaying Privacy Policy...")} className="w-full text-left p-3 bg-slate-800 rounded-lg hover:bg-slate-700">Privacy Policy</button>
                         <button onClick={() => alert("Displaying Licenses...")} className="w-full text-left p-3 bg-slate-800 rounded-lg hover:bg-slate-700">Licenses & Legal</button>
                    </div>
                </section>
                
                {/* External */}
                <section>
                    <button onClick={() => alert("Opening App Store...")} className="w-full p-3 bg-brand-cyan text-slate-900 font-bold rounded-lg hover:bg-cyan-300">Rate the App</button>
                    <div className="mt-4">
                        <h3 className="text-slate-400 mb-2">Follow Us</h3>
                        <div className="flex justify-center gap-4">
                            <button className="p-2 bg-slate-800 rounded-full hover:bg-slate-700"><InstagramIcon /></button>
                            <button className="p-2 bg-slate-800 rounded-full hover:bg-slate-700"><FacebookIcon /></button>
                        </div>
                    </div>
                </section>

            </div>
            
            <footer className="text-center mt-6 text-xs text-slate-500 flex-shrink-0">
                <p>© 2025 ConnectTrue. All rights reserved.</p>
            </footer>
        </div>
    </div>
  );
};
