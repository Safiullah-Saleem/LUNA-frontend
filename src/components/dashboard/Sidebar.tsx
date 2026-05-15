'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  Mic, 
  Brain, 
  TrendingUp, 
  Target, 
  Calendar, 
  User, 
  Settings, 
  LogOut,
  ChevronRight,
  Menu,
  X,
  Zap,
  Shield
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  activeMode: 'clarity' | 'mirror';
  setActiveMode: (mode: 'clarity' | 'mirror') => void;
  logout?: () => void;
  isOpen?: boolean;
}

const Sidebar = ({ activeTab, setActiveTab, activeMode, setActiveMode, logout, isOpen: propIsOpen }: SidebarProps) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const isOpen = propIsOpen ?? isMobileOpen;
  const setIsOpen = setIsMobileOpen;

  const menuItems = [
    { id: 'Home', icon: <Home size={20} />, label: 'Home' },
    { id: 'Sessions', icon: <Mic size={20} />, label: 'Sessions' },
    { id: 'Intelligence', icon: <Brain size={20} />, label: 'Intelligence' },
    { id: 'Insights', icon: <TrendingUp size={20} />, label: 'Insights' },
    { id: 'Goals', icon: <Target size={20} />, label: 'Goals' },
    { id: 'Calendar', icon: <Calendar size={20} />, label: 'Calendar' },
  ];

  const footerItems = [
    { id: 'Profile', icon: <User size={20} />, label: 'Profile' },
    { id: 'Settings', icon: <Settings size={20} />, label: 'Settings' },
  ];

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-6 left-6 z-[100] p-3 rounded-2xl bg-foreground/5 backdrop-blur-xl border border-white/10 text-white"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside 
        data-lenis-prevent
        className={`w-64 bg-[#0A0C16] text-white flex flex-col p-6 fixed h-full z-50 shadow-2xl overflow-y-auto scrollbar-hide transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-luna-purple to-indigo-600 flex items-center justify-center shadow-lg shadow-luna-purple/20">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: "linear" }}>
              <Brain size={24} className="text-white" />
            </motion.div>
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">LUNA</span>
        </div>

        {/* Mode Toggle */}
        <div className="mb-10 px-1">
          <div className="bg-white/[0.03] p-1.5 rounded-[1.25rem] border border-white/5 flex relative overflow-hidden">
            <motion.div 
              animate={{ x: activeMode === 'clarity' ? 0 : '100%' }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute top-1.5 left-1.5 bottom-1.5 w-[calc(50%-6px)] bg-gradient-to-r from-luna-purple to-indigo-600 rounded-[0.8rem] shadow-lg shadow-luna-purple/20"
            />
            
            <button 
              onClick={() => setActiveMode('clarity')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-[10px] font-black uppercase tracking-widest relative z-10 transition-colors duration-300 ${activeMode === 'clarity' ? 'text-white' : 'text-white/40'}`}
            >
              <Zap size={14} />
              Clarity
            </button>
            <button 
              onClick={() => setActiveMode('mirror')}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-[10px] font-black uppercase tracking-widest relative z-10 transition-colors duration-300 ${activeMode === 'mirror' ? 'text-white' : 'text-white/40'}`}
            >
              <Shield size={14} />
              Mirror
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2">
          <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-3">Main Menu</p>
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (window.innerWidth < 1024) setIsOpen(false);
              }}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group relative ${
                activeTab === item.id 
                  ? 'bg-white/5 text-white shadow-sm' 
                  : 'text-white/40 hover:text-white hover:bg-white/[0.02]'
              }`}
            >
              {activeTab === item.id && (
                <motion.div layoutId="nav-pill" className="absolute left-0 w-1 h-6 bg-luna-purple rounded-full" />
              )}
              <div className={`transition-colors duration-300 ${activeTab === item.id ? 'text-luna-purple' : 'group-hover:text-white'}`}>
                {item.icon}
              </div>
              <span className="text-sm font-bold tracking-tight">{item.label}</span>
              {activeTab === item.id && <ChevronRight size={14} className="ml-auto text-white/20" />}
            </button>
          ))}
        </nav>

        {/* Footer Navigation */}
        <div className="pt-8 mt-8 border-t border-white/5 space-y-2">
          {footerItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 ${
                activeTab === item.id 
                  ? 'bg-white/5 text-white' 
                  : 'text-white/40 hover:text-white'
              }`}
            >
              <div className={activeTab === item.id ? 'text-luna-purple' : ''}>{item.icon}</div>
              <span className="text-sm font-bold tracking-tight">{item.label}</span>
            </button>
          ))}
          
          <button className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-red-400/60 hover:text-red-400 transition-colors mt-4">
            <LogOut size={20} />
            <span className="text-sm font-bold tracking-tight">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
