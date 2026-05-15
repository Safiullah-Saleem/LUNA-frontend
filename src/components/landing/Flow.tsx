'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mic, ArrowRight, Zap, Target, Sparkles, CheckCircle } from 'lucide-react';

const Flow = () => {
  const steps = [
    {
      id: 'voice',
      title: 'You Speak',
      desc: 'Share your thoughts, challenges, or decisions.',
      icon: <Mic size={28} className="text-luna-purple" />,
      color: 'from-luna-purple/10 to-transparent',
    },
    {
      id: 'cyclic',
      title: 'Cyclic Intelligence',
      desc: 'Understands your cycle, energy, and patterns.',
      icon: <Zap size={28} className="text-luna-lavender" />,
      color: 'from-luna-lavender/10 to-transparent',
    },
    {
      id: 'strategist',
      title: 'Strategist',
      desc: 'Evaluates deeply and recommends the best path.',
      icon: <Target size={28} className="text-luna-pink" />,
      color: 'from-luna-pink/10 to-transparent',
    },
    {
      id: 'orchestrator',
      title: 'Orchestrator',
      desc: 'Delivers clarity with beautiful, structured responses.',
      icon: <Sparkles size={28} className="text-luna-purple" />,
      color: 'from-luna-purple/10 to-transparent',
    },
    {
      id: 'clarity',
      title: 'You Get Clarity',
      desc: 'Simple answers or deep reasoning via Mirror Mode.',
      icon: <CheckCircle size={28} className="text-green-400" />,
      color: 'from-green-400/10 to-transparent',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-foreground/[0.01]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-sm font-bold tracking-[0.2em] text-luna-lavender uppercase mb-4">How LUNA Works</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight mb-6">Powerful Guidance System</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-luna-purple to-luna-pink mx-auto rounded-full" />
        </div>

        <div className="relative">
          {/* Connection Line (Desktop) */}
          <div className="absolute top-[4.5rem] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-foreground/10 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="relative group flex flex-col items-center"
              >
                {/* Step Number Badge */}
                <div className="absolute -top-4 -left-2 w-8 h-8 rounded-full glass border-foreground/10 flex items-center justify-center text-[10px] font-bold text-text-muted z-20">
                  0{index + 1}
                </div>

                <div className={`p-10 rounded-[3rem] glass border-foreground/5 bg-gradient-to-br ${step.color} hover:border-foreground/10 transition-all duration-500 h-full flex flex-col items-center text-center shadow-xl group-hover:shadow-2xl`}>
                  <div className="w-20 h-20 rounded-[2rem] glass flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 shadow-lg shadow-black/5">
                    {step.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-4 text-text-primary tracking-tight">{step.title}</h4>
                  <p className="text-sm text-text-tertiary leading-relaxed font-medium">{step.desc}</p>
                </div>
                
                {/* Connecting Arrow for mobile/tablet */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-6 lg:hidden">
                    <ArrowRight className="text-foreground/20 rotate-90 md:rotate-0" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Flow;
