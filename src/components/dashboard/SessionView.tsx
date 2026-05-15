'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mic, 
  Square, 
  X, 
  Activity, 
  Brain,
  Zap,
  Shield,
  Sparkles
} from 'lucide-react';

interface SessionViewProps {
  onEnd: () => void;
  activeMode: 'clarity' | 'mirror';
}

const SessionView = ({ onEnd, activeMode }: SessionViewProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => setTimer(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center space-y-12 pb-20">
      {/* Visualizer Section */}
      <div className="relative w-full max-w-4xl flex items-center justify-center h-64">
        <AnimatePresence>
          {isRecording ? (
            <motion.div 
              key="recording"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex items-center gap-1.5 h-full"
            >
              {[...Array(30)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    height: [20, Math.random() * 100 + 20, 20] 
                  }}
                  transition={{ 
                    duration: 0.5 + Math.random() * 0.5, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`w-1.5 rounded-full ${activeMode === 'clarity' ? 'bg-luna-purple' : 'bg-luna-pink'}`}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center space-y-4"
            >
              <div className={`w-32 h-32 rounded-full mx-auto flex items-center justify-center border-2 border-dashed ${activeMode === 'clarity' ? 'border-luna-purple/30 text-luna-purple' : 'border-luna-pink/30 text-luna-pink'}`}>
                <Mic size={48} className="animate-pulse" />
              </div>
              <p className="text-xl font-bold text-text-primary tracking-tight">Ready when you are</p>
              <p className="text-sm text-text-muted font-medium uppercase tracking-widest">Selected Mode: {activeMode}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Info Badges */}
      <div className="flex gap-4">
        <div className="bg-foreground/[0.03] px-6 py-3 rounded-2xl border border-foreground/5 flex items-center gap-3">
          <Activity size={18} className="text-luna-purple" />
          <span className="text-xs font-bold text-text-primary uppercase tracking-widest">{isRecording ? 'Capturing Biometrics' : 'Sensors Ready'}</span>
        </div>
        <div className="bg-foreground/[0.03] px-6 py-3 rounded-2xl border border-foreground/5 flex items-center gap-3">
          <Brain size={18} className="text-luna-pink" />
          <span className="text-xs font-bold text-text-primary uppercase tracking-widest">{activeMode === 'clarity' ? 'Clarity Engine Active' : 'Mirror Logic Active'}</span>
        </div>
      </div>

      {/* Main Controls */}
      <div className="flex flex-col items-center space-y-8">
        <div className="text-4xl font-black text-text-primary tracking-tighter tabular-nums">
          {formatTime(timer)}
        </div>

        <div className="flex items-center gap-8">
          <button 
            onClick={() => {
               setTimer(0);
               setIsRecording(false);
            }}
            className="w-16 h-16 rounded-full bg-foreground/5 flex items-center justify-center text-text-muted hover:bg-foreground/10 hover:text-text-primary transition-all active:scale-90"
          >
            <X size={24} />
          </button>

          <button 
            onClick={() => setIsRecording(!isRecording)}
            className={`w-24 h-24 rounded-full flex items-center justify-center shadow-2xl transition-all active:scale-95 ${
              isRecording 
                ? 'bg-red-500 shadow-red-500/20' 
                : (activeMode === 'clarity' ? 'bg-luna-purple shadow-luna-purple/20' : 'bg-luna-pink shadow-luna-pink/20')
            } text-white`}
          >
            {isRecording ? <Square size={32} /> : <Mic size={32} />}
          </button>

          <button 
            onClick={onEnd}
            disabled={timer < 5}
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
              timer >= 5 ? 'bg-green-500/10 text-green-500 hover:bg-green-500/20' : 'bg-foreground/5 text-text-muted opacity-50 cursor-not-allowed'
            }`}
          >
            <Sparkles size={24} />
          </button>
        </div>
        
        <p className="text-[10px] font-bold text-text-muted uppercase tracking-[0.25em]">
          {isRecording ? 'Tap to Pause' : 'Tap to Start Decoding'}
        </p>
      </div>
    </div>
  );
};

export default SessionView;
