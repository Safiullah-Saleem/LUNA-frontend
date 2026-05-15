'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  Target,
  TrendingUp,
  Plus,
  PenLine,
  Eye,
  CheckCircle2,
  ChevronRight,
  Flower2,
  ArrowRight,
} from 'lucide-react';
import { useAuthModal } from '@/context/AuthModalContext';
import { useRouter } from 'next/navigation';
import Sidebar from '@/components/dashboard/Sidebar';
import TopBar from '@/components/dashboard/TopBar';
import InsightsView from '@/components/dashboard/InsightsView';
import ProfileView from '@/components/dashboard/ProfileView';
import SettingsView from '@/components/dashboard/SettingsView';
import ResponseView from '@/components/dashboard/ResponseView';
import GoalsView from '@/components/dashboard/GoalsView';
import CalendarView from '@/components/dashboard/CalendarView';
import HomeView from '@/components/dashboard/HomeView';
import SessionView from '@/components/dashboard/SessionView';

// ─── Dashboard Page ───────────────────────────────────────────────────────────
// ─── Dashboard Page ───────────────────────────────────────────────────────────


// ─── Dashboard Page ───────────────────────────────────────────────────────────

const Dashboard = () => {
  const { user, logout } = useAuthModal();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');
  const [activeMode, setActiveMode] = useState<'clarity' | 'mirror'>('clarity');
  const [theme, setTheme] = useState('dark');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!localStorage.getItem('luna-user')) {
      router.push('/');
    }
    const savedTheme = localStorage.getItem('luna-theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, [router]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('luna-theme', newTheme);
  };

  if (!mounted || !user) return null;

  return (
    <div className="flex min-h-screen bg-background text-text-primary overflow-x-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab: string) => {
          setActiveTab(tab);
          setIsMobileMenuOpen(false);
        }} 
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        logout={logout}
        isOpen={isMobileMenuOpen}
      />

      <main className="flex-1 flex flex-col p-6 md:p-10 lg:p-12 lg:ml-64 min-h-screen">
        <TopBar 
          user={user} 
          theme={theme} 
          toggleTheme={toggleTheme} 
          activeTab={activeTab} 
          activeMode={activeMode}
          onAction={activeTab === 'Sessions' ? () => setActiveTab('Home') : undefined}
          actionLabel={activeTab === 'Sessions' ? 'End Session' : undefined}
          onMenuToggle={() => setIsMobileMenuOpen(true)}
        />

        {/* Mode Badge - Shows visual feedback when switching modes */}
        <div className="mt-6 mb-2">
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 ${activeMode === 'clarity' ? 'bg-luna-purple/10 border-luna-purple/20 text-luna-purple' : 'bg-luna-pink/10 border-luna-pink/20 text-luna-pink'}`}>
            <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${activeMode === 'clarity' ? 'bg-luna-purple' : 'bg-luna-pink'}`} />
            {activeMode} Mode Active
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            {activeTab === 'Home' ? (
              <HomeView user={user} setActiveTab={setActiveTab} activeMode={activeMode} />
            ) : activeTab === 'Sessions' ? (
              <SessionView onEnd={() => setActiveTab('Intelligence')} activeMode={activeMode} />
            ) : activeTab === 'Intelligence' ? (
              <ResponseView onBack={() => setActiveTab('Home')} activeMode={activeMode} setActiveMode={setActiveMode} />
            ) : activeTab === 'Insights' ? (
              <InsightsView />
            ) : activeTab === 'Goals' ? (
              <GoalsView />
            ) : activeTab === 'Calendar' ? (
              <CalendarView />
            ) : activeTab === 'Profile' ? (
              <ProfileView user={user} />
            ) : activeTab === 'Settings' ? (
              <SettingsView theme={theme} toggleTheme={toggleTheme} />
            ) : (
              <div className="flex flex-col items-center justify-center h-96 glass rounded-[3rem] border border-foreground/5">
                <h2 className="text-2xl font-bold text-text-primary mb-2">{activeTab} Section</h2>
                <p className="text-text-muted text-center max-w-sm">This part of your LUNA ecosystem is being synchronized...</p>
                <button
                  onClick={() => setActiveTab('Home')}
                  className="mt-8 px-8 py-3 rounded-2xl bg-foreground/5 hover:bg-foreground/10 text-text-primary transition-all font-bold text-sm"
                >
                  Back to Home
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Dashboard;
