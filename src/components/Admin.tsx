import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, Copy, Check, Users, MapPin, Sparkles } from 'lucide-react';

export const Admin: React.FC = () => {
  const [guestDetails, setGuestDetails] = useState({
    title: 'Mr. & Mrs.',
    name: '',
    table: '',
  });
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const generateLink = () => {
    const baseUrl = window.location.origin;
    const params = new URLSearchParams();
    if (guestDetails.title) params.append('title', guestDetails.title);
    if (guestDetails.name) params.append('name', guestDetails.name);
    if (guestDetails.table) params.append('table', guestDetails.table);
    
    const link = `${baseUrl}?${params.toString()}`;
    setGeneratedLink(link);
    setCopied(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-brand-primary py-20 px-6 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-brand-sakura/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-brand-sakura/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-6 sm:p-12 rounded-[2rem] sm:rounded-[2.5rem] border border-brand-primary/40 shadow-2xl bg-white/40 backdrop-blur-3xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-brand-secondary rounded-2xl flex items-center justify-center text-brand-primary shadow-lg">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-display text-brand-secondary tracking-tight">Invitation Manager</h1>
              <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-bold text-brand-sakura-deep">Admin Control Panel</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-brand-secondary/70 mb-3 ml-2">Guest Title</label>
              <select
                className="w-full bg-brand-primary/60 px-6 py-4 rounded-full border border-brand-secondary/10 focus:ring-2 focus:ring-brand-sakura/30 outline-none transition-all font-serif italic text-lg shadow-inner text-brand-secondary"
                value={guestDetails.title}
                onChange={(e) => setGuestDetails({ ...guestDetails, title: e.target.value })}
              >
                <option value="Mr.">Mr.</option>
                <option value="Mrs.">Mrs.</option>
                <option value="Ms.">Ms.</option>
                <option value="Mr. & Mrs.">Mr. & Mrs.</option>
                <option value="Family of">Family of</option>
                <option value="Dear">Dear</option>
                <option value="">None</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-brand-secondary/70 mb-3 ml-2">Guest Name</label>
              <input
                type="text"
                placeholder="Enter guest name..."
                className="w-full bg-brand-primary/60 px-6 py-4 rounded-full border border-brand-secondary/10 focus:ring-2 focus:ring-brand-sakura/30 outline-none transition-all font-serif italic text-lg shadow-inner text-brand-secondary"
                value={guestDetails.name}
                onChange={(e) => setGuestDetails({ ...guestDetails, name: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-brand-secondary/70 mb-3 ml-2">Table Number</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g., 05"
                  className="w-full bg-brand-primary/60 px-6 py-4 rounded-full border border-brand-secondary/10 focus:ring-2 focus:ring-brand-sakura/30 outline-none transition-all font-serif italic text-lg shadow-inner text-brand-secondary pl-14"
                  value={guestDetails.table}
                  onChange={(e) => setGuestDetails({ ...guestDetails, table: e.target.value })}
                />
                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-sakura-deep/60" />
              </div>
            </div>

            <button
              onClick={generateLink}
              className="w-full bg-brand-secondary text-brand-primary py-5 rounded-full font-sans tracking-[0.3em] font-bold text-[11px] uppercase hover:opacity-90 transition-all duration-300 shadow-xl flex items-center justify-center gap-3 active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4" />
              Generate Invitation Link
            </button>
          </div>

          {generatedLink && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 p-6 bg-brand-sakura/10 rounded-3xl border border-brand-sakura/20"
            >
              <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-brand-sakura-deep mb-3 ml-2">Personalized Link</label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  readOnly
                  className="w-full bg-white/60 px-6 py-3 rounded-2xl border border-brand-sakura/10 text-xs sm:text-sm font-sans text-brand-secondary overflow-hidden text-ellipsis"
                  value={generatedLink}
                />
                <button
                  onClick={copyToClipboard}
                  className="w-full sm:w-auto px-6 py-3 bg-brand-secondary text-brand-primary rounded-2xl hover:opacity-90 transition-all active:scale-90 flex items-center justify-center gap-2"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  <span className="sm:hidden text-[10px] uppercase tracking-widest font-bold">Copy Link</span>
                </button>
              </div>
              <p className="text-[10px] text-brand-secondary/50 mt-4 text-center italic">Send this link to the guest to show their personalized invitation.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
