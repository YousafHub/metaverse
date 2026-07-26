'use client'
import React, { useState } from 'react';
import { X, ShieldCheck, Zap } from 'lucide-react';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
}

export const JoinModal: React.FC<JoinModalProps> = ({ isOpen, onClose, title = "JOIN CYBER OF X" }) => {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && username) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#08080f] border border-red-600/60 rounded-2xl p-6 md:p-8 shadow-[0_0_60px_rgba(255,0,60,0.5)]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-red-400 rounded-full hover:bg-red-950/40 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-red-600/20 border-2 border-red-500 flex items-center justify-center text-red-500 shadow-[0_0_20px_#ff003c]">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="font-orbitron font-bold text-xl text-white">ACCESS GRANTED!</h3>
            <p className="font-chakra text-sm text-gray-300">
              Welcome to Cyber of X. Your neural identity key has been generated.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center space-x-2 text-red-500 mb-2">
              <Zap className="w-5 h-5 animate-bounce" />
              <span className="font-tech-mono text-xs uppercase tracking-widest">NEXT DIMENSION AUTH</span>
            </div>
            <h2 className="font-orbitron font-extrabold text-2xl text-white mb-6 tracking-wide">
              {title}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-tech-mono text-gray-400 mb-1">
                  NEURAL HANDLE / USERNAME
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. CyberHunterX"
                  className="w-full bg-black/70 border border-red-900/40 focus:border-red-500 rounded-lg py-2.5 px-4 text-sm font-chakra text-white placeholder-gray-600 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-tech-mono text-gray-400 mb-1">
                  EMAIL ADDRESS
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="runner@cyberofx.io"
                  className="w-full bg-black/70 border border-red-900/40 focus:border-red-500 rounded-lg py-2.5 px-4 text-sm font-chakra text-white placeholder-gray-600 outline-none transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 font-orbitron font-bold text-sm text-white shadow-[0_0_20px_rgba(255,0,60,0.6)] transition-all active:scale-95"
              >
                CONFIRM ENTER DIMENSION
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
