'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Mic, MessageSquare, User, Sparkles } from 'lucide-react';

// Pre-computed once at module load — never recalculated on render
const WAVE_HEIGHTS = Array.from({ length: 30 }, () => [
  0.2,
  Math.random() * 0.8 + 0.2,
  0.2,
]);

const AIExperience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-foreground/[0.01]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left Side: Content */}
          <div>
            <h2 className="text-sm font-bold tracking-[0.2em] text-luna-lavender uppercase mb-6">Interactive AI</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight text-foreground">
              A New Way to <br /> Interact with <span className="text-gradient">AI Guidance</span>
            </h3>
            <p className="text-lg text-foreground/60 mb-10 leading-relaxed font-medium">
              Experience LUNA&apos;s seamless integration of voice, emotion, and reasoning. It doesn&apos;t just process words; it understands context and your unique state of being.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'Voice First', desc: 'Natural voice conversation' },
                { title: 'Emotional IQ', desc: 'Real-time understanding' },
                { title: 'Context Aware', desc: 'Deep memory integration' },
                { title: 'Reasoning', desc: 'Transparent logic' }
              ].map((item) => (
                <div key={item.title} className="flex flex-col gap-2">
                   <div className="flex items-center gap-2 text-luna-purple">
                      <Sparkles size={14} />
                      <span className="text-xs font-bold uppercase tracking-wider">{item.title}</span>
                   </div>
                   <p className="text-sm text-foreground/50 font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Visual Chat Mockup */}
          <div className="relative">
            {/* The main chat container */}
            <div className="glass rounded-[3rem] p-1 border-foreground/5 shadow-2xl relative overflow-hidden transition-all duration-500">
              <div className="bg-[var(--card-bg)] rounded-[2.8rem] p-8 md:p-10 relative overflow-hidden transition-colors duration-500">
                {/* Background image used as a subtle texture */}
                <div className="absolute top-0 right-0 w-full h-full opacity-[0.05] dark:opacity-30 -z-0">
                  <Image 
                    src="/ai-experience.png" 
                    alt="AI Experience Texture" 
                    fill
                    className="object-cover grayscale mix-blend-overlay"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[var(--card-bg)] via-[var(--card-bg)]/40 to-[var(--card-bg)]" />
                </div>

                <div className="relative z-10">
                  {/* Chat Header */}
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-luna-purple to-luna-pink flex items-center justify-center shadow-lg shadow-luna-purple/20">
                        <Sparkles size={20} className="text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground transition-colors">LUNA</h4>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                          <p className="text-[10px] text-foreground/40 uppercase tracking-widest font-bold">Active Session</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Chat Content */}
                  <div className="space-y-8 mb-12">
                    <motion.div 
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-4 justify-end"
                    >
                      <div className="bg-foreground/5 border border-foreground/10 rounded-2xl p-5 max-w-[85%] backdrop-blur-md">
                        <p className="text-sm text-foreground/80 leading-relaxed font-medium">I&apos;m feeling a bit overwhelmed with the new project launch. I&apos;m not sure if my strategy is balanced enough.</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-full bg-luna-purple flex items-center justify-center shrink-0 shadow-lg shadow-luna-purple/30">
                        <Sparkles size={16} className="text-white" />
                      </div>
                      <div className="bg-luna-purple/10 border border-luna-purple/20 rounded-2xl p-5 max-w-[85%] backdrop-blur-md">
                        <p className="text-sm text-foreground dark:text-white leading-relaxed font-medium">I hear you. Looking at your energy trends, you&apos;ve been in high-focus mode for 4 days. Let&apos;s look at your strategy through Mirror Mode to see where we can create more balance.</p>
                      </div>
                    </motion.div>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 h-16 mb-8">
                    {WAVE_HEIGHTS.map((scales, i) => (
                      <motion.div
                        key={i}
                        animate={{ scaleY: scales }}
                        transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.04, ease: 'easeInOut' }}
                        style={{ originY: 1 }}
                        className="w-1 h-12 rounded-full bg-gradient-to-t from-luna-purple to-luna-pink will-change-transform"
                      />
                    ))}
                  </div>

                  {/* Input Mockup */}
                  <div className="w-full bg-foreground/5 border border-foreground/10 rounded-2xl py-4 px-6 flex items-center justify-between backdrop-blur-md">
                    <span className="text-foreground/30 text-sm font-medium">Listening for your response...</span>
                    <button className="w-12 h-12 rounded-full bg-luna-purple flex items-center justify-center text-white shadow-lg shadow-luna-purple/40 hover:scale-105 transition-transform">
                      <Mic size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Glows */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-luna-pink/10 blur-[100px] rounded-full -z-10" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-luna-purple/10 blur-[100px] rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIExperience;
