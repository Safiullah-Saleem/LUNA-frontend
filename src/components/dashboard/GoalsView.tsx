'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  TrendingUp, 
  CheckCircle2, 
  Plus, 
  Star, 
  Zap, 
  Clock, 
  ArrowUpRight,
  MoreHorizontal
} from 'lucide-react';

const GoalsView = () => {
  const goalCategories = [
    { name: 'Professional', count: 4, progress: 75, color: 'text-luna-purple', bg: 'bg-luna-purple/10' },
    { name: 'Personal', count: 3, progress: 45, color: 'text-luna-pink', bg: 'bg-luna-pink/10' },
    { name: 'Self-Growth', count: 5, progress: 90, color: 'text-luna-lavender', bg: 'bg-luna-lavender/10' },
  ];

  const activeGoals = [
    { 
      title: 'Complete Product Strategy', 
      category: 'Professional', 
      deadline: '2 days left', 
      progress: 85,
      alignment: 'High',
      icon: <Target size={18} />
    },
    { 
      title: 'Daily Meditation Practice', 
      category: 'Self-Growth', 
      deadline: 'Ongoing', 
      progress: 95,
      alignment: 'Perfect',
      icon: <Zap size={18} />
    },
    { 
      title: 'Hiring Lead Designer', 
      category: 'Professional', 
      deadline: '1 week left', 
      progress: 30,
      alignment: 'Medium',
      icon: <Star size={18} />
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-1">Your Vision 🎯</h2>
          <p className="text-text-muted font-medium text-sm">Align your daily actions with your long-term ambitions.</p>
        </div>
        <button className="flex items-center gap-3 px-8 py-4 rounded-[1.5rem] bg-gradient-to-r from-luna-purple to-indigo-600 text-white font-bold text-sm shadow-xl shadow-luna-purple/20 hover:scale-[1.05] transition-all active:scale-95 group">
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:rotate-90 transition-transform">
            <Plus size={16} />
          </div>
          Create New Goal
        </button>
      </div>

      {/* Category Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {goalCategories.map((cat, i) => (
          <motion.div 
            key={cat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[2.5rem] p-8 border border-foreground/5 relative overflow-hidden group hover:shadow-xl transition-all"
          >
            <div className="flex justify-between items-center mb-6">
              <div className={`w-12 h-12 rounded-2xl ${cat.bg} ${cat.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Target size={24} />
              </div>
              <span className={`text-xs font-bold ${cat.color} bg-white/5 px-3 py-1 rounded-full border border-white/5`}>
                {cat.count} Active
              </span>
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-1">{cat.name}</h3>
            <p className="text-xs text-text-muted mb-6 uppercase tracking-widest font-bold">Overall Progress</p>
            
            <div className="relative h-2 w-full bg-foreground/5 rounded-full overflow-hidden mb-2">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${cat.progress}%` }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className={`absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-luna-purple to-indigo-600`}
              />
            </div>
            <div className="flex justify-between text-[10px] font-bold text-text-muted uppercase tracking-widest">
              <span>Progress</span>
              <span className="text-text-primary">{cat.progress}%</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Active Goals Table/List */}
      <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-10 border border-foreground/5 shadow-sm">
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-xl font-bold text-text-primary">Current Ambitions</h3>
          <div className="flex gap-2">
             <button className="px-4 py-2 rounded-xl bg-foreground/5 text-[10px] font-bold text-text-muted uppercase tracking-widest hover:bg-foreground/10 transition-all">All</button>
             <button className="px-4 py-2 rounded-xl text-[10px] font-bold text-text-muted uppercase tracking-widest hover:bg-foreground/5 transition-all">Pending</button>
             <button className="px-4 py-2 rounded-xl text-[10px] font-bold text-text-muted uppercase tracking-widest hover:bg-foreground/5 transition-all">Archived</button>
          </div>
        </div>

        <div className="space-y-6">
          {activeGoals.map((goal, i) => (
            <motion.div 
              key={goal.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex flex-col md:flex-row items-start md:items-center gap-6 p-6 rounded-3xl bg-foreground/[0.01] dark:bg-white/[0.02] border border-foreground/5 hover:border-luna-purple/30 transition-all group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-luna-purple/10 text-luna-purple flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                {goal.icon}
              </div>
              
              <div className="flex-1 space-y-1">
                <h4 className="text-base font-bold text-text-primary group-hover:text-luna-purple transition-colors">{goal.title}</h4>
                <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-text-muted">
                  <span className="flex items-center gap-1.5"><Clock size={12} /> {goal.deadline}</span>
                  <span className="flex items-center gap-1.5"><TrendingUp size={12} /> {goal.alignment} Alignment</span>
                </div>
              </div>

              <div className="w-full md:w-48 space-y-2">
                 <div className="flex justify-between text-[10px] font-bold text-text-muted uppercase tracking-widest mb-1">
                    <span>In Progress</span>
                    <span className="text-text-primary">{goal.progress}%</span>
                 </div>
                 <div className="h-1.5 w-full bg-foreground/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${goal.progress}%` }}
                      transition={{ duration: 1, delay: 0.8 + i * 0.1 }}
                      className="h-full bg-luna-purple/60 rounded-full"
                    />
                 </div>
              </div>

              <button className="p-3 rounded-xl hover:bg-foreground/5 text-text-muted transition-colors ml-auto md:ml-0">
                <MoreHorizontal size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GoalsView;
