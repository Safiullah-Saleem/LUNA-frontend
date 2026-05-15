'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowUpRight, 
  Clock, 
  Activity, 
  Brain, 
  TrendingUp,
  Zap,
  Target
} from 'lucide-react';

interface HomeViewProps {
  user: any;
  setActiveTab: (tab: string) => void;
  activeMode: 'clarity' | 'mirror';
}

const HomeView = ({ user, setActiveTab, activeMode }: HomeViewProps) => {
  return (
    <div className="space-y-10 pb-20">
      {/* Welcome Hero */}
      <div className="relative overflow-hidden rounded-[3.5rem] bg-[#0A0C16] p-12 text-white border border-white/5">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-luna-purple/20 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="flex items-center gap-3 bg-white/5 w-fit px-4 py-2 rounded-full border border-white/5">
            <Sparkles size={16} className="text-luna-purple" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Good Morning, {user?.name || 'Explorer'}</span>
          </div>
          
          <h1 className="text-5xl font-black tracking-tighter leading-[0.95]">
            Ready to decode your <span className="text-luna-purple">Subconscious?</span>
          </h1>
          
          <p className="text-lg text-white/40 font-medium leading-relaxed">
            Your energy levels are peaking. This is the perfect window for high-level strategy and deep creative thinking.
          </p>

          <div className="flex gap-4 pt-4">
            <button 
              onClick={() => setActiveTab('Sessions')}
              className="px-8 py-4 rounded-[1.5rem] bg-gradient-to-r from-luna-purple to-indigo-600 font-bold text-sm shadow-xl shadow-luna-purple/20 hover:scale-[1.02] transition-transform active:scale-[0.98]"
            >
              Start New Session
            </button>
            <button 
              onClick={() => setActiveTab('Intelligence')}
              className="px-8 py-4 rounded-[1.5rem] bg-white/5 border border-white/10 font-bold text-sm hover:bg-white/10 transition-colors"
            >
              View Daily Brief
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Energy Alignment', value: '84%', icon: <Zap />, color: 'text-yellow-400' },
          { label: 'Focus Score', value: '72/100', icon: <Target />, color: 'text-luna-purple' },
          { label: 'Daily Momentum', value: '+12%', icon: <TrendingUp />, color: 'text-green-400' },
          { label: 'Session Depth', value: 'Deep', icon: <Brain />, color: 'text-luna-pink' }
        ].map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-foreground/[0.02] dark:bg-foreground/5 p-8 rounded-[2.5rem] border border-foreground/5 space-y-4"
          >
            <div className={`w-12 h-12 rounded-2xl bg-foreground/[0.03] flex items-center justify-center ${stat.color} shadow-sm`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-xs font-bold text-text-muted uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-2xl font-black text-text-primary mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Sessions & Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-10 border border-foreground/5">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-xl font-bold text-text-primary">Recent Sessions</h3>
            <button className="text-xs font-bold text-luna-purple hover:underline">View All History</button>
          </div>
          
          <div className="space-y-6">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center gap-6 p-6 rounded-3xl bg-foreground/[0.01] border border-foreground/5 hover:border-luna-purple/30 transition-all group cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-luna-purple/10 flex items-center justify-center text-luna-purple group-hover:scale-110 transition-transform">
                  <Clock size={20} />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-text-primary">Evening Reflection</h4>
                  <p className="text-[10px] text-text-muted font-bold uppercase tracking-widest mt-1">May 14 • 12 mins • {activeMode === 'clarity' ? 'Clarity' : 'Mirror'}</p>
                </div>
                <ArrowUpRight size={20} className="text-text-muted group-hover:text-luna-purple transition-colors" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-600/10 to-luna-purple/5 rounded-[3rem] p-10 border border-luna-purple/10 flex flex-col items-center text-center justify-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-luna-purple/20 flex items-center justify-center text-luna-purple animate-pulse">
            <Activity size={32} />
          </div>
          <h3 className="text-2xl font-bold text-text-primary">Live Insights</h3>
          <p className="text-sm text-text-muted leading-relaxed font-medium">
            Your vocal patterns show high confidence today. Perfect for high-stakes decisions.
          </p>
          <button className="px-8 py-3 rounded-2xl bg-luna-purple/10 text-luna-purple font-bold text-xs uppercase tracking-widest hover:bg-luna-purple/20 transition-all">
            Deep Analysis
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomeView;
