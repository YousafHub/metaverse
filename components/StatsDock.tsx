import React from 'react';
import { GlobeCanvas } from './GlobeCanvas';
import { CommunityHudIcon } from './CommunityHudIcon';
import { ArrowRight } from 'lucide-react';

interface StatsDockProps {
  activeUsers: string;
  gamesOnline: string;
  onNextSlide: () => void;
  onStatClick?: (statId: string) => void;
}

export const StatsDock: React.FC<StatsDockProps> = ({
  activeUsers,
  gamesOnline,
  onNextSlide,
  onStatClick,
}) => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 mb-8 select-none">
      <div className="relative clip-dock-hud bg-[#08080d]/80 backdrop-blur-xl border border-red-900/40 p-5 md:p-6 shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden group">
        {/* Decorative corner HUD markers */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-red-500" />
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-red-500" />
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-red-500" />
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-red-500" />

        {/* Ambient subtle red grid lines */}
        <div className="absolute inset-0 bg-cyber-grid pointer-events-none opacity-40" />

        {/* 4 Grid Columns */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center divide-y md:divide-y-0 lg:divide-x divide-red-900/25">
          {/* Stat 1: Active Users */}
          <div 
            onClick={() => onStatClick?.('active-users')}
            className="flex items-center space-x-4 pr-4 cursor-pointer group/stat hover:opacity-90 transition-opacity"
          >
            <GlobeCanvas />
            <div>
              <div className="flex items-baseline space-x-2">
                <div className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-orbitron font-extrabold text-[#ff003c] tracking-tight glow-red-text">
                    {activeUsers}
                  </span>
                  <span className="text-[9px] font-tech-mono uppercase text-red-400/90 tracking-widest -mt-1">
                    THOUSAND
                  </span>
                </div>
                <div className="font-orbitron font-bold text-xs uppercase text-gray-200 tracking-wider">
                  ACTIVE USERS
                </div>
              </div>
              <p className="text-[11px] text-gray-400 mt-1.5 leading-relaxed font-chakra line-clamp-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
              </p>
            </div>
          </div>

          {/* Stat 2: Games Online */}
          <div 
            onClick={() => onStatClick?.('games-online')}
            className="flex items-start space-x-4 pt-4 md:pt-0 lg:pl-6 lg:pr-4 cursor-pointer group/stat hover:opacity-90 transition-opacity"
          >
            <div className="pt-1">
              <div className="flex items-baseline space-x-2">
                <div className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-orbitron font-extrabold text-[#ff003c] tracking-tight glow-red-text">
                    {gamesOnline}
                  </span>
                  <span className="text-[9px] font-tech-mono uppercase text-red-400/90 tracking-widest -mt-1">
                    THOUSAND
                  </span>
                </div>
                <div className="font-orbitron font-bold text-xs uppercase text-gray-200 tracking-wider">
                  GAMES ONLINE
                </div>
              </div>
              <p className="text-[11px] text-gray-400 mt-1.5 leading-relaxed font-chakra line-clamp-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
              </p>
            </div>
          </div>

          {/* Stat 3: Global Community */}
          <div 
            onClick={() => onStatClick?.('community')}
            className="flex items-center space-x-4 pt-4 lg:pt-0 lg:pl-6 lg:pr-4 cursor-pointer group/stat hover:opacity-90 transition-opacity"
          >
            <CommunityHudIcon />
            <div>
              <div className="font-orbitron font-bold text-xs uppercase text-gray-200 tracking-wider">
                GLOBAL COMMUNITY
              </div>
              <p className="text-[11px] text-gray-400 mt-1.5 leading-relaxed font-chakra line-clamp-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
              </p>
            </div>
          </div>

          {/* Stat 4: Action Button Circle */}
          <div className="flex items-center justify-center lg:justify-end pt-4 lg:pt-0 lg:pl-4">
            <button
              onClick={onNextSlide}
              className="relative w-16 h-16 rounded-full bg-black/60 border border-red-600/50 hover:border-red-500 flex items-center justify-center group/btn shadow-[0_0_20px_rgba(255,0,60,0.3)] hover:shadow-[0_0_30px_rgba(255,0,60,0.8)] transition-all duration-300 hover:scale-105 active:scale-95"
              title="Next Dimension"
            >
              {/* Rotating target ring */}
              <div className="absolute inset-0.5 rounded-full border border-dashed border-red-500/40 animate-[spin_8s_linear_infinite] pointer-events-none" />

              {/* Arrow Icon */}
              <ArrowRight className="w-6 h-6 text-white group-hover/btn:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
