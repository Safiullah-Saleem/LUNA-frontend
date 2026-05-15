'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Settings, 
  Moon, 
  Sun, 
  Bell, 
  Lock, 
  Shield, 
  Brain, 
  Sparkles, 
  ChevronRight,
  Database,
  Cpu,
  Smartphone,
  Globe,
  Download,
  Trash2,
  ExternalLink,
  Info,
  CheckCircle2,
  Activity
} from 'lucide-react';

interface SettingsViewProps {
  theme: string;
  toggleTheme: () => void;
}

const SettingsView = ({ theme, toggleTheme }: SettingsViewProps) => {
  const [activeSection, setActiveSection] = useState('General');

  const navItems = [
    { label: 'General', icon: <Settings size={18} /> },
    { label: 'AI Intelligence', icon: <Cpu size={18} /> },
    { label: 'Integrations', icon: <Globe size={18} /> },
    { label: 'Privacy & Security', icon: <Lock size={18} /> },
    { label: 'Data Management', icon: <Database size={18} /> },
  ];

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'AI Intelligence':
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[2.5rem] p-10 border border-foreground/5 space-y-10">
               <div>
                 <h3 className="text-lg font-bold text-text-primary mb-2 flex items-center gap-2">
                   <Brain size={20} className="text-luna-purple" /> AI Personality & Reasoning
                 </h3>
                 <p className="text-xs text-text-muted font-medium italic">Configure how LUNA perceives and reflects your subconscious data.</p>
               </div>

               <div className="space-y-6">
                 {[
                   { label: 'Reasoning Depth', desc: 'Higher depth increases analysis time but provides deeper psychological subtext.', value: 'Pro (Max)', type: 'select' },
                   { label: 'Vocal Sensitivity', desc: 'Detects subtle changes in pitch and cadence to determine emotional state.', value: 'Adaptive', type: 'select' },
                   { label: 'Subconscious Mirroring', desc: 'LUNA will use your own vocabulary patterns in its responses.', value: true, type: 'toggle' },
                   { label: 'Real-time Correction', desc: 'Corrects AI misunderstandings immediately during live sessions.', value: true, type: 'toggle' },
                 ].map((opt, i) => (
                   <div key={i} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 rounded-3xl bg-foreground/[0.01] border border-foreground/5 group hover:border-luna-purple/20 transition-all">
                     <div className="max-w-md">
                       <h4 className="text-sm font-bold text-text-primary mb-1">{opt.label}</h4>
                       <p className="text-[10px] text-text-muted leading-relaxed font-medium">{opt.desc}</p>
                     </div>
                     {opt.type === 'toggle' ? (
                        <button className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${opt.value ? 'bg-luna-purple shadow-lg shadow-luna-purple/20' : 'bg-foreground/20'}`}>
                          <motion.div animate={{ x: opt.value ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full" />
                        </button>
                     ) : (
                       <div className="px-4 py-2 rounded-xl bg-luna-purple/10 text-luna-purple text-[10px] font-black uppercase tracking-widest flex items-center gap-2 cursor-pointer border border-luna-purple/10">
                         {opt.value} <ChevronRight size={14} />
                       </div>
                     )}
                   </div>
                 ))}
               </div>
            </div>
          </div>
        );
      
      case 'Integrations':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             {[
               { name: 'Google Calendar', desc: 'Align your schedule with your energy peaks.', status: 'Connected', icon: <div className="w-10 h-10 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center font-bold">G</div> },
               { name: 'Apple Health', desc: 'Sync sleep and HRV data for better mirroring.', status: 'Not Connected', icon: <div className="w-10 h-10 bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center font-bold text-xs font-black">H</div> },
               { name: 'Notion', desc: 'Export session insights directly to your workspace.', status: 'Not Connected', icon: <div className="w-10 h-10 bg-foreground/10 text-text-primary rounded-xl flex items-center justify-center font-bold">N</div> },
               { name: 'Webhooks', desc: 'Build custom workflows with your intelligence data.', status: 'Enterprise', icon: <div className="w-10 h-10 bg-green-500/10 text-green-500 rounded-xl flex items-center justify-center font-bold text-xs font-black">W</div> }
             ].map((app, i) => (
               <div key={i} className="p-8 rounded-[2.5rem] bg-foreground/[0.02] dark:bg-foreground/5 border border-foreground/5 space-y-6 group hover:border-luna-purple/20 transition-all cursor-pointer relative overflow-hidden">
                  <div className="absolute top-4 right-4 text-[9px] font-black uppercase tracking-widest text-text-muted px-3 py-1 bg-foreground/5 rounded-full">{app.status}</div>
                  <div className="flex items-center gap-4">
                    {app.icon}
                    <div>
                      <h4 className="text-sm font-bold text-text-primary">{app.name}</h4>
                      <p className="text-[10px] text-text-muted font-medium">{app.desc}</p>
                    </div>
                  </div>
                  <button className="w-full py-3 rounded-2xl bg-foreground/5 text-[10px] font-bold text-text-muted uppercase tracking-widest group-hover:bg-luna-purple group-hover:text-white transition-all">Configure</button>
               </div>
             ))}
          </div>
        );

      default:
        return (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Display & Theme Card */}
            <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-10 border border-foreground/5 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-luna-lavender/10 flex items-center justify-center text-luna-lavender border border-luna-lavender/10">
                    {theme === 'dark' ? <Moon size={28} /> : <Sun size={28} />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-text-primary">Global Visual System</h3>
                    <p className="text-xs text-text-muted font-medium">LUNA adapts its UI based on your preference or circadian rhythm.</p>
                  </div>
                </div>
                
                <button 
                  onClick={toggleTheme}
                  className="flex items-center gap-3 bg-foreground/5 p-2 rounded-2xl border border-foreground/5 relative w-32 h-14 overflow-hidden group shadow-inner"
                >
                  <motion.div 
                    animate={{ x: theme === 'dark' ? 64 : 0 }}
                    className="absolute top-2 left-2 w-10 h-10 rounded-xl bg-luna-purple flex items-center justify-center text-white shadow-lg shadow-luna-purple/30 z-10"
                  >
                    {theme === 'dark' ? <Moon size={18} /> : <Sun size={18} />}
                  </motion.div>
                  <div className="flex-1 text-center text-[10px] font-black text-text-muted uppercase tracking-[0.2em] pl-12 pr-4 opacity-40 group-hover:opacity-100 transition-opacity">
                    {theme === 'dark' ? 'Dark' : 'Light'}
                  </div>
                </button>
              </div>
            </div>

            {/* Notification Preferences */}
            <div className="bg-foreground/[0.02] dark:bg-foreground/5 rounded-[3rem] p-10 border border-foreground/5">
               <h3 className="text-lg font-bold text-text-primary mb-10 flex items-center gap-3"><Bell size={20} className="text-luna-pink" /> Smart Notifications</h3>
               <div className="space-y-8">
                  {[
                    { label: 'Energy Peak Alerts', desc: 'Notify me when my biometric patterns suggest a high-focus window.', value: true },
                    { label: 'Subconscious Sync Reminders', desc: 'Gentle nudges to check in when vocal stress is detected.', value: false },
                    { label: 'Weekly Intelligence Brief', desc: 'A curated summary of your cognitive and emotional evolution.', value: true },
                  ].map((notif, i) => (
                    <div key={i} className="flex justify-between items-center gap-6">
                      <div className="flex-1">
                        <h4 className="text-sm font-bold text-text-primary mb-1">{notif.label}</h4>
                        <p className="text-[10px] text-text-muted font-medium max-w-md">{notif.desc}</p>
                      </div>
                      <button className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${notif.value ? 'bg-luna-pink shadow-lg shadow-luna-pink/20' : 'bg-foreground/20'}`}>
                        <motion.div animate={{ x: notif.value ? 24 : 0 }} className="w-4 h-4 bg-white rounded-full" />
                      </button>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-12 pb-20 max-w-6xl mx-auto">
      {/* Header with Usage Stats */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-10">
        <div>
          <h2 className="text-4xl font-black tracking-tight text-text-primary mb-2">System Config ⚙️</h2>
          <p className="text-text-muted font-medium text-sm flex items-center gap-2">
            Control your intelligence ecosystem. <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" /> All systems operational.
          </p>
        </div>
        
        <div className="hidden xl:flex items-center gap-8 bg-foreground/[0.02] dark:bg-foreground/5 px-8 py-5 rounded-[2.5rem] border border-foreground/5 divide-x divide-foreground/10">
           <div className="pr-8 space-y-1">
              <p className="text-[9px] font-black uppercase tracking-widest text-text-muted">AI Latency</p>
              <p className="text-lg font-black text-text-primary flex items-center gap-2">124ms <Activity size={14} className="text-green-500" /></p>
           </div>
           <div className="pl-8 space-y-1">
              <p className="text-[9px] font-black uppercase tracking-widest text-text-muted">Security Status</p>
              <p className="text-lg font-black text-text-primary flex items-center gap-2">AES-256 <Shield size={14} className="text-luna-purple" /></p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 space-y-2">
           {navItems.map((nav, i) => (
             <button 
               key={i}
               onClick={() => setActiveSection(nav.label)}
               className={`w-full flex items-center gap-4 px-6 py-5 rounded-3xl transition-all font-bold text-sm border-2 ${
                 activeSection === nav.label 
                   ? 'bg-luna-purple border-luna-purple text-white shadow-2xl shadow-luna-purple/30 -translate-y-1' 
                   : 'bg-foreground/[0.02] dark:bg-foreground/5 border-transparent text-text-muted hover:text-text-primary hover:bg-foreground/5'
               }`}
             >
               {nav.icon}
               {nav.label}
             </button>
           ))}
           
           <div className="pt-10 space-y-4">
              <div className="p-6 rounded-[2rem] bg-red-500/5 border border-red-500/10 space-y-4">
                 <h4 className="text-[10px] font-black text-red-500 uppercase tracking-widest flex items-center gap-2">
                   <Trash2 size={12} /> Danger Zone
                 </h4>
                 <button className="w-full py-3 rounded-2xl bg-red-500 text-white text-[10px] font-black uppercase tracking-widest hover:bg-red-600 transition-all shadow-lg shadow-red-500/20">
                   Wipe AI Memory
                 </button>
              </div>
              <button className="w-full flex items-center justify-center gap-2 text-[10px] font-black text-text-muted uppercase tracking-widest hover:text-text-primary transition-colors">
                <Download size={14} /> Export Intelligence Vault (.json)
              </button>
           </div>
        </div>

        {/* Dynamic Content Section */}
        <div className="lg:col-span-9 space-y-12">
           {renderSectionContent()}

           {/* Premium Subscription Module */}
           <div className="bg-[#0A0C16] text-white rounded-[3.5rem] p-12 border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-luna-purple/20 to-transparent pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
              
              <div className="relative z-10 flex flex-col xl:flex-row justify-between items-start xl:items-center gap-12">
                 <div className="space-y-6 flex-1">
                    <div className="flex items-center gap-3">
                       <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-luna-purple border border-white/10 shadow-inner">
                          <Sparkles size={24} className="animate-pulse" />
                       </div>
                       <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-luna-purple">Active Plan</p>
                          <h3 className="text-3xl font-black tracking-tight">LUNA Intelligence Pro</h3>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                       {[
                         { label: 'Reasoning Credits', value: 'Unlimited', icon: <Cpu size={14} /> },
                         { label: 'Data Sovereignty', icon: <Shield size={14} />, value: 'Full' },
                         { label: 'Priority Sync', icon: <Activity size={14} />, value: 'Active' }
                       ].map((feat, i) => (
                         <div key={i} className="space-y-1">
                            <p className="text-[9px] font-bold text-white/30 uppercase tracking-widest flex items-center gap-1.5">{feat.icon} {feat.label}</p>
                            <p className="text-sm font-bold">{feat.value}</p>
                         </div>
                       ))}
                    </div>
                 </div>
                 
                 <div className="space-y-4 w-full xl:w-auto">
                    <button className="w-full xl:px-10 py-5 rounded-[1.5rem] bg-white text-[#0A0C16] font-black text-xs uppercase tracking-widest shadow-2xl shadow-white/10 hover:scale-[1.03] transition-all active:scale-[0.97]">
                      Manage Membership
                    </button>
                    <p className="text-[10px] text-center xl:text-right text-white/40 font-bold uppercase tracking-widest">Next billing date: June 12, 2026</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
