'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Smile, 
  Zap, 
  Shield, 
  ChevronRight, 
  Activity, 
  LineChart, 
  Brain,
  CheckCircle2,
  AlertTriangle,
  Code,
  Target,
  TrendingUp,
  Sparkles,
  Mic2,
  Waves,
  Lightbulb,
  MessageSquare,
  Lock,
  Eye,
  RefreshCw,
  Clock,
  ArrowUpRight
} from 'lucide-react';

interface ResponseViewProps {
  onBack?: () => void;
  activeMode: 'clarity' | 'mirror';
  setActiveMode: (mode: 'clarity' | 'mirror') => void;
}

const ResponseView = ({ onBack, activeMode, setActiveMode }: ResponseViewProps) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleRefresh = () => {
    setIsAnalyzing(true);
    setTimeout(() => setIsAnalyzing(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-24">
      {/* --- Top Navigation --- */}
      <div className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-foreground/5 px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-2xl bg-foreground/5 flex items-center justify-center hover:bg-foreground/10 transition-all active:scale-95 group"
          >
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <div>
            <h1 className="text-xl font-black tracking-tight flex items-center gap-2">
              Intelligence Brief <span className="text-luna-purple">#2482</span>
            </h1>
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">Session Date: May 16, 2026</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest">Biometrics Synced</span>
          </div>
          <button 
            onClick={handleRefresh}
            className={`p-2.5 rounded-xl bg-foreground/5 hover:bg-foreground/10 transition-all ${isAnalyzing ? 'animate-spin' : ''}`}
          >
            <RefreshCw size={18} />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 pt-12 space-y-12">
        {/* --- Mode Selector Tab --- */}
        <div className="flex justify-center">
          <div className="p-1.5 rounded-[2rem] bg-foreground/5 border border-foreground/5 flex gap-2">
            {[
              { id: 'clarity', label: 'Strategic Clarity', icon: <Target size={16} /> },
              { id: 'mirror', label: 'Subconscious Mirror', icon: <Brain size={16} /> }
            ].map((mode) => (
              <button
                key={mode.id}
                onClick={() => setActiveMode(mode.id as any)}
                className={`flex items-center gap-3 px-8 py-4 rounded-[1.5rem] text-sm font-bold transition-all relative overflow-hidden ${
                  activeMode === mode.id 
                    ? 'text-white' 
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                {activeMode === mode.id && (
                  <motion.div 
                    layoutId="active-mode-bg"
                    className="absolute inset-0 bg-gradient-to-r from-luna-purple to-indigo-600 z-0"
                  />
                )}
                <span className="relative z-10">{mode.icon}</span>
                <span className="relative z-10">{mode.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* --- Main Content Area --- */}
        <AnimatePresence mode="wait">
          {activeMode === 'clarity' ? (
            <motion.div
              key="clarity"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              {/* Left Side: The Narrative Response */}
              <div className="lg:col-span-7 space-y-10">
                <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-12 border border-foreground/5 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 text-luna-purple/20">
                    <MessageSquare size={120} strokeWidth={1} />
                  </div>
                  
                  <div className="relative z-10 space-y-8">
                    <div className="flex items-center gap-3 text-luna-purple font-black text-xs uppercase tracking-widest">
                      <Sparkles size={18} /> Executive Summary
                    </div>
                    
                    <p className="text-3xl font-black tracking-tight leading-[1.1] text-text-primary">
                      Your energy suggests a shift from <span className="text-luna-purple">Execution</span> to <span className="text-indigo-500">Orchestration.</span>
                    </p>
                    
                    <div className="space-y-6 text-lg text-text-muted font-medium leading-relaxed">
                      <p>
                        Based on your vocal cadence at 03:45, LUNA detected a recurring theme of "resource friction." You are attempting to solve technical problems that should be delegated to your senior engineers.
                      </p>
                      <p>
                        By moving your focus to team alignment, you can reclaim <span className="text-text-primary font-bold">12 hours per week</span> of high-level strategy time.
                      </p>
                    </div>

                    <div className="pt-8 border-t border-foreground/5 grid grid-cols-2 gap-8">
                       <div>
                         <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted mb-4">Daily Directive</p>
                         <div className="flex items-center gap-3 text-sm font-bold text-text-primary bg-foreground/5 px-5 py-4 rounded-2xl border border-foreground/5">
                            <Zap size={16} className="text-yellow-400" /> "Empower, don't interfere."
                         </div>
                       </div>
                       <div>
                         <p className="text-[10px] font-black uppercase tracking-[0.2em] text-text-muted mb-4">Focus Window</p>
                         <div className="flex items-center gap-3 text-sm font-bold text-text-primary bg-foreground/5 px-5 py-4 rounded-2xl border border-foreground/5">
                            <Clock size={16} className="text-luna-purple" /> 10:00 AM - 12:30 PM
                         </div>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Tactical Actions Card */}
                <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-12 border border-foreground/5 space-y-10">
                   <h3 className="text-xl font-bold text-text-primary flex items-center gap-3">
                     Strategic Power Actions <ArrowUpRight size={20} className="text-luna-purple" />
                   </h3>
                   <div className="space-y-4">
                      {[
                        { title: 'Project Delegation', desc: 'Hand over the design review to the Lead Architect.', impact: 'High' },
                        { title: 'Communication Audit', desc: 'Review your last 3 emails for "micro-managing" patterns.', impact: 'Medium' },
                        { title: 'Energy Preservation', desc: 'Reschedule the 4 PM sync to tomorrow morning.', impact: 'Essential' }
                      ].map((action, i) => (
                        <div key={i} className="flex items-center gap-6 p-6 rounded-3xl bg-foreground/[0.01] border border-foreground/5 hover:border-luna-purple/30 transition-all cursor-pointer group">
                           <div className="w-12 h-12 rounded-2xl bg-luna-purple/10 flex items-center justify-center text-luna-purple group-hover:scale-110 transition-transform">
                             <CheckCircle2 size={20} />
                           </div>
                           <div className="flex-1">
                             <h4 className="text-sm font-bold text-text-primary">{action.title}</h4>
                             <p className="text-[10px] text-text-muted font-bold mt-1 uppercase tracking-widest">{action.desc}</p>
                           </div>
                           <span className="text-[9px] font-black uppercase tracking-widest bg-foreground/5 px-3 py-1.5 rounded-full">{action.impact} Impact</span>
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              {/* Right Side: Visual Intelligence */}
              <div className="lg:col-span-5 space-y-10">
                {/* Vocal Intelligence Visualizer */}
                <div className="bg-[#0A0C16] text-white rounded-[3rem] p-10 border border-white/5 space-y-8 relative overflow-hidden">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-black uppercase tracking-widest text-luna-purple flex items-center gap-2">
                      <Mic2 size={16} /> Vocal Intelligence
                    </h3>
                    <span className="text-[10px] font-bold text-white/40">ANALYTICS LIVE</span>
                  </div>
                  
                  <div className="h-40 flex items-center gap-1.5 px-4">
                     {[30, 60, 45, 90, 100, 80, 55, 75, 40, 60, 85, 30, 45, 70, 95, 60].map((h, i) => (
                       <motion.div 
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1.5, delay: i * 0.05, repeat: Infinity, repeatType: 'reverse' }}
                        className={`flex-1 rounded-full ${i > 5 && i < 10 ? 'bg-luna-purple' : 'bg-white/10'}`}
                       />
                     ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                     <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                        <p className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2">Confidence</p>
                        <p className="text-xl font-black tracking-tight text-white">92%</p>
                     </div>
                     <div className="p-5 rounded-2xl bg-white/5 border border-white/5">
                        <p className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-2">Vocal Stress</p>
                        <p className="text-xl font-black tracking-tight text-red-400">Low</p>
                     </div>
                  </div>
                </div>

                {/* Strategic Alignment Chart */}
                <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-10 border border-foreground/5 space-y-8">
                   <div className="flex justify-between items-center">
                     <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest flex items-center gap-2">
                        <TrendingUp size={16} className="text-luna-purple" /> Alignment index
                     </h3>
                     <span className="text-2xl font-black text-luna-purple">84</span>
                   </div>

                   <div className="space-y-6">
                      {[
                        { label: 'Decision Logic', val: 95 },
                        { label: 'Goal Relevance', val: 78 },
                        { label: 'Energy Cost', val: 62 }
                      ].map((bar, i) => (
                        <div key={i} className="space-y-2">
                           <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-text-muted">
                              <span>{bar.label}</span>
                              <span className="text-text-primary">{bar.val}%</span>
                           </div>
                           <div className="h-2 w-full bg-foreground/5 rounded-full overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                animate={{ width: `${bar.val}%` }}
                                transition={{ duration: 1.5, delay: 0.5 + (i * 0.2) }}
                                className="h-full bg-luna-purple/60 rounded-full"
                              />
                           </div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="mirror"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              {/* Left Side: Subconscious Mapping */}
              <div className="lg:col-span-5 space-y-10">
                <div className="bg-[#0A0C16] text-white rounded-[3rem] p-12 border border-white/5 space-y-10 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                    <div className="w-32 h-32 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-500 animate-pulse relative">
                       <Brain size={48} />
                       <div className="absolute inset-0 rounded-full border border-indigo-500/20 animate-ping" />
                    </div>
                    <div>
                       <h3 className="text-sm font-black uppercase tracking-widest text-indigo-500 mb-2">Cognitive Map</h3>
                       <p className="text-2xl font-black tracking-tight">The "Security vs Growth" Conflict</p>
                    </div>
                  </div>

                  <div className="pt-10 border-t border-white/5 space-y-8">
                     {[
                       { label: 'Fear of Delegation', level: 'Significant', color: 'text-red-400' },
                       { label: 'Strategic Vision', level: 'Elite', color: 'text-indigo-400' },
                       { label: 'Impatience Index', level: 'Elevated', color: 'text-yellow-400' }
                     ].map((trait, i) => (
                       <div key={i} className="flex justify-between items-center">
                          <span className="text-xs font-bold text-white/40 uppercase tracking-widest">{trait.label}</span>
                          <span className={`text-sm font-black ${trait.color}`}>{trait.level}</span>
                       </div>
                     ))}
                  </div>
                </div>

                <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-10 border border-foreground/5 space-y-6">
                   <h3 className="text-xs font-bold text-text-primary uppercase tracking-widest flex items-center gap-2">
                     <Lightbulb size={16} className="text-indigo-500" /> A-ha Moment detected
                   </h3>
                   <p className="text-sm text-text-muted leading-relaxed font-medium italic">
                     "Your hesitation at 04:12 suggests a conflict between your professional ambition and personal peace. LUNA recommends exploring this gap in your next session."
                   </p>
                </div>
              </div>

              {/* Right Side: The Subtext Decoder */}
              <div className="lg:col-span-7 space-y-10">
                <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-12 border border-foreground/5 relative overflow-hidden">
                  <div className="absolute bottom-0 right-0 p-8 text-indigo-500/10">
                    <Eye size={160} strokeWidth={1} />
                  </div>
                  
                  <div className="relative z-10 space-y-10">
                    <div className="flex items-center gap-3 text-indigo-500 font-black text-xs uppercase tracking-widest">
                       <Shield size={18} /> Subtext Decoders
                    </div>

                    <div className="space-y-12">
                       {[
                         { timestamp: '01:45', quote: '"I trust the team entirely."', decoded: 'Your vocal pitch spiked here. There is an underlying anxiety regarding the new project lead\'s capability.' },
                         { timestamp: '08:20', quote: '"It doesn\'t matter who gets the credit."', decoded: 'Long pause detected. Subconscious desire for validation is currently being suppressed for organizational harmony.' }
                       ].map((dec, i) => (
                         <div key={i} className="space-y-4">
                            <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-text-muted">
                               <span className="text-indigo-500 flex items-center gap-1.5"><Clock size={12} /> {dec.timestamp}</span>
                               <span>Direct Quote</span>
                            </div>
                            <p className="text-lg font-bold text-text-primary">"{dec.quote}"</p>
                            <div className="p-6 rounded-2xl bg-indigo-500/5 border border-indigo-500/10 text-xs text-text-muted font-medium leading-relaxed">
                               <span className="text-indigo-500 font-black uppercase text-[9px] block mb-2 tracking-widest">LUNA Decoding</span>
                               {dec.decoded}
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-center pt-6">
                   <button className="flex items-center gap-3 px-10 py-5 rounded-[2rem] bg-indigo-500 text-white font-black text-xs uppercase tracking-widest shadow-2xl shadow-indigo-500/30 hover:scale-105 active:scale-95 transition-all">
                      Archive Intelligence Vault <Lock size={16} />
                   </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ResponseView;
