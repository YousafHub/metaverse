'use client'
import React from 'react';
import { Layers, Cpu, Sparkles, ArrowRight, CheckCircle2, Headphones, Code } from 'lucide-react';

interface ServicesPageProps {
  onSelectService: (serviceName: string) => void;
}

// ✅ Changed from export const to export default
export default function ServicesPage({ onSelectService }: ServicesPageProps) {
  const services = [
    {
      id: 's1',
      title: 'VIRTUAL ESTATE DEVELOPMENT',
      category: 'ARCHITECTURE & REAL ESTATE',
      price: 'FROM $1,500',
      icon: Layers,
      description:
        'Custom 3D virtual architecture, high-density cyberpunk skyscrapers, arena complexes, and residential zones designed for seamless multiplayer rendering.',
      features: ['3D Modeling & Texturing', 'Lighting & Ray-Tracing Optimization', 'Interactive Asset Triggers', 'Multi-Platform Compatibility'],
    },
    {
      id: 's2',
      title: 'AVATAR CYBERNETICS & MINTING',
      category: 'IDENTITY & GEAR',
      price: 'FROM $450',
      icon: Cpu,
      description:
        'Bespoke 3D cybernetic avatars, rigged suit gear, weapons, and wearable NFT smart contracts with cross-game metadata.',
      features: ['Custom Rigging & Animations', 'NFT Smart Contract Minting', 'Procedural Wear & Glow', 'AR / VR Preview Support'],
    },
    {
      id: 's3',
      title: 'NEURAL METAVERSE SDK INTEGRATION',
      category: 'DEVELOPER SOLUTIONS',
      price: 'FROM $2,800',
      icon: Code,
      description:
        'Integrate Cyber of X cloud rendering, token wallets, and multiplayer synchronization directly into your game or app.',
      features: ['REST & WebSocket APIs', 'Unity / Unreal Plugin Suite', 'Sub-2ms Server Nodes', 'Dedicated Technical Support'],
    },
    {
      id: 's4',
      title: 'SPATIAL AUDIO ACOUSTICS',
      category: 'AUDIO ENGINEERING',
      price: 'FROM $800',
      icon: Headphones,
      description:
        'Immersive spatial audio soundscapes, ambient cyber noise, voice occlusion, and localized positional audio for virtual spaces.',
      features: ['Directional 3D Audio Engine', 'Real-Time Voice Filtering', 'Custom Atmospheric BGM', 'Hardware Acceleration'],
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-300 select-none">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 text-red-500 bg-red-950/40 border border-red-900/40 px-3 py-1 rounded-full text-xs font-tech-mono tracking-[0.25em] uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-red-500 animate-pulse" />
          <span>CYBERNETIC SOLUTIONS</span>
        </div>
        <h1 className="font-orbitron font-extrabold text-3xl sm:text-5xl text-white tracking-wide mb-4">
          METAVERSE SERVICES & ENGINEERING
        </h1>
        <p className="font-chakra text-sm sm:text-base text-gray-300 leading-relaxed">
          From custom estate construction to neural SDK deployment, our specialized cyber engineering teams bring your virtual presence to life.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {services.map((svc) => {
          const IconComp = svc.icon;
          return (
            <div
              key={svc.id}
              className="group relative bg-[#08080f]/95 border border-red-900/40 hover:border-red-500/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between shadow-[0_0_25px_rgba(0,0,0,0.8)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_35px_rgba(255,0,60,0.3)]"
            >
              {/* Top Row: Icon & Category */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-red-950/80 border border-red-500/60 flex items-center justify-center text-red-400 group-hover:text-white group-hover:bg-red-600 transition-colors shadow-[0_0_15px_rgba(255,0,60,0.4)]">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-tech-mono text-red-400 bg-red-950/40 border border-red-900/40 px-3 py-1 rounded-full tracking-wider uppercase">
                    {svc.category}
                  </span>
                </div>

                <h3 className="font-orbitron font-extrabold text-xl text-white group-hover:text-red-400 transition-colors mb-3">
                  {svc.title}
                </h3>

                <p className="font-chakra text-xs sm:text-sm text-gray-300 leading-relaxed mb-6">
                  {svc.description}
                </p>

                {/* Features list */}
                <div className="space-y-2 mb-8 pt-4 border-t border-red-900/20">
                  {svc.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs font-chakra text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-red-500 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Price & Request CTA */}
              <div className="flex items-center justify-between pt-4 border-t border-red-900/30">
                <div>
                  <span className="block text-[10px] font-tech-mono text-gray-500 uppercase">ESTIMATED</span>
                  <span className="font-orbitron font-bold text-sm text-white glow-red-text">{svc.price}</span>
                </div>

                <button
                  onClick={() => onSelectService(svc.title)}
                  className="flex items-center space-x-2 bg-red-600 hover:bg-red-500 text-white font-orbitron font-bold text-xs px-5 py-2.5 rounded-xl shadow-[0_0_15px_rgba(255,0,60,0.5)] transition-all active:scale-95"
                >
                  <span>REQUEST SERVICE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Enterprise Contact Banner */}
      <div className="p-8 rounded-2xl bg-black/80 border border-red-900/40 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-orbitron font-bold text-lg text-white mb-1">
            NEED A CUSTOM ENTERPRISE METAVERSE?
          </h3>
          <p className="font-chakra text-xs text-gray-400 max-w-xl">
            We build dedicated private realms, guild war arenas, and custom virtual event stages tailored for massive online audiences.
          </p>
        </div>

        <button
          onClick={() => onSelectService('CUSTOM ENTERPRISE METAVERSE')}
          className="shrink-0 px-6 py-3 rounded-xl bg-red-950/60 border border-red-500 hover:bg-red-600 hover:text-white font-orbitron font-bold text-xs text-red-400 transition-all shadow-[0_0_15px_rgba(255,0,60,0.3)]"
        >
          CONTACT CYBER ARCHITECTS
        </button>
      </div>
    </div>
  );
}