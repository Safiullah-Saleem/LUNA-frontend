'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Mic, Heart, Zap, Shield, Search, 
  History, BarChart3, Target
} from 'lucide-react';

const features = [
  {
    title: 'Voice First Experience',
    desc: 'Talk naturally. LUNA listens, understands, and guides in real-time.',
    icon: <Mic size={24} className="text-luna-purple" />,
    bgColor: 'bg-luna-purple/20',
  },
  {
    title: 'Emotional Intelligence',
    desc: 'Deeply understands your emotions, stress levels, and inner state.',
    icon: <Heart size={24} className="text-luna-pink" />,
    bgColor: 'bg-luna-pink/20',
  },
  {
    title: 'Clarity Mode',
    desc: 'Simple, clear, actionable guidance for your everyday decisions.',
    icon: <Zap size={24} className="text-luna-lavender" />,
    bgColor: 'bg-luna-lavender/20',
  },
  {
    title: 'Mirror Mode',
    desc: 'Deep reasoning with transparent AI thinking and data signals.',
    icon: <Shield size={24} className="text-luna-purple dark:text-white" />,
    bgColor: 'bg-luna-purple/10 dark:bg-white/20',
  },
  {
    title: 'Personalized Insights',
    desc: 'Insights tailored specifically to your goals and lifestyle.',
    icon: <Search size={24} className="text-luna-purple" />,
    bgColor: 'bg-luna-purple/20',
  },
  {
    title: 'Session History',
    desc: 'Review past sessions and track your growth over time.',
    icon: <History size={24} className="text-luna-pink" />,
    bgColor: 'bg-luna-pink/20',
  },
  {
    title: 'Energy Tracking',
    desc: 'Track your energy peaks and mood for better alignment.',
    icon: <BarChart3 size={24} className="text-luna-lavender" />,
    bgColor: 'bg-luna-lavender/20',
  },
  {
    title: 'Goal Alignment',
    desc: 'Stay aligned with your long-term goals and personal vision.',
    icon: <Target size={24} className="text-luna-purple dark:text-white" />,
    bgColor: 'bg-luna-purple/10 dark:bg-white/20',
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Abstract Background Image */}
      <div className="absolute left-0 top-0 w-full h-full -z-10">
        <img 
          src="/features-visual.png" 
          alt="" 
          className="w-full h-full object-cover opacity-[0.03] dark:opacity-10 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-sm font-bold tracking-[0.2em] text-luna-lavender uppercase mb-4">Core Features</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
            Everything You Need <br /> for <span className="text-gradient">Clarity & Growth</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              whileHover={{ y: -8 }}
              className="p-10 rounded-[2.5rem] glass border-foreground/5 hover:border-luna-purple/30 transition-all duration-300 group backdrop-blur-3xl shadow-sm hover:shadow-xl"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-black/5`}>
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold mb-4 text-foreground tracking-tight">{feature.title}</h4>
              <p className="text-sm text-foreground/50 leading-relaxed font-medium">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
