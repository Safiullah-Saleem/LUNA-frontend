'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useAuthModal } from '@/context/AuthModalContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [mounted, setMounted] = useState(false);
  const { user, openLogin, logout } = useAuthModal();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    const savedTheme = localStorage.getItem('luna-theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('luna-theme', newTheme);
  };

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'AI System', href: '#ai-system' },
    { name: 'Experience', href: '#experience' },
    { name: 'About', href: '#about' },
  ];

  // Prevent hydration mismatch
  if (!mounted) return null;

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'py-4' : 'py-8'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className={`glass rounded-full px-8 py-3 flex items-center justify-between transition-all duration-500 ${
          isScrolled 
            ? 'bg-background/40 backdrop-blur-2xl border-foreground/10 shadow-[0_8px_32px_rgba(0,0,0,0.2)]' 
            : 'bg-foreground/5 backdrop-blur-md border-foreground/5'
        }`}>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-luna-purple to-luna-pink flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-luna-purple/20">
              <Moon size={18} className="text-white fill-white" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-text-primary">LUNA</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-xs font-bold tracking-wide text-text-tertiary hover:text-text-primary transition-colors uppercase"
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Theme Toggle & CTA */}
          <div className="hidden md:flex items-center gap-6">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-foreground/5 transition-colors text-text-primary flex items-center justify-center"
              aria-label="Toggle Theme"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={theme}
                  initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                  transition={{ duration: 0.2 }}
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.div>
              </AnimatePresence>
            </button>
            
            {user ? (
              <div className="flex items-center gap-4">
                <Link 
                  href="/dashboard"
                  className="flex items-center gap-2.5 px-6 py-2 rounded-full bg-gradient-to-r from-luna-purple to-indigo-600 text-white text-xs font-bold hover:scale-105 transition-all active:scale-95 shadow-lg shadow-luna-purple/20"
                >
                  Dashboard
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <ArrowRight size={12} />
                  </div>
                </Link>
                <button 
                  onClick={logout}
                  className="text-xs font-bold text-text-tertiary hover:text-red-500 transition-colors uppercase tracking-wider"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <button 
                onClick={openLogin}
                className="flex items-center gap-2.5 px-6 py-2 rounded-full bg-gradient-to-r from-luna-purple to-indigo-600 text-white text-xs font-bold hover:scale-105 transition-all active:scale-95 shadow-lg shadow-luna-purple/20"
              >
                Start Your Journey
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight size={12} />
                </div>
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-4">
             <button 
                onClick={toggleTheme}
                className="p-2 rounded-full text-foreground"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button 
                className="text-foreground p-1"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-full left-0 right-0 mx-6 mt-4 p-8 glass rounded-[2rem] md:hidden shadow-2xl border-foreground/10"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-bold text-text-secondary hover:text-text-primary flex justify-between items-center"
                >
                  {link.name}
                  <ArrowRight size={16} className="opacity-40" />
                </Link>
              ))}
              <hr className="border-foreground/5" />
              {user ? (
                <>
                  <Link 
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-4 rounded-2xl bg-luna-purple text-white font-bold flex items-center justify-center gap-3"
                  >
                    Go to Dashboard
                    <ArrowRight size={18} />
                  </Link>
                  <button 
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-4 rounded-2xl bg-red-500/10 text-red-500 font-bold"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <button 
                  onClick={() => {
                    openLogin();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-4 rounded-2xl bg-luna-purple text-white font-bold flex items-center justify-center gap-3"
                >
                  Start Your Journey
                  <ArrowRight size={18} />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
