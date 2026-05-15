'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AnimatePresence } from 'framer-motion';
import AuthModal from '@/components/ui/AuthModal';
import { useRouter } from 'next/navigation';

interface User {
  email: string;
  name: string;
}

interface AuthModalContextType {
  user: User | null;
  isOpen: boolean;
  openLogin: () => void;
  openSignup: () => void;
  closeModal: () => void;
  login: (email: string) => Promise<void>;
  logout: () => void;
}

const AuthModalContext = createContext<AuthModalContextType | undefined>(undefined);

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [view, setView] = useState<'login' | 'signup'>('login');
  const router = useRouter();

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('luna-user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const openLogin = () => {
    setView('login');
    setIsOpen(true);
  };

  const openSignup = () => {
    setView('signup');
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  const login = async (email: string) => {
    // Simulate a brief API delay for realism without frustrating the user
    await new Promise(resolve => setTimeout(resolve, 400));
    
    const mockUser = { 
      email, 
      name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1) 
    };
    
    setUser(mockUser);
    localStorage.setItem('luna-user', JSON.stringify(mockUser));
    setIsOpen(false);
    router.push('/dashboard');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('luna-user');
    router.push('/');
  };

  return (
    <AuthModalContext.Provider value={{ user, isOpen, openLogin, openSignup, closeModal, login, logout }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <AuthModal isOpen={isOpen} onClose={closeModal} initialView={view} />
        )}
      </AnimatePresence>
    </AuthModalContext.Provider>
  );
}

export function useAuthModal() {
  const context = useContext(AuthModalContext);
  if (context === undefined) {
    throw new Error('useAuthModal must be used within an AuthModalProvider');
  }
  return context;
}
