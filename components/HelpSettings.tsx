import React, { useState } from 'react';

// Icons
const ArrowLeftIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>;
const ChevronDownIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>;


interface HelpSettingsProps {
  onBack: () => void;
}

const FAQS = [
    { q: "How do I reset my password?", a: "You can reset your password from the Account Settings screen. If you are logged out, use the 'Forgot Password' link on the sign-in page." },
    { q: "How does the rewards system work?", a: "You can earn gems by completing daily tasks like logging in, or one-time tasks like completing your profile. These gems can be redeemed for perks like Profile Boosts in the Rewards tab." },
    { q: "How do I report someone?", a: "To report a user, go to their profile, tap the three-dots menu, and select 'Report'. You can also report a specific message by long-pressing on it in the chat." },
    { q: "What are Community Guidelines?", a: "Our Community Guidelines are the rules for using our app to ensure a safe and respectful environment for everyone. You can read them in the 'About' section of the settings." },
];

const FAQItem: React.FC<{ faq: { q: string, a: string }, isOpen: boolean, onClick: () => void }> = ({ faq, isOpen, onClick }) => (
    <div className="bg-slate-800 rounded-lg">
        <button onClick={onClick} className="w-full flex justify-between items-center text-left p-3 font-semibold">
            <span>{faq.q}</span>
            <ChevronDownIcon />
        </button>
        {isOpen && (
            <div className="p-3 border-t border-slate-700">
                <p className="text-slate-300 text-sm">{faq.a}</p>
            </div>
        )}
    </div>
);


export const HelpSettings: React.FC<HelpSettingsProps> = ({ onBack }) => {
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [showContactForm, setShowContactForm] = useState(false);

    const handleContactSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("We've received your message and will respond within 24 hours.");
        setShowContactForm(false);
    };

    return (
        <div className="fixed inset-0 bg-dark-bg z-50 animate-fade-in flex flex-col">
            <div className="relative bg-dark-card rounded-2xl shadow-2xl w-full max-w-md p-6 border border-slate-700 flex flex-col max-h-[90vh] mx-auto my-auto animate-scale-up">
                <header className="flex items-center mb-6 flex-shrink-0">
                    <button onClick={onBack} className="p-1 mr-2 -ml-2 text-slate-400 hover:text-white">
                        <ArrowLeftIcon />
                    </button>
                    <h2 className="text-2xl font-bold text-white">Help & Support</h2>
                </header>

                <div className="flex-grow overflow-y-auto space-y-6 pr-2">
                    {/* Help Center */}
                    <section>
                        <h3 className="text-lg font-semibold text-brand-cyan mb-3">FAQ / Help Center</h3>
                        <div className="space-y-2">
                            {FAQS.map((faq, index) => (
                                <FAQItem 
                                    key={index}
                                    faq={faq}
                                    isOpen={openFaq === index}
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                />
                            ))}
                        </div>
                    </section>
                    
                     {/* Contact */}
                    <section>
                        <h3 className="text-lg font-semibold text-brand-cyan mb-3">Contact Us</h3>
                        {!showContactForm ? (
                            <button onClick={() => setShowContactForm(true)} className="w-full text-left p-3 bg-slate-800 rounded-lg hover:bg-slate-700 font-semibold">Contact Support</button>
                        ) : (
                            <form onSubmit={handleContactSubmit} className="bg-slate-800 p-3 rounded-lg space-y-3">
                                <select className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white">
                                    <option>Bug Report</option>
                                    <option>Account Issue</option>
                                    <option>Payment Issue</option>
                                    <option>Other</option>
                                </select>
                                <textarea placeholder="Describe your issue..." rows={4} className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white resize-none" required />
                                <div className="flex gap-2">
                                     <button type="button" onClick={() => setShowContactForm(false)} className="w-1/2 py-2 bg-slate-600 rounded-lg">Cancel</button>
                                     <button type="submit" className="w-1/2 py-2 bg-brand-purple rounded-lg font-semibold">Send</button>
                                </div>
                            </form>
                        )}
                    </section>
                    
                     {/* Legal */}
                    <section>
                        <h3 className="text-lg font-semibold text-brand-cyan mb-3">Legal</h3>
                         <div className="space-y-2">
                             <button onClick={() => alert("Displaying Terms of Service...")} className="w-full text-left p-3 bg-slate-800 rounded-lg hover:bg-slate-700">Terms of Service</button>
                             <button onClick={() => alert("Displaying Privacy Policy...")} className="w-full text-left p-3 bg-slate-800 rounded-lg hover:bg-slate-700">Privacy Policy</button>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};
