'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Shield, Activity, BarChart2, CheckCircle2 } from 'lucide-react';

const MirrorMode = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Section Polish */}
      <div className="absolute inset-0 -z-10 bg-foreground/[0.01]" />
      
      {/* Background Image Texture */}
      <div className="absolute inset-0 -z-10 opacity-[0.03] dark:opacity-10 pointer-events-none">
        <Image 
          src="/mirror-mode.png" 
          alt="" 
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/40" />
      </div>

      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-20">
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 border-foreground/10">
            <Shield size={14} className="text-luna-lavender" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-luna-lavender">System Logic</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">Transparent AI Reasoning</h2>
          <p className="text-foreground/60 max-w-2xl font-medium leading-relaxed">
            Go beyond the answer. Mirror Mode shows you exactly why LUNA makes a recommendation, 
            tracking your energy, stress, and goals in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Reasoning Timeline */}
          <div className="lg:col-span-5 glass rounded-[3rem] p-10 border-foreground/5 backdrop-blur-3xl shadow-xl">
            <h4 className="text-xl font-bold mb-10 flex items-center gap-3 text-foreground">
              <Activity size={20} className="text-luna-purple" />
              Reasoning Timeline
            </h4>

            <div className="space-y-12 relative">
              <div className="absolute top-0 bottom-0 left-[1.125rem] w-px bg-foreground/10" />
              
              {[
                { step: '1', title: 'Cyclic Intelligence', desc: 'Analyzed your phase, energy, mood & patterns', status: 'Completed' },
                { step: '2', title: 'Strategist', desc: 'Evaluated your goals and current options', status: 'Processing' },
                { step: '3', title: 'Orchestrator', desc: 'Aligned and formatted the best guidance', status: 'Pending' }
              ].map((item, i) => (
                <motion.div 
                   key={item.step}
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.2 }}
                   className="relative pl-12"
                >
                  <div className={`absolute left-0 top-0 w-9 h-9 rounded-full border border-foreground/10 flex items-center justify-center text-sm font-bold z-10 transition-colors ${
                    item.status === 'Completed' ? 'bg-luna-purple border-luna-purple text-white shadow-lg shadow-luna-purple/20' : 
                    item.status === 'Processing' ? 'bg-foreground/5 border-luna-lavender text-foreground' : 'bg-transparent text-foreground/20'
                  }`}>
                    {item.status === 'Completed' ? <CheckCircle2 size={16} /> : item.step}
                  </div>
                  <h5 className="font-bold mb-2 text-foreground">{item.title}</h5>
                  <p className="text-sm text-foreground/50 font-medium leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Decision Factors & Graphs */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="glass rounded-[3rem] p-10 border-foreground/5 flex flex-col justify-between backdrop-blur-3xl shadow-xl">
                <div>
                  <div className="flex justify-between items-center mb-8">
                    <h4 className="font-bold text-foreground">Energy Level</h4>
                    <span className="text-luna-purple font-bold">72%</span>
                  </div>
                  <div className="w-full h-2.5 bg-foreground/5 rounded-full overflow-hidden mb-6">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '72%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-luna-purple shadow-[0_0_15px_rgba(124,92,255,0.4)]"
                    />
                  </div>
                  <p className="text-xs text-foreground/40 font-medium leading-relaxed italic">Peaks observed in morning sessions. Ideal for complex decision making.</p>
                </div>

                <div className="mt-12 pt-10 border-t border-foreground/5">
                   <div className="flex justify-between items-center mb-8">
                    <h4 className="font-bold text-foreground">Stress Level</h4>
                    <span className="text-luna-pink font-bold">38%</span>
                  </div>
                  <div className="w-full h-2.5 bg-foreground/5 rounded-full overflow-hidden mb-6">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '38%' }}
                      transition={{ duration: 1, delay: 0.7 }}
                      className="h-full bg-luna-pink shadow-[0_0_15px_rgba(255,132,193,0.4)]"
                    />
                  </div>
                  <p className="text-xs text-foreground/40 font-medium leading-relaxed italic">Decreased by 12% since previous voice session.</p>
                </div>
             </div>

             <div className="glass rounded-[3rem] p-10 border-foreground/5 bg-luna-purple/[0.02] border-luna-purple/10 backdrop-blur-3xl shadow-xl">
                <h4 className="font-bold mb-8 flex items-center gap-2 text-foreground">
                  <BarChart2 size={20} className="text-luna-purple" />
                  Goal Alignment
                </h4>
                <div className="aspect-square relative flex items-center justify-center max-w-[200px] mx-auto">
                   {/* Mock Circular Progress */}
                   <svg className="w-full h-full transform -rotate-90">
                     <circle 
                        cx="50%" cy="50%" r="42%" 
                        className="stroke-foreground/5 fill-transparent" 
                        strokeWidth="10"
                      />
                     <motion.circle 
                        cx="50%" cy="50%" r="42%" 
                        className="stroke-luna-lavender fill-transparent" 
                        strokeWidth="10"
                        strokeDasharray="263.8"
                        initial={{ strokeDashoffset: 263.8 }}
                        whileInView={{ strokeDashoffset: 263.8 * (1 - 0.87) }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                        strokeLinecap="round"
                      />
                   </svg>
                   <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-bold text-foreground tracking-tighter">87%</span>
                      <span className="text-[10px] text-foreground/40 uppercase tracking-widest font-bold">Matched</span>
                   </div>
                </div>
                <div className="mt-10 space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-luna-lavender mt-1 shadow-glow" />
                    <span className="text-xs text-foreground/60 font-medium leading-relaxed italic">"Focus on sustainable growth"</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-luna-lavender mt-1 shadow-glow" />
                    <span className="text-xs text-foreground/60 font-medium leading-relaxed italic">"Align with 2026 vision"</span>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MirrorMode;
