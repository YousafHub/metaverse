'use client'
import React, { useState } from 'react';
import { X, Search, Sparkles, Gamepad2, ShoppingBag, Users, MapPin, Cpu, Zap } from 'lucide-react';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  // Dummy search data
  const searchResults = [
    {
      id: 1,
      title: 'NEON CYBER HELMET V4',
      category: 'Marketplace',
      icon: ShoppingBag,
      description: 'Legendary headgear with HUD vision +45%',
    },
    {
      id: 2,
      title: 'CYBER OF X - METAVERSE',
      category: 'Games',
      icon: Gamepad2,
      description: 'Enter the next dimension of gaming',
    },
    {
      id: 3,
      title: 'SECTOR-7 VIRTUAL LAND',
      category: 'Real Estate',
      icon: MapPin,
      description: '500 sq/m prime virtual real estate',
    },
    {
      id: 4,
      title: 'QUANTUM NEURAL PASS',
      category: 'Marketplace',
      icon: Cpu,
      description: 'Access all realms with 2.5X earn boost',
    },
    {
      id: 5,
      title: 'NEON CITY EXPLORERS',
      category: 'Community',
      icon: Users,
      description: 'Join 25K+ active players in Neon City',
    },
    {
      id: 6,
      title: 'PLASMA KATANA BLADE',
      category: 'Marketplace',
      icon: Zap,
      description: 'Epic weapon with 1,420 damage',
    },
  ];

  // Filter results based on query
  const filteredResults = query.trim() 
    ? searchResults.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.category.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const popularTags = ['NEON CITY', 'AVATAR SKINS', 'CYBER SUITS', 'VR REALMS', 'NFT MARKET', 'FACTIONS'];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0a0a10] border border-red-600/50 rounded-2xl p-6 shadow-[0_0_60px_rgba(255,0,60,0.4)] max-h-[80vh] overflow-y-auto">
        {/* Close Button - Top Right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-400 rounded-full hover:bg-red-950/40 transition-all duration-300 hover:scale-110"
          aria-label="Close search"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Close Button - Bottom (optional) */}
        <button
          onClick={onClose}
          className="lg:hidden absolute bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full bg-red-950/60 border border-red-500/50 text-white font-orbitron text-xs tracking-wider hover:bg-red-600 transition-all"
        >
          CLOSE
        </button>

        {/* Search Input */}
        <div className="relative flex items-center mb-6">
          <Search className="absolute left-4 w-5 h-5 text-red-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search games, metaverse worlds, market items..."
            className="w-full bg-black/80 border border-red-900/40 focus:border-red-500 rounded-xl py-3.5 pl-12 pr-4 font-chakra text-white placeholder-gray-500 outline-none transition-all shadow-inner"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-4 p-1 text-gray-500 hover:text-red-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Search Results */}
        {query.trim() && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2 text-xs font-orbitron font-bold text-gray-400">
                <Search className="w-3.5 h-3.5 text-red-500" />
                <span>SEARCH RESULTS</span>
                <span className="text-gray-600">({filteredResults.length})</span>
              </div>
              {filteredResults.length === 0 && (
                <span className="text-xs text-gray-500">No results found</span>
              )}
            </div>

            <div className="space-y-2">
              {filteredResults.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      // Handle selection - could navigate or close
                      console.log('Selected:', item.title);
                      onClose();
                    }}
                    className="w-full flex items-start space-x-3 p-3 rounded-xl bg-black/40 border border-red-900/20 hover:border-red-500/50 hover:bg-red-950/20 transition-all duration-200 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-red-950/60 border border-red-500/40 flex items-center justify-center text-red-400 group-hover:text-white group-hover:bg-red-600 transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="flex items-center justify-between">
                        <span className="font-orbitron font-bold text-sm text-white group-hover:text-red-400 transition-colors">
                          {item.title}
                        </span>
                        <span className="text-[10px] font-tech-mono text-gray-500 bg-black/40 px-2 py-0.5 rounded">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{item.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Popular Tags - Show when no query */}
        {!query.trim() && (
          <div>
            <div className="flex items-center space-x-2 text-xs font-orbitron font-bold text-gray-400 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-red-500" />
              <span>POPULAR SEARCHES</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {popularTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="px-3 py-1.5 rounded-lg bg-red-950/30 border border-red-900/40 hover:border-red-500 hover:bg-red-900/40 text-xs font-tech-mono text-gray-300 hover:text-white transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Keyboard shortcut hint */}
        <div className="mt-4 pt-3 border-t border-red-900/20 flex justify-between text-[10px] font-tech-mono text-gray-600">
          <span>Press <kbd className="px-1.5 py-0.5 bg-black/60 rounded text-gray-400">ESC</kbd> to close</span>
          <span>Press <kbd className="px-1.5 py-0.5 bg-black/60 rounded text-gray-400">Enter</kbd> to search</span>
        </div>
      </div>
    </div>
  );
};