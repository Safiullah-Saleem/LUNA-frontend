'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';
import { useAuthModal } from '@/context/AuthModalContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialView?: 'login' | 'signup';
}

const AuthModal = ({ isOpen, onClose, initialView = 'login' }: AuthModalProps) => {
  const [view, setView] = useState<'login' | 'signup'>(initialView);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuthModal();

  // Sync view state when initialView changes
  useEffect(() => {
    if (isOpen && initialView) {
      setView(initialView);
    }
  }, [isOpen, initialView]);

  // Handle ESC key to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);


  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="relative w-full max-w-md overflow-hidden rounded-[2.5rem] glass border-foreground/10 shadow-2xl bg-background/95 backdrop-blur-xl"
      >
        {/* Decorative Background Glows */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-luna-purple/10 blur-[60px] -z-10" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-luna-pink/10 blur-[60px] -z-10" />
        {/* ... rest of the content ... */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-foreground/5 text-text-muted hover:text-text-primary transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="p-5 sm:p-10 pt-8 sm:pt-10">
          {/* Logo & Header */}
          <div className="text-center mb-4 sm:mb-10">
            <div className="flex justify-center mb-3 sm:mb-6">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-luna-purple to-luna-pink flex items-center justify-center shadow-lg shadow-luna-purple/20">
                <Sparkles size={20} className="text-white" />
              </div>
            </div>
            <motion.h2 
              key={view + '-title'}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xl sm:text-3xl font-bold text-text-primary mb-1 sm:mb-3 tracking-tight"
            >
              {view === 'login' ? 'Welcome back' : 'Start your journey'}
            </motion.h2>
            <motion.p 
              key={view + '-subtitle'}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-text-tertiary text-[11px] sm:text-[13px] font-medium leading-relaxed max-w-[260px] mx-auto hidden sm:block"
            >
              {view === 'login' 
                ? 'Sign in to continue your journey with LUNA' 
                : 'Create an account to unlock your personalized AI'}
            </motion.p>
          </div>

          {/* Form */}
          <form 
            onSubmit={async (e) => {
              e.preventDefault();
              if (!email || !password) return;
              setIsLoading(true);
              try {
                await login(email);
              } finally {
                setIsLoading(false);
              }
            }} 
            className="space-y-5"
          >
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-muted uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-luna-purple transition-colors">
                  <Mail size={18} />
                </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full bg-foreground/[0.03] border border-foreground/5 rounded-2xl py-3 sm:py-4 pl-12 pr-4 text-text-primary placeholder:text-text-muted/30 focus:outline-none focus:border-luna-purple/40 focus:ring-4 focus:ring-luna-purple/5 focus:bg-foreground/[0.05] transition-all font-medium text-sm"
                  />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-bold text-text-muted uppercase tracking-widest">Password</label>
                {view === 'login' && (
                  <button type="button" className="text-[10px] font-bold text-luna-purple/80 hover:text-luna-purple uppercase tracking-wider transition-colors">
                    Forgot?
                  </button>
                )}
              </div>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-luna-purple transition-colors">
                  <Lock size={18} />
                </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-foreground/[0.03] border border-foreground/5 rounded-2xl py-3 sm:py-4 pl-12 pr-12 text-text-primary placeholder:text-text-muted/30 focus:outline-none focus:border-luna-purple/40 focus:ring-4 focus:ring-luna-purple/5 focus:bg-foreground/[0.05] transition-all font-medium text-sm"
                  />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 sm:py-4 rounded-2xl bg-gradient-to-r from-luna-purple to-indigo-600 text-white font-bold text-sm transition-all shadow-xl shadow-luna-purple/20 mt-2 sm:mt-4 flex items-center justify-center gap-2 group ${
                isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {view === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-6 sm:mt-10 text-center">
            <p className="text-text-muted text-[10px] sm:text-xs font-medium">
              {view === 'login' ? "Don't have an account?" : "Already have an account?"}{' '}
              <button
                onClick={() => setView(view === 'login' ? 'signup' : 'login')}
                className="text-luna-purple font-bold hover:underline ml-1"
              >
                {view === 'login' ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>


        </div>
      </motion.div>
    </div>
  );
};

export default AuthModal;
