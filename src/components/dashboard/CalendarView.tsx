'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Mic, 
  Zap, 
  Target,
  Sparkles,
  MoreVertical
} from 'lucide-react';

const CalendarView = () => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthDays = Array.from({ length: 31 }, (_, i) => i + 1);
  
  const events = [
    { day: 14, type: 'session', title: 'Strategy Sync', time: '10:00 AM', color: 'bg-luna-purple' },
    { day: 14, type: 'focus', title: 'Deep Work', time: '2:00 PM', color: 'bg-indigo-500' },
    { day: 15, type: 'session', title: 'Emotional Audit', time: '11:30 AM', color: 'bg-luna-pink' },
    { day: 17, type: 'goal', title: 'Milestone Review', time: '4:00 PM', color: 'bg-luna-lavender' },
  ];

  const getEventsForDay = (day: number) => events.filter(e => e.day === day);

  return (
    <div className="space-y-8 pb-12">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h2 className="text-3xl font-bold text-text-primary mb-1">Schedule 📅</h2>
          <p className="text-text-muted font-medium text-sm">Organize your time around your energy peaks.</p>
        </div>
        
        <div className="flex items-center gap-4 bg-foreground/[0.03] dark:bg-foreground/5 p-2 rounded-2xl border border-foreground/5">
          <button className="p-2 rounded-xl hover:bg-foreground/5 text-text-muted transition-colors"><ChevronLeft size={18} /></button>
          <span className="text-sm font-bold text-text-primary uppercase tracking-widest px-4">May 2026</span>
          <button className="p-2 rounded-xl hover:bg-foreground/5 text-text-muted transition-colors"><ChevronRight size={18} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Calendar Grid */}
        <div className="lg:col-span-8 bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-8 border border-foreground/5 shadow-sm">
          <div className="grid grid-cols-7 gap-1 mb-8">
            {days.map(day => (
              <div key={day} className="text-center py-2 text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">{day}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square opacity-20" />
            ))}
            
            {monthDays.map(day => {
              const dayEvents = getEventsForDay(day);
              const isToday = day === 15;
              
              return (
                <motion.div 
                  key={day}
                  whileHover={{ scale: 1.02 }}
                  className={`aspect-square rounded-2xl p-2 border flex flex-col items-center justify-start transition-all relative cursor-pointer ${
                    isToday 
                      ? 'bg-luna-purple/10 border-luna-purple/30 ring-1 ring-luna-purple/20' 
                      : 'bg-foreground/[0.01] border-foreground/5 hover:border-foreground/10'
                  }`}
                >
                  <span className={`text-xs font-bold ${isToday ? 'text-luna-purple' : 'text-text-primary/60'}`}>{day}</span>
                  <div className="flex flex-wrap justify-center gap-1 mt-auto pb-1">
                    {dayEvents.map((e, idx) => (
                      <div key={idx} className={`w-1.5 h-1.5 rounded-full ${e.color}`} />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Sidebar: Day Details & Insights */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[2.5rem] p-8 border border-foreground/5 shadow-sm">
            <h3 className="text-lg font-bold text-text-primary mb-6 flex items-center justify-between">
              May 15, 2026
              <span className="text-[10px] font-bold text-luna-purple uppercase tracking-widest bg-luna-purple/10 px-3 py-1 rounded-full">Today</span>
            </h3>
            
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-luna-pink/5 border border-luna-pink/10 flex items-center gap-4 group cursor-pointer hover:bg-luna-pink/10 transition-all">
                <div className="w-10 h-10 rounded-xl bg-luna-pink/20 text-luna-pink flex items-center justify-center shrink-0">
                  <Mic size={18} />
                </div>
                <div className="flex-1">
                   <p className="text-xs font-bold text-text-primary">Emotional Audit</p>
                   <p className="text-[10px] text-text-muted">11:30 AM • Voice Session</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
