import React from 'react';
import { Grid } from 'lucide-react';
import { FaInstagram, FaTwitter, FaDiscord, FaYoutube } from "react-icons/fa";


interface SidebarProps {
  onFollowClick?: (platform: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onFollowClick }) => {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-16 md:w-20 z-40 bg-[#040407]/90 backdrop-blur-md border-r border-red-900/25 flex flex-col items-center justify-between py-6 select-none">
      {/* Top Menu Icon / Brand Dot */}
      <div className="flex flex-col items-center space-y-4">
        <button 
          onClick={() => onFollowClick?.('menu')}
          className="p-2 text-red-500 hover:text-red-400 hover:bg-red-950/40 rounded transition-all duration-300 group"
          title="App Grid"
        >
          <Grid className="w-6 h-6 group-hover:rotate-90 transition-transform duration-300" />
        </button>
        <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping" />
      </div>

      {/* Middle Vertical Social Links */}
      <div className="flex flex-col items-center space-y-6">
        {/* Top Instagram */}
        <button
          onClick={() => onFollowClick?.('Instagram')}
          className="text-gray-400 hover:text-red-400 transition-colors duration-200"
          title="Instagram"
        >
          <FaInstagram className="w-4 h-4" />
        </button>

        {/* FOLLOW US text */}
        <div className="writing-mode-vertical text-[10px] font-orbitron tracking-[0.3em] uppercase text-gray-400 my-2 select-none">
          FOLLOW US
        </div>

        {/* Twitter/X */}
        <button
          onClick={() => onFollowClick?.('Twitter')}
          className="text-gray-400 hover:text-red-400 transition-colors duration-200"
          title="Twitter / X"
        >
          <FaTwitter className="w-4 h-4" />
        </button>

        {/* Discord */}
        <button
          onClick={() => onFollowClick?.('Discord')}
          className="text-gray-400 hover:text-red-400 transition-colors duration-200"
          title="Discord"
        >
          <FaDiscord className="w-4 h-4" />
        </button>

        {/* Instagram 2 */}
        <button
          onClick={() => onFollowClick?.('Instagram')}
          className="text-gray-400 hover:text-red-400 transition-colors duration-200"
          title="Instagram Feed"
        >
          <FaInstagram className="w-4 h-4" />
        </button>

        {/* YouTube */}
        <button
          onClick={() => onFollowClick?.('YouTube')}
          className="text-gray-400 hover:text-red-400 transition-colors duration-200"
          title="YouTube"
        >
          <FaYoutube className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Scroll Down Indicator */}
      <div className="flex flex-col items-center space-y-3">
        <div className="writing-mode-vertical text-[9px] font-tech-mono tracking-[0.25em] text-gray-500 uppercase">
          SCROLL DOWN
        </div>
        <div className="w-[1px] h-8 bg-gradient-to-b from-red-900/50 via-red-600 to-red-500" />
        <div className="w-2 h-2 rounded-full bg-red-600 shadow-[0_0_10px_#ff003c] animate-bounce" />
      </div>
    </aside>
  );
};
