import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, MapPin, Heart } from 'lucide-react';

interface GuestWelcomeProps {
  guestTitle?: string;
  guestName: string;
  tableNum?: string;
}

export const GuestWelcome: React.FC<GuestWelcomeProps> = ({ guestTitle, guestName, tableNum }) => {
  if (!guestName) return null;

  return (
    <div className="relative py-20 px-6 overflow-hidden">
      {/* Decorative background splashes */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-splash pointer-events-none opacity-30 mix-blend-multiply z-0" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-splash pointer-events-none opacity-20 scale-x-[-1] mix-blend-multiply z-0" />
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-10"
        >
          <div className="inline-flex flex-col items-center gap-4">
             <div className="flex items-center gap-3">
                <div className="w-10 h-[1px] bg-brand-sakura-deep/40" />
                <Heart className="w-4 h-4 text-brand-sakura-deep fill-brand-sakura/20" />
                <div className="w-10 h-[1px] bg-brand-sakura-deep/40" />
             </div>
             <p className="text-brand-sakura-deep uppercase tracking-[0.4em] text-[11px] font-bold">A Special Guest</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl sm:text-6xl font-display text-brand-secondary tracking-tight">
              Cordially <span className="italic font-light text-brand-sakura-deep">Invite</span> You
            </h2>
            <div className="relative inline-block">
               <h3 className="text-4xl sm:text-[4rem] font-display text-brand-sakura-deep drop-shadow-sm leading-tight px-8">
                 <span className="text-2xl sm:text-4xl italic text-brand-secondary/60 mr-4">{guestTitle}</span>
                 {guestName}
               </h3>
               {/* Underline decoration */}
               <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[80%] h-1 bg-gradient-to-r from-transparent via-brand-sakura/60 to-transparent" />
            </div>
          </div>

          <p className="text-brand-secondary/70 font-serif text-lg sm:text-xl italic max-w-2xl mx-auto leading-relaxed">
            "Your presence will add a special touch of joy and warmth to our celebration. We look forward to sharing these precious moments with you."
          </p>

          {tableNum && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-12 inline-block"
            >
              <div className="bg-white/40 backdrop-blur-xl border border-brand-sakura/30 rounded-[2rem] p-8 sm:p-10 shadow-[0_20px_40px_rgba(251,113,133,0.1)] relative group">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-secondary text-brand-primary text-[10px] uppercase tracking-[0.3em] font-bold rounded-full shadow-lg">
                  Reserved Table
                </div>
                
                <div className="flex flex-col items-center">
                  <div className="text-[10px] uppercase tracking-widest text-brand-secondary/40 font-bold mb-4">You are seated at</div>
                  <div className="flex items-center gap-6">
                    <MapPin className="w-8 h-8 text-brand-sakura-deep animate-bounce" />
                    <div className="text-6xl sm:text-8xl font-display text-brand-secondary tracking-tighter">
                      {tableNum}
                    </div>
                  </div>
                  <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-brand-sakura/20 to-transparent mt-6" />
                </div>
              </div>
            </motion.div>
          )}

          <div className="pt-10 flex justify-center">
             <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-brand-sakura-deep/30 to-transparent" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
