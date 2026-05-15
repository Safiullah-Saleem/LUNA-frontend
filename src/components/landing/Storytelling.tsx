'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Storytelling = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-foreground/[0.01]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Side: Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative order-2 lg:order-1"
          >
            {/* Main Visual Container */}
            <div className="relative aspect-[4/5] md:aspect-square rounded-[3rem] overflow-hidden shadow-2xl border border-foreground/5 group">
              <Image 
                src="/story-visual.png" 
                alt="Emotional Connection" 
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luna-navy via-transparent to-transparent opacity-60" />
              
              {/* Subtle floating glow overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-luna-purple/20 via-transparent to-luna-pink/10 pointer-events-none" />
            </div>

            {/* Floating Quote Card - More professional than putting it inside the image */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-10 -right-4 md:-right-10 glass p-8 rounded-3xl max-w-xs md:max-w-sm border-white/10 shadow-2xl backdrop-blur-3xl z-20"
            >
              <Quote className="text-luna-lavender mb-4 opacity-50" size={32} />
              <p className="text-lg md:text-xl font-bold italic text-foreground leading-tight mb-4">
                &quot;The future isn&apos;t about faster processing, it&apos;s about deeper understanding.&quot;
              </p>
              <div className="flex items-center gap-3">
                 <div className="w-8 h-px bg-luna-purple" />
                 <span className="text-[10px] uppercase tracking-widest font-bold text-foreground/40">Our Philosophy</span>
              </div>
            </motion.div>

            {/* Decorative Orbs */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-luna-pink/10 blur-[80px] rounded-full -z-10" />
          </motion.div>

          {/* Right Side: Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-sm font-bold tracking-[0.2em] text-luna-lavender uppercase mb-8">The Emotional Shift</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-10 leading-[1.1] text-foreground tracking-tight">
              Why LUNA <br /> Feels Different
            </h3>

            <div className="space-y-10">
              {[
                {
                  title: 'Beyond Productivity',
                  dot: 'bg-luna-purple',
                  desc: "Most AIs focus on efficiency—getting things done faster. LUNA focuses on efficacy—making sure you're doing the right things for your unique state of mind and energy."
                },
                {
                  title: 'Timing is Everything',
                  dot: 'bg-luna-lavender',
                  desc: "LUNA understands that a good decision at the wrong time is still a bad decision. It tracks your patterns to recommend the perfect moments for focus, creativity, and rest."
                },
                {
                  title: 'A Mirror for Your Mind',
                  dot: 'bg-luna-pink',
                  desc: "By visualizing your reasoning and emotional trends, LUNA acts as a mirror, helping you see yourself more clearly and make decisions with unprecedented confidence."
                }
              ].map((item) => (
                <div key={item.title}>
                  <h4 className="text-xl font-bold mb-3 flex items-center gap-3 text-foreground">
                    <div className={`w-2 h-2 rounded-full ${item.dot}`} />
                    {item.title}
                  </h4>
                  <p className="text-foreground/60 leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Storytelling;
