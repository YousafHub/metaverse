'use client'
import React from 'react';
import { ShoppingBag, Sparkles } from 'lucide-react';

interface MarketplaceItem {
  id: string;
  title: string;
  category: string;
  price: string;
  usdPrice: string;
  rarity: 'LEGENDARY' | 'MYTHIC' | 'EPIC' | 'RARE';
  badgeColor: string;
  image: string;
  stats: { label: string; val: string }[];
}

interface MarketplacePageProps {
  onBuyItem: (title: string, price: string) => void;
}

// ✅ Changed from export const to export default
export default function MarketplacePage({ onBuyItem }: MarketplacePageProps) {
  const items: MarketplaceItem[] = [
    {
      id: 'm1',
      title: 'NEON CYBER HELMET V4',
      category: 'HEADGEAR',
      price: '1.25 ETH',
      usdPrice: '$3,850',
      rarity: 'LEGENDARY',
      badgeColor: 'border-yellow-500/80 text-yellow-400 bg-yellow-950/40',
      image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=600&auto=format&fit=crop',
      stats: [
        { label: 'HUD VISION', val: '+45%' },
        { label: 'ARMOR', val: '850' },
      ],
    },
    {
      id: 'm2',
      title: 'QUANTUM NEURAL PASS 2026',
      category: 'ACCESS CARD',
      price: '0.85 ETH',
      usdPrice: '$2,600',
      rarity: 'MYTHIC',
      badgeColor: 'border-red-500/80 text-red-400 bg-red-950/40',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop',
      stats: [
        { label: 'ACCESS', val: 'ALL REALMS' },
        { label: 'EARN BOOST', val: '2.5X' },
      ],
    },
    {
      id: 'm3',
      title: 'PLASMA KATANA BLADE',
      category: 'WEAPON',
      price: '2.10 ETH',
      usdPrice: '$6,480',
      rarity: 'EPIC',
      badgeColor: 'border-purple-500/80 text-purple-400 bg-purple-950/40',
      image: 'https://images.unsplash.com/photo-1563089145-599997674d42?q=80&w=600&auto=format&fit=crop',
      stats: [
        { label: 'DAMAGE', val: '1,420' },
        { label: 'SPEED', val: '0.02s' },
      ],
    },
    {
      id: 'm4',
      title: 'SECTOR-7 VIRTUAL LAND',
      category: 'REAL ESTATE',
      price: '5.50 ETH',
      usdPrice: '$16,900',
      rarity: 'LEGENDARY',
      badgeColor: 'border-amber-500/80 text-amber-300 bg-amber-950/40',
      image: 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=600&auto=format&fit=crop',
      stats: [
        { label: 'AREA', val: '500 sq/m' },
        { label: 'BUILD LIMIT', val: 'UNLIMITED' },
      ],
    },
  ];

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto select-none">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-red-900/30 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-red-500 mb-2">
            <Sparkles className="w-4 h-4 animate-pulse" />
            <span className="font-tech-mono text-xs tracking-[0.3em] uppercase">
              NEURAL MARKETPLACE
            </span>
          </div>
          <h2 className="font-orbitron font-extrabold text-2xl sm:text-4xl text-white tracking-wide">
            BUY CYBER GEAR & ASSETS
          </h2>
        </div>

        <p className="font-chakra text-xs sm:text-sm text-gray-400 max-w-md mt-2 md:mt-0">
          Equip your avatar with verified digital gear, exclusive metaverse passes, and prime virtual real estate.
        </p>
      </div>

      {/* Item Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative bg-[#08080f]/90 border border-red-900/30 hover:border-red-500/80 rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-1.5 shadow-[0_0_20px_rgba(0,0,0,0.8)] hover:shadow-[0_0_30px_rgba(255,0,60,0.4)] flex flex-col justify-between"
          >
            {/* Corner Chamfer Markers */}
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />

            <div>
              {/* Card Thumbnail Container */}
              <div className="relative aspect-4/3 overflow-hidden bg-black/60">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080f] via-transparent to-black/30" />

                {/* Rarity Badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`text-[10px] font-tech-mono font-bold px-2.5 py-1 rounded border backdrop-blur-md tracking-wider ${item.badgeColor}`}
                  >
                    {item.rarity}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4">
                <span className="text-[10px] font-tech-mono text-gray-400 uppercase tracking-widest block mb-1">
                  {item.category}
                </span>
                <h3 className="font-orbitron font-bold text-sm text-white group-hover:text-red-400 transition-colors line-clamp-1">
                  {item.title}
                </h3>

                {/* Stats row */}
                <div className="grid grid-cols-2 gap-2 my-3 p-2 bg-black/40 border border-red-900/20 rounded-lg">
                  {item.stats.map((st, idx) => (
                    <div key={idx} className="text-left">
                      <span className="block text-[9px] font-tech-mono text-gray-500">
                        {st.label}
                      </span>
                      <span className="font-orbitron font-semibold text-xs text-red-400">
                        {st.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Price & Buy Button Footer */}
            <div className="p-4 pt-0 flex items-center justify-between border-t border-red-900/20 mt-2">
              <div>
                <span className="block font-orbitron font-bold text-sm text-white glow-red-text">
                  {item.price}
                </span>
                <span className="text-[10px] font-tech-mono text-gray-500">
                  {item.usdPrice}
                </span>
              </div>

              <button
                onClick={() => onBuyItem(item.title, item.price)}
                className="flex items-center space-x-1.5 bg-red-600 hover:bg-red-500 text-white font-orbitron font-bold text-xs px-3.5 py-2 rounded-lg shadow-[0_0_15px_rgba(255,0,60,0.5)] transition-all active:scale-95"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>BUY</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}