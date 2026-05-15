'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Brain, 
  Zap, 
  Activity, 
  Sparkles, 
  ArrowUpRight, 
  ChevronRight,
  Info,
  LineChart as LineIcon
} from 'lucide-react';

const InsightsView = () => {
  const insights = [
    { title: 'Peak Creativity', desc: 'Your creative output is 25% higher during follicular phase day 6-10.', score: '+25%', icon: <Sparkles size={18} /> },
    { title: 'Stress Response', desc: 'Delegation reduces your heart rate variability by 15% on average.', score: '-15%', icon: <Activity size={18} /> },
    { title: 'Focus Windows', desc: '10:00 AM - 12:00 PM is your optimal window for high-stakes decisions.', score: '92%', icon: <Brain size={18} /> },
  ];

  return (
    <div className="space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-1">Intelligence Patterns 🧠</h2>
          <p className="text-text-muted font-medium text-sm text-balance">LUNA has decoded 12 distinct patterns from your recent sessions.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-5 py-2.5 rounded-xl bg-foreground/5 text-xs font-bold text-text-primary hover:bg-foreground/10 transition-all">Weekly</button>
          <button className="px-5 py-2.5 rounded-xl bg-luna-purple text-xs font-bold text-white shadow-lg shadow-luna-purple/20">Monthly</button>
        </div>
      </div>

      {/* Main Pattern Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Large Energy Trend Chart */}
        <div className="lg:col-span-2 bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-10 border border-foreground/5 relative overflow-hidden group">
           <div className="flex justify-between items-center mb-10">
             <div>
               <h3 className="text-xl font-bold text-text-primary">Energy & Mood Correlation</h3>
               <p className="text-xs text-text-muted mt-1 uppercase tracking-widest font-bold">Past 30 Days Analysis</p>
             </div>
             <div className="w-12 h-12 rounded-2xl bg-luna-purple/10 flex items-center justify-center text-luna-purple">
               <LineIcon size={24} />
             </div>
           </div>
           
           {/* Placeholder for high-end chart visualizer */}
           <div className="h-64 w-full flex items-end gap-2 relative">
             <div className="absolute inset-0 bg-gradient-to-t from-luna-purple/5 to-transparent pointer-events-none" />
             {[40, 60, 45, 80, 55, 90, 75, 85, 60, 70, 95, 80].map((h, i) => (
               <motion.div 
                 key={i}
                 initial={{ height: 0 }}
                 animate={{ height: `${h}%` }}
                 transition={{ duration: 1.5, delay: i * 0.05 }}
                 className={`flex-1 rounded-t-xl transition-all duration-500 ${i === 10 ? 'bg-luna-purple shadow-[0_0_20px_rgba(139,92,246,0.3)]' : 'bg-luna-purple/20 group-hover:bg-luna-purple/30'}`}
               />
             ))}
           </div>
           
           <div className="flex justify-between mt-6 text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">
             <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span>
           </div>
        </div>

        {/* Actionable Recommendations */}
        <div className="bg-gradient-to-br from-[#0A0C16] to-[#1A1C26] rounded-[3rem] p-10 border border-white/5 text-white flex flex-col">
           <div className="flex items-center gap-3 mb-8">
             <Zap size={20} className="text-luna-purple" />
             <h3 className="text-sm font-bold uppercase tracking-widest">Active Insight</h3>
           </div>
           
           <div className="flex-1 space-y-6">
              <p className="text-2xl font-black tracking-tight leading-tight">
                Your <span className="text-luna-purple">Flow State</span> is most vulnerable on Wednesdays.
              </p>
              <p className="text-sm text-white/40 leading-relaxed">
                Biometric data shows a 30% spike in cortisol during mid-week syncs. LUNA suggests moving heavy technical work to Monday afternoons.
              </p>
           </div>
           
           <button className="w-full mt-10 py-4 rounded-2xl bg-white/5 border border-white/10 font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2">
             Adjust Schedule <ArrowUpRight size={14} />
           </button>
        </div>
      </div>

      {/* Discovery Feed */}
      <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-10 border border-foreground/5">
        <h3 className="text-xl font-bold text-text-primary mb-10">LUNA Discoveries</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {insights.map((insight, i) => (
            <motion.div 
              key={insight.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="p-6 rounded-[2rem] bg-foreground/[0.01] border border-foreground/5 hover:border-luna-purple/30 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-10 h-10 rounded-xl bg-luna-purple/10 flex items-center justify-center text-luna-purple group-hover:scale-110 transition-transform">
                  {insight.icon}
                </div>
                <span className="text-xl font-black text-text-primary">{insight.score}</span>
              </div>
              <h4 className="text-base font-bold text-text-primary mb-2">{insight.title}</h4>
              <p className="text-[11px] text-text-muted leading-relaxed font-medium">{insight.desc}</p>
              <div className="mt-6 pt-6 border-t border-foreground/5 flex items-center justify-between">
                <button className="text-[10px] font-bold text-text-muted uppercase tracking-widest hover:text-luna-purple transition-all flex items-center gap-1">
                  Learn More <ChevronRight size={12} />
                </button>
                <Info size={14} className="text-text-muted/40" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InsightsView;
