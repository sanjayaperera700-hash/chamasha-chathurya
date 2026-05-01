import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { submitToGoogleSheet } from '../googleSheets';
import { CheckCircle, Loader2, Heart, Sparkles, Phone } from 'lucide-react';

interface RSVPFormProps {
  prefillName?: string;
}

export const RSVPForm: React.FC<RSVPFormProps> = ({ prefillName }) => {
  const [formData, setFormData] = useState({
    fullName: prefillName || '',
    attending: 'yes',
    wish: '',
  });

  React.useEffect(() => {
    if (prefillName) {
      setFormData(prev => ({ ...prev, fullName: prefillName }));
    }
  }, [prefillName]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await submitToGoogleSheet('rsvp', {
        fullName: formData.fullName,
        attending: formData.attending,
        wish: formData.wish,
        submittedAt: new Date().toISOString(),
      });

      setStatus('success');
      setFormData({ fullName: '', attending: 'yes', wish: '' });
    } catch (error) {
      console.error('Error sending RSVP to Google Sheets: ', error);
      setStatus('error');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 relative py-10">
      {/* Premium ambient backdrop & glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-radial from-brand-sakura/15 to-transparent rounded-full blur-[100px] pointer-events-none -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="glass p-6 sm:p-14 lg:p-16 rounded-[2rem] sm:rounded-[3rem] border border-brand-primary/40 shadow-[0_30px_60px_rgba(251,113,133,0.1)] relative overflow-hidden bg-brand-primary/60 backdrop-blur-3xl lg:flex items-center gap-16"
      >
        {/* Soft top border line */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-champagne via-brand-sakura-deep/80 to-brand-champagne" />

        {/* Left Side: Elegant Text */}
        <div className="lg:w-1/2 lg:pr-10 mb-12 lg:mb-0 relative text-center lg:text-left">
          <Sparkles className="absolute -top-6 -left-6 w-12 h-12 text-brand-sakura/30 animate-pulse" />

          <div className="inline-flex items-center justify-center lg:justify-start gap-4 mb-6">
            <span className="text-brand-sakura-deep uppercase tracking-[0.5em] text-[10px] sm:text-[11px] font-bold drop-shadow-sm">
              Kindly Respond
            </span>
            <div className="hidden lg:block w-16 h-[1px] bg-gradient-to-r from-brand-sakura-deep/60 to-transparent" />
          </div>

          <h2 className="text-4xl sm:text-6xl font-display text-brand-secondary tracking-tight leading-[1.1] mb-6 drop-shadow-sm">
            RSVP & <span className="italic font-light text-brand-sakura-deep">Wedding</span> Wishes
          </h2>

          <p className="text-brand-secondary/70 font-serif text-lg leading-relaxed mb-8">
            Your presence means the world to us. Please kindly let us know if you will be able to join our celebration.
          </p>

          <div className="pt-8 border-t border-brand-sakura/20 space-y-5">
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-sakura-deep mb-4">Contact for Inquiries</p>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 sm:gap-10 lg:gap-5">
              <div className="flex items-center gap-4 group/phone">
                <div className="w-10 h-10 rounded-full bg-brand-sakura/10 flex items-center justify-center text-brand-sakura-deep group-hover/phone:bg-brand-sakura-deep group-hover/phone:text-brand-primary transition-all duration-300">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-brand-secondary/50 font-bold">Chamasha</span>
                  <a href="tel:0743055740" className="text-lg font-sans font-semibold text-brand-secondary hover:text-brand-sakura-deep transition-colors tracking-wider">074 3055 740</a>
                </div>
              </div>
              <div className="flex items-center gap-4 group/phone">
                <div className="w-10 h-10 rounded-full bg-brand-sakura/10 flex items-center justify-center text-brand-sakura-deep group-hover/phone:bg-brand-sakura-deep group-hover/phone:text-brand-primary transition-all duration-300">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-brand-secondary/50 font-bold">Chathurya</span>
                  <a href="tel:0702613065" className="text-lg font-sans font-semibold text-brand-secondary hover:text-brand-sakura-deep transition-colors tracking-wider">070 2613 065</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block w-12 h-[1px] bg-brand-sakura/50 mt-10" />
        </div>

        {/* Right Side: Flowing Form */}
        <div className="lg:w-1/2 relative z-10">
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-16 px-8 bg-brand-primary/70 rounded-[2rem] border border-brand-primary shadow-xl"
              >
                <div className="w-24 h-24 bg-green-50/80 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner border border-green-100">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                </div>
                <h3 className="text-4xl font-display text-brand-secondary mb-4 tracking-tight drop-shadow-sm">With Gratitude</h3>
                <p className="text-brand-secondary/70 leading-relaxed font-serif text-lg mb-8">
                  Your response has been warmly received. We cannot wait to celebrate with you!
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-6 py-2 rounded-full border border-brand-sakura/30 text-brand-sakura-deep font-sans text-[10px] tracking-[0.2em] uppercase hover:bg-brand-sakura/10 transition-all duration-300 shadow-sm"
                >
                  Update Response
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-6 bg-brand-primary/40 p-8 sm:p-10 rounded-[2.5rem] border border-brand-primary/40 shadow-[0_15px_30px_rgba(0,0,0,0.05)]"
              >
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-brand-secondary/70 mb-3 ml-2">Full Name</label>
                  <input
                    required
                    type="text"
                    placeholder="E.g., John & Jane Doe"
                    className="w-full bg-brand-primary/80 px-6 py-4 rounded-full border border-brand-secondary/20 focus:ring-2 focus:ring-brand-sakura/30 focus:border-brand-sakura-deep/40 outline-none transition-all duration-300 font-serif italic text-lg shadow-inner placeholder:text-brand-secondary/40"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-brand-secondary/70 mb-3 ml-2">Will you attend?</label>
                  <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, attending: 'yes' })}
                      className={`py-3 px-4 rounded-full border font-sans text-[10px] uppercase tracking-widest transition-all duration-300 ${
                        formData.attending === 'yes' 
                        ? 'bg-brand-secondary text-brand-primary border-brand-secondary shadow-md' 
                        : 'bg-brand-primary/40 text-brand-secondary/60 border-brand-secondary/20 hover:border-brand-sakura/50'
                      }`}
                    >
                      Joyfully Attend
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, attending: 'no' })}
                      className={`py-3 px-4 rounded-full border font-sans text-[10px] uppercase tracking-widest transition-all duration-300 ${
                        formData.attending === 'no' 
                        ? 'bg-brand-secondary text-brand-primary border-brand-secondary shadow-md' 
                        : 'bg-brand-primary/40 text-brand-secondary/60 border-brand-secondary/20 hover:border-brand-sakura/50'
                      }`}
                    >
                      Regretfully Decline
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-brand-secondary/70 mb-3 ml-2">Your Wishes for the Couple</label>
                  <textarea
                    placeholder="Write a warm message or wish..."
                    className="w-full bg-brand-primary/80 px-6 py-4 rounded-[2rem] border border-brand-secondary/20 focus:ring-2 focus:ring-brand-sakura/30 focus:border-brand-sakura-deep/40 outline-none transition-all duration-300 h-28 resize-none font-serif italic text-lg shadow-inner placeholder:text-brand-secondary/40"
                    value={formData.wish}
                    onChange={(e) => setFormData({ ...formData, wish: e.target.value })}
                  />
                </div>

                <div className="pt-4">
                  <button
                    disabled={status === 'loading'}
                    type="submit"
                    className="w-full bg-brand-secondary text-brand-primary py-5 rounded-full font-sans tracking-[0.3em] font-bold text-[11px] uppercase hover:opacity-90 transition-all duration-300 shadow-[0_10px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.25)] active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-70"
                  >
                    {status === 'loading' ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      'Confirm Attendance'
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
