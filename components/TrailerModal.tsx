import React from 'react';
import { X, Play } from 'lucide-react';

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#09090f] border border-red-600/60 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(255,0,60,0.4)]">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-red-900/30 bg-black/60">
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping" />
            <span className="font-orbitron font-bold text-sm text-white tracking-widest uppercase">
              CYBER OF X — OFFICIAL TRAILER 2026
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-red-400 rounded hover:bg-red-950/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Frame Placeholder */}
        <div className="relative aspect-video bg-black flex items-center justify-center group overflow-hidden">
          {/* Cyber grid background */}
          <div className="absolute inset-0 bg-cyber-grid opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 via-transparent to-black/60" />

          {/* Video Placeholder content */}
          <div className="relative z-10 text-center px-6">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-red-600/20 border-2 border-red-500 flex items-center justify-center shadow-[0_0_30px_rgba(255,0,60,0.6)] cursor-pointer group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-white ml-1 fill-white" />
            </div>
            <h3 className="font-orbitron font-extrabold text-2xl text-white tracking-wide">
              ENTER THE METAVERSE
            </h3>
            <p className="font-chakra text-sm text-gray-400 mt-2 max-w-md mx-auto">
              Experience ultra-real 3D graphics, seamless multiplayer interactions, and spatial audio in Cyber of X.
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 bg-black/80 border-t border-red-900/20 flex items-center justify-between text-xs font-tech-mono text-gray-400">
          <span>STATUS: STREAMING HIGH DEFINITION 4K</span>
          <span className="text-red-400">FPS: 120 | LATENCY: 2ms</span>
        </div>
      </div>
    </div>
  );
};
