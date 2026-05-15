'use client';

import React from 'react';
import { 
  Bell, 
  MessageSquare, 
  Sparkles,
  ChevronDown,
  Menu,
  Sun,
  Moon
} from 'lucide-react';

interface TopBarProps {
  user: any;
  activeMode: 'clarity' | 'mirror';
  theme?: string;
  toggleTheme?: () => void;
  activeTab?: string;
  onAction?: () => void;
  actionLabel?: string;
  onMenuToggle?: () => void;
}

const TopBar = ({ 
  user, 
  activeMode, 
  theme, 
  toggleTheme, 
  activeTab, 
  onAction, 
  actionLabel, 
  onMenuToggle 
}: TopBarProps) => {
  return (
    <header className="flex items-center justify-between gap-8 h-20 mb-8 sticky top-0 z-40 bg-background/80 backdrop-blur-md px-4 lg:px-0">
      {/* Page Title Area (Replacing Search for clarity) */}
      <div className="flex items-center gap-6">
        <button 
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-xl hover:bg-foreground/5 transition-colors text-text-muted shrink-0"
        >
          <Menu size={20} />
        </button>

        <div className="hidden sm:flex flex-col">
          <h2 className="text-lg font-black tracking-tight text-text-primary">
            {activeTab || 'Dashboard'}
          </h2>
          <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.2em]">
            LUNA Intelligence System
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 lg:gap-4">
        {/* Theme Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-3 rounded-2xl bg-foreground/[0.03] dark:bg-foreground/5 border border-foreground/5 text-text-muted hover:text-luna-purple hover:border-luna-purple/30 transition-all group relative overflow-hidden shrink-0"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          <div className="relative z-10">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </div>
          <div className="absolute inset-0 bg-gradient-to-tr from-luna-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>

        {/* Mode Badge */}
        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-500 shrink-0 ${
          activeMode === 'clarity' 
            ? 'bg-luna-purple/10 border-luna-purple/20 text-luna-purple shadow-sm' 
            : 'bg-luna-pink/10 border-luna-pink/20 text-luna-pink shadow-sm'
        }`}>
          <Sparkles size={14} className={activeMode === 'mirror' ? 'animate-pulse' : ''} />
          <span className="text-[10px] font-black uppercase tracking-widest hidden sm:inline">{activeMode} Mode</span>
        </div>

        <button className="relative p-3 rounded-2xl hover:bg-foreground/5 transition-all text-text-muted hover:text-text-primary group shrink-0">
          <Bell size={20} />
          <span className="absolute top-3.5 right-3.5 w-2 h-2 bg-luna-pink rounded-full border-2 border-background group-hover:scale-125 transition-transform" />
        </button>

        <div className="h-8 w-px bg-foreground/10 mx-1 hidden md:block" />

        {/* User Profile Mini */}
        <div className="flex items-center gap-3 pl-2 cursor-pointer group shrink-0">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-text-primary group-hover:text-luna-purple transition-colors">{user?.name || 'Explorer'}</p>
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">LUNA Pro</p>
          </div>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-luna-purple to-indigo-600 flex items-center justify-center text-white font-black text-xs shadow-lg group-hover:scale-105 transition-transform">
             {user?.name?.charAt(0) || 'U'}
          </div>
          <ChevronDown size={14} className="text-text-muted group-hover:translate-y-0.5 transition-transform" />
        </div>
      </div>
    </header>
  );
};

export default TopBar;
