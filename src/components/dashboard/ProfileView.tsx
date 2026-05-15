'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Settings, 
  Award, 
  History, 
  Target, 
  Shield, 
  Mail, 
  Globe,
  Plus,
  ArrowUpRight,
  TrendingUp,
  Brain,
  Sparkles
} from 'lucide-react';

interface ProfileViewProps {
  user: any;
}

const ProfileView = ({ user }: ProfileViewProps) => {
  const metrics = [
    { label: 'Total Sessions', value: '42', icon: <History size={16} /> },
    { label: 'Growth Index', value: '8.4', icon: <TrendingUp size={16} /> },
    { label: 'Alignment', value: '92%', icon: <Shield size={16} /> },
    { label: 'Intelligence Level', value: 'Pro', icon: <Brain size={16} /> },
  ];

  const milestones = [
    { title: 'Self-Awareness Master', date: 'Awarded May 12', icon: <Award size={18} />, color: 'text-yellow-400' },
    { title: 'Consistency King', date: '10 day streak', icon: <Target size={18} />, color: 'text-luna-purple' },
  ];

  return (
    <div className="space-y-8 pb-20">
      {/* Profile Header Card */}
      <div className="relative overflow-hidden rounded-[3.5rem] bg-[#0A0C16] border border-white/5 p-12 text-white">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-luna-purple/10 to-transparent pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
          {/* Avatar Section */}
          <div className="relative group">
            <div className="absolute inset-0 bg-luna-purple rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="w-40 h-40 rounded-[3rem] bg-gradient-to-tr from-luna-purple to-indigo-600 p-1 relative z-10 overflow-hidden shadow-2xl">
              <div className="w-full h-full rounded-[2.8rem] bg-[#0A0C16] flex items-center justify-center text-5xl font-black">
                {user?.name?.charAt(0) || 'U'}
              </div>
            </div>
            <button className="absolute bottom-2 right-2 w-10 h-10 rounded-2xl bg-white text-[#0A0C16] flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all z-20">
              <Plus size={20} />
            </button>
          </div>

          {/* Info Section */}
          <div className="flex-1 text-center md:text-left space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-white/60 mb-4">
                <Sparkles size={12} className="text-luna-purple" />
                Intelligence Architect
              </div>
              <h2 className="text-4xl font-black tracking-tight mb-2">{user?.name || 'Explorer'}</h2>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-white/40 font-medium">
                <span className="flex items-center gap-2"><Mail size={14} /> {user?.email || 'user@luna.ai'}</span>
                <span className="flex items-center gap-2"><Globe size={14} /> Global Citizen</span>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center md:justify-start gap-3 pt-2">
              <button className="px-6 py-2.5 rounded-2xl bg-white text-[#0A0C16] font-bold text-xs hover:bg-white/90 transition-all">Edit Profile</button>
              <button className="px-6 py-2.5 rounded-2xl bg-white/5 border border-white/10 font-bold text-xs hover:bg-white/10 transition-all">Share Journey</button>
            </div>
          </div>

          {/* Quick Stats Sidebar (within header) */}
          <div className="hidden xl:grid grid-cols-2 gap-4">
            {metrics.map(metric => (
              <div key={metric.label} className="p-5 rounded-3xl bg-white/[0.02] border border-white/5 space-y-1">
                 <div className="text-luna-purple">{metric.icon}</div>
                 <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest">{metric.label}</p>
                 <p className="text-lg font-bold">{metric.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Growth & Milestones */}
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-10 border border-foreground/5 shadow-sm">
            <h3 className="text-xl font-bold text-text-primary mb-10 flex items-center gap-3">
              Your Growth Roadmap
              <span className="text-[10px] font-bold text-luna-purple uppercase tracking-widest bg-luna-purple/10 px-3 py-1 rounded-full">Pro Tier</span>
            </h3>
            
            <div className="space-y-10">
               {[
                 { label: 'Emotional Intelligence', progress: 85, color: 'bg-luna-purple' },
                 { label: 'Decision Speed', progress: 64, color: 'bg-luna-pink' },
                 { label: 'Subconscious Alignment', progress: 92, color: 'bg-luna-lavender' }
               ].map((skill, i) => (
                 <div key={i} className="space-y-3">
                   <div className="flex justify-between items-end">
                      <p className="text-sm font-bold text-text-primary">{skill.label}</p>
                      <span className="text-xs font-black text-text-muted">{skill.progress}%</span>
                   </div>
                   <div className="h-2 w-full bg-foreground/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.progress}%` }}
                        transition={{ duration: 1.5, delay: i * 0.2 }}
                        className={`h-full ${skill.color} rounded-full`}
                      />
                   </div>
                 </div>
               ))}
            </div>
            
            <div className="mt-12 pt-10 border-t border-foreground/5 flex justify-center">
              <button className="text-xs font-bold text-text-muted hover:text-luna-purple transition-all flex items-center gap-2 group">
                View Advanced Biometrics <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Achievements & Identity */}
        <div className="lg:col-span-4 space-y-8">
           <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-10 border border-foreground/5 shadow-sm">
              <h3 className="text-lg font-bold text-text-primary mb-8">Achievements</h3>
              <div className="space-y-6">
                {milestones.map((m, i) => (
                  <div key={i} className="flex items-center gap-5 group cursor-pointer">
                    <div className={`w-12 h-12 rounded-2xl bg-foreground/5 flex items-center justify-center ${m.color} group-hover:scale-110 transition-transform`}>
                      {m.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-text-primary mb-0.5">{m.title}</h4>
                      <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">{m.date}</p>
                    </div>
                  </div>
                ))}
              </div>
           </div>

           <div className="bg-gradient-to-br from-luna-purple/5 to-indigo-600/5 rounded-[3rem] p-10 border border-luna-purple/10 text-center space-y-6">
              <div className="w-16 h-16 rounded-3xl bg-luna-purple/10 flex items-center justify-center text-luna-purple mx-auto">
                <Shield size={28} />
              </div>
              <div>
                <h4 className="text-base font-bold text-text-primary mb-2">Privacy & Security</h4>
                <p className="text-xs text-text-muted leading-relaxed font-medium">Your data is encrypted with LUNA-Safe protocols. We never sell your personal patterns.</p>
              </div>
              <button className="text-[10px] font-bold text-luna-purple uppercase tracking-widest hover:underline">Manage Privacy</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
