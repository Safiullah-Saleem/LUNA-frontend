'use client';

import React from 'react';
import Image from 'next/image';
import { Moon, ArrowRight, Play } from 'lucide-react';
import Link from 'next/link';
import { useAuthModal } from '@/context/AuthModalContext';

const Footer = () => {
  const { openLogin } = useAuthModal();
  return (
    <footer className="w-full bg-background overflow-hidden transition-colors duration-500">
      {/* ===== Top Section: CTA Banner with Background Image ===== */}
      <div className="relative w-full min-h-[300px] md:h-[450px] flex flex-col items-center justify-center text-center px-6 border-b border-foreground/5">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/footer-section.png"
            alt="Luna Footer"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content Over Background */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
            Your best decisions begin with <br className="hidden md:block" /> understanding yourself.
          </h2>
          <p className="text-base md:text-lg text-white/70 mb-10 font-medium">
            Start your journey with LUNA today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <button 
              onClick={openLogin}
              className="flex items-center gap-3 px-8 py-4 rounded-full bg-luna-purple text-white font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-luna-purple/30 text-sm"
            >
              Start Your Journey
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowRight size={14} />
              </div>
            </button>
            <button className="flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white font-bold bg-white/5 hover:bg-white/10 transition-all hover:scale-105 active:scale-95 text-sm backdrop-blur-sm">
              Experience LUNA
              <div className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center">
                <Play size={10} className="ml-0.5" fill="white" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* ===== 2. Main Footer Links Section ===== */}
      <section className="bg-background pt-24 pb-12 transition-colors duration-500">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
            {/* 1. LUNA Brand Column */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-8 group">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-luna-purple to-luna-pink flex items-center justify-center shadow-lg shadow-luna-purple/20">
                  <Moon size={18} className="text-white fill-white" />
                </div>
                <span className="text-xl font-bold tracking-tighter text-text-primary">LUNA</span>
              </Link>
              <p className="text-xs text-text-muted leading-relaxed font-bold uppercase tracking-wider">
                AI guidance that aligns your <br /> mind, body, and ambition.
              </p>
            </div>

            {/* 2. Product Column */}
            <div className="flex flex-col gap-6">
              <h5 className="font-bold text-text-primary text-sm uppercase tracking-widest">Product</h5>
              <ul className="flex flex-col gap-4 text-xs text-text-tertiary font-medium">
                <li><Link href="#features" className="hover:text-luna-purple transition-colors">Features</Link></li>
                <li><Link href="#how-it-works" className="hover:text-luna-purple transition-colors">How It Works</Link></li>
                <li><Link href="#ai-system" className="hover:text-luna-purple transition-colors">AI System</Link></li>
                <li><Link href="#experience" className="hover:text-luna-purple transition-colors">Experience</Link></li>
              </ul>
            </div>

            {/* 3. Company Column */}
            <div className="flex flex-col gap-6">
              <h5 className="font-bold text-text-primary text-sm uppercase tracking-widest">Company</h5>
              <ul className="flex flex-col gap-4 text-xs text-text-tertiary font-medium">
                <li><Link href="#" className="hover:text-luna-purple transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-luna-purple transition-colors">Our Mission</Link></li>
                <li><Link href="#" className="hover:text-luna-purple transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-luna-purple transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* 4. Resources Column */}
            <div className="flex flex-col gap-6">
              <h5 className="font-bold text-text-primary text-sm uppercase tracking-widest">Resources</h5>
              <ul className="flex flex-col gap-4 text-xs text-text-tertiary font-medium">
                <li><Link href="#" className="hover:text-luna-purple transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-luna-purple transition-colors">Help Center</Link></li>
                <li><Link href="#" className="hover:text-luna-purple transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-luna-purple transition-colors">Terms of Service</Link></li>
              </ul>
            </div>

            {/* 5. Stay Updated Column */}
            <div className="md:col-span-2 lg:col-span-1 flex flex-col gap-6">
              <h5 className="font-bold text-text-primary text-sm uppercase tracking-widest">Stay updated</h5>
              <p className="text-xs text-text-muted leading-relaxed font-medium">
                Get insights & tips on emotional intelligence and growth.
              </p>
              <div className="flex items-center gap-2 w-full max-w-sm">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-foreground/5 border border-foreground/10 rounded-xl px-4 py-3 text-xs focus:outline-none focus:border-luna-purple transition-all text-text-primary placeholder:text-text-muted"
                />
                <button className="w-12 h-10 rounded-xl bg-luna-purple flex items-center justify-center text-white hover:bg-luna-purple/80 transition-all active:scale-95 shadow-lg shadow-luna-purple/20 shrink-0">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Copyright and Social Icons */}
          <div className="pt-8 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-[10px] text-text-muted uppercase tracking-[0.2em] font-bold">
              © 2026 LUNA. All rights reserved.
            </p>
            
            <div className="flex items-center gap-6">
              <SocialIcon d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              <SocialIcon d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01" />
              <SocialIcon d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 2a2 2 0 1 1-2 2 2 2 0 0 1 2-2z" />
              <SocialIcon d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
};

const SocialIcon = ({ d }: { d: string }) => (
  <Link href="#" className="text-text-muted hover:text-text-primary transition-all hover:scale-110">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  </Link>
);

export default Footer;
