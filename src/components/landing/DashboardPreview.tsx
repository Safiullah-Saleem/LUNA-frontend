'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Moon, LayoutDashboard } from 'lucide-react';

const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const DashboardPreview = () => {
  return (
    <section className="py-24 bg-foreground/[0.02] relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold tracking-[0.2em] text-luna-lavender uppercase mb-4">Insights Dashboard</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-4">Understand. Improve. Grow.</h3>
            <p className="text-foreground/60 font-medium">Beautiful insights that help you make better decisions based on your unique patterns.</p>
          </div>
          <button className="flex items-center gap-3 px-6 py-3 rounded-xl glass text-foreground font-bold hover:bg-foreground/5 transition-all border-foreground/10">
            <LayoutDashboard size={18} />
            View Full Dashboard
          </button>
        </div>

        <div className="glass rounded-[3rem] p-4 md:p-12 border-foreground/5 shadow-[0_40px_100px_rgba(0,0,0,0.1)] dark:shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             {/* Main Chart Area */}
             <div className="lg:col-span-2 glass rounded-[2rem] p-8 border-foreground/5">
                <div className="flex justify-between items-center mb-10">
                  <div>
                    <h4 className="font-bold text-xl text-foreground">Energy Trend</h4>
                    <p className="text-xs text-foreground/40 font-bold uppercase tracking-wider">This Week • High Focus</p>
                  </div>
                  <div className="flex gap-2">
                    {['D', 'W', 'M', 'Y'].map(t => (
                      <button key={t} className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold transition-colors ${t === 'W' ? 'bg-luna-purple text-white' : 'bg-foreground/5 text-foreground hover:bg-foreground/10'}`}>{t}</button>
                    ))}
                  </div>
                </div>

                {/* Mock Chart Lines */}
                <div className="h-64 relative flex items-end justify-between gap-2">
                  {[40, 60, 45, 90, 65, 85, 70].map((h, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-4">
                       <motion.div 
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: h / 100 }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        style={{ originY: 1 }}
                        className={`w-full h-64 max-w-[20px] rounded-t-lg transition-colors will-change-transform ${i === 3 ? 'bg-luna-purple glow-purple' : 'bg-foreground/10'}`}
                       />
                       <span className="text-[10px] text-foreground/20 font-bold">{days[i]}</span>
                    </div>
                  ))}
                  
                  {/* Floating Tooltip */}
                  <div className="absolute top-[10%] left-[50%] -translate-x-1/2 glass px-4 py-2 rounded-xl text-xs font-bold border-luna-purple/30 text-foreground shadow-lg backdrop-blur-xl">
                    Energy Peak: 92%
                  </div>
                </div>
             </div>

             {/* Sidebar Widgets */}
             <div className="space-y-8">
                {/* Mood Widget */}
                <div className="glass rounded-[2rem] p-8 border-foreground/5">
                  <h5 className="text-xs font-bold text-foreground/40 uppercase tracking-widest mb-6">Current Phase</h5>
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-luna-lavender/20 to-luna-purple/20 flex items-center justify-center border border-foreground/10">
                      <Moon className="text-luna-lavender" />
                    </div>
                    <div>
                      <p className="font-bold text-lg text-foreground">Follicular Phase</p>
                      <p className="text-xs text-foreground/50 font-medium">Day 6 of 28 • High Energy</p>
                    </div>
                  </div>
                </div>

                {/* Recommendation Widget */}
                <div className="glass rounded-[2rem] p-8 border-luna-pink/20 bg-luna-pink/5">
                  <h5 className="text-xs font-bold text-luna-pink uppercase tracking-widest mb-6 flex items-center gap-2">
                    <TrendingUp size={14} />
                    Focus Rec
                  </h5>
                  <p className="text-sm font-medium leading-relaxed italic text-foreground/80">
                    &quot;Your energy is best used for creative strategy today. Avoid administrative tasks.&quot;
                  </p>
                </div>
             </div>
           </div>

           {/* Recent Sessions Row */}
           <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { title: 'Team strategy discussion', date: 'May 20, 9:30 AM', mode: 'Clarity Mode' },
               { title: 'Career growth decision', date: 'May 19, 8:15 PM', mode: 'Mirror Mode' },
               { title: 'Product launch planning', date: 'May 18, 10:30 AM', mode: 'Clarity Mode' },
             ].map((session, i) => (
               <div key={i} className="glass rounded-2xl p-6 border-foreground/5 flex items-center justify-between hover:bg-foreground/5 transition-all cursor-pointer group">
                 <div>
                    <h6 className="font-bold text-sm mb-1 text-foreground group-hover:text-luna-purple transition-colors">{session.title}</h6>
                    <p className="text-[10px] text-foreground/40 font-medium">{session.date}</p>
                 </div>
                 <div className="px-3 py-1 rounded-full bg-foreground/5 text-[10px] font-bold text-luna-lavender border border-foreground/10 group-hover:border-luna-lavender transition-all">
                   {session.mode}
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
