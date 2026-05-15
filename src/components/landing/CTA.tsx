'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Moon, ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass rounded-[4rem] p-12 md:p-24 relative overflow-hidden border-white/10 text-center">
           {/* Background Moon */}
           <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-luna-purple/10 blur-[150px] rounded-full -z-10" />
           
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="relative z-10"
           >
             <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-luna-purple to-luna-pink flex items-center justify-center mx-auto mb-10 glow-purple">
                <Moon size={40} className="text-white fill-white" />
             </div>
             <h2 className="text-4xl md:text-6xl font-bold mb-8 max-w-3xl mx-auto leading-tight">
               Your best decisions begin with <span className="text-gradient">understanding yourself.</span>
             </h2>
             <p className="text-xl text-white/60 mb-12 max-w-xl mx-auto">
               Join the future of emotionally intelligent AI and start your journey toward clarity today.
             </p>
             
             <div className="flex flex-col sm:flex-row gap-6 justify-center">
               <button className="px-10 py-5 rounded-2xl bg-luna-purple text-white font-bold text-lg hover:bg-luna-purple/90 transition-all hover:scale-105 active:scale-95 glow-purple">
                 Start Your Journey
               </button>
               <button className="flex items-center justify-center gap-3 px-10 py-5 rounded-2xl glass text-white font-bold text-lg hover:bg-white/10 transition-all hover:scale-105 active:scale-95 border-white/20">
                 Experience LUNA
                 <ArrowRight size={20} />
               </button>
             </div>
           </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
