import React from 'react';
import { Users } from 'lucide-react';

export const CommunityHudIcon: React.FC = () => {
  return (
    <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
      {/* Outer ambient glow */}
      <div className="absolute inset-0 rounded-full bg-red-600/20 blur-md animate-pulse" />

      {/* Rotating dashed ring */}
      <div className="absolute inset-0 rounded-full border border-dashed border-red-500/50 animate-[spin_12s_linear_infinite]" />

      {/* Inner glowing circle */}
      <div className="absolute inset-1.5 rounded-full border border-red-500/30 bg-black/40 backdrop-blur-sm flex items-center justify-center" />

      {/* Target notches */}
      <div className="absolute inset-0 flex items-center justify-between px-0.5 pointer-events-none">
        <div className="w-1 h-2 bg-red-500/80" />
        <div className="w-1 h-2 bg-red-500/80" />
      </div>
      <div className="absolute inset-0 flex flex-col items-center justify-between py-0.5 pointer-events-none">
        <div className="w-2 h-1 bg-red-500/80" />
        <div className="w-2 h-1 bg-red-500/80" />
      </div>

      {/* Center user group icon */}
      <div className="relative z-10 p-2 rounded-full bg-red-950/60 border border-red-500/60 shadow-[0_0_15px_rgba(255,0,60,0.6)]">
        <Users className="w-6 h-6 text-red-400" />
      </div>
    </div>
  );
};
