'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mic, Play, ShieldCheck, Sparkles, Heart } from 'lucide-react';
import { useAuthModal } from '@/context/AuthModalContext';

const Hero = () => {
  const { openLogin } = useAuthModal();
  return (
    <section className="relative min-h-screen pt-24 pb-20 overflow-hidden transition-colors duration-500 flex items-center">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-luna-purple/10 blur-[150px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-luna-pink/5 blur-[120px] rounded-full -z-10" />

      {/* Scattered Stars */}
      <div className="absolute top-[15%] left-[8%] w-1 h-1 bg-foreground/40 rounded-full animate-pulse" />
      <div className="absolute top-[25%] left-[15%] w-0.5 h-0.5 bg-foreground/30 rounded-full animate-pulse [animation-delay:0.5s]" />
      <div className="absolute top-[10%] right-[25%] w-1 h-1 bg-luna-lavender/50 rounded-full animate-pulse [animation-delay:1s]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center">
          
          {/* ===== LEFT SIDE — Text Content (5 Columns) ===== */}
          <div className="lg:col-span-5 flex flex-col justify-center z-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-luna-purple/10 border border-luna-purple/20 mb-6">
                <Sparkles size={12} className="text-luna-purple" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-luna-purple">Personalized AI Intelligence</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold leading-[1.05] mb-8 text-text-primary tracking-tight">
                AI Guidance That{' '}
                <span className="text-gradient">Understands You</span>
              </h1>

              <p className="text-base sm:text-lg text-text-secondary mb-10 max-w-lg leading-relaxed font-medium">
                LUNA is your emotionally intelligent AI partner that understands your mind, energy, and goals to help you navigate life with clarity.
              </p>

              <div className="flex flex-col sm:flex-row gap-5 mb-12">
                <button 
                  onClick={openLogin}
                  className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-luna-purple text-white font-bold text-sm hover:scale-[1.05] transition-all active:scale-95 shadow-2xl shadow-luna-purple/30"
                >
                  Start Voice Session
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <Mic size={14} />
                  </div>
                </button>
                <button className="flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-foreground/10 text-text-primary font-bold text-sm hover:bg-foreground/5 transition-all hover:scale-[1.05] active:scale-95 backdrop-blur-sm">
                  View Demo
                  <Play size={12} fill="currentColor" />
                </button>
              </div>

              <motion.div 
                className="flex flex-wrap items-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {/* Secure */}
                <div className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-foreground/[0.04] border border-foreground/10 hover:border-luna-lavender/40 hover:bg-luna-lavender/5 transition-all duration-300 cursor-default">
                  <div className="w-5 h-5 rounded-full bg-luna-lavender/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ShieldCheck size={11} className="text-luna-lavender" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted group-hover:text-luna-lavender transition-colors">Secure</span>
                </div>

                {/* Divider dot */}
                <div className="w-1 h-1 rounded-full bg-foreground/20" />

                {/* Empathetic */}
                <div className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-foreground/[0.04] border border-foreground/10 hover:border-luna-pink/40 hover:bg-luna-pink/5 transition-all duration-300 cursor-default">
                  <div className="w-5 h-5 rounded-full bg-luna-pink/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Heart size={11} className="text-luna-pink" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted group-hover:text-luna-pink transition-colors">Empathetic</span>
                </div>

                {/* Divider dot */}
                <div className="w-1 h-1 rounded-full bg-foreground/20" />

                {/* Private */}
                <div className="group flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-foreground/[0.04] border border-foreground/10 hover:border-luna-purple/40 hover:bg-luna-purple/5 transition-all duration-300 cursor-default">
                  <div className="w-5 h-5 rounded-full bg-luna-purple/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Sparkles size={11} className="text-luna-purple" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-text-muted group-hover:text-luna-purple transition-colors">Always Private</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* ===== RIGHT SIDE — Hero Visual (7 Columns) ===== */}
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 100 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative lg:translate-x-12"
            >
              {/* Main Image */}
              <Image 
                src="/hero-section.png" 
                alt="LUNA AI Visual" 
                width={800}
                height={600}
                priority
                className="w-full h-auto object-contain drop-shadow-[0_0_100px_rgba(124,92,255,0.2)]"
                draggable={false}
              />
              
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
