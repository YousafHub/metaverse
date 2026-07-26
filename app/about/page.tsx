import React from 'react';
import { Cpu, ShieldCheck, Zap, Globe, Sparkles, Terminal, Award } from 'lucide-react';

interface AboutPageProps {
  onExplore: () => void;
}

// ✅ CORRECT - Function declaration with type annotation
export default function AboutPage({ onExplore }: AboutPageProps) {
  const pillars = [
    {
      icon: Cpu,
      title: 'NEURAL CLOUD RENDERING',
      desc: 'Real-time ray tracing and DLSS 3.5 frame generation streamed directly to any device at sub-2ms latency.',
    },
    {
      icon: ShieldCheck,
      title: 'QUANTUM ASSET OWNERSHIP',
      desc: 'Smart contract verified digital items, avatar skins, and land parcels with cross-realm interoperability.',
    },
    {
      icon: Zap,
      title: 'SPATIAL NEURAL AUDIO',
      desc: 'Proprietary 3D spatial acoustic engine simulating precise sound waves in virtual environments.',
    },
    {
      icon: Globe,
      title: 'DECENTRALIZED NODES',
      desc: 'A global network of ultra-fast edge nodes ensuring 100% uptime and zero regional lag.',
    },
  ];

  const stats = [
    { label: 'ACTIVE CITIZENS', value: '2.5M+' },
    { label: 'CONNECTED NODES', value: '14,200+' },
    { label: 'VIRTUAL TRANSACTIONS', value: '$180M+' },
    { label: 'WORLD REALMS', value: '1,450+' },
  ];

  const roadmap = [
    { phase: 'PHASE 01', title: 'GENESIS LAUNCH', desc: 'Core spatial engine deployment & 100,000 genesis avatar minting.' },
    { phase: 'PHASE 02', title: 'NEON CITY EXPANSION', desc: 'Release of Sector-7 high-density virtual districts and commercial hubs.' },
    { phase: 'PHASE 03', title: 'CROSS-REALM BRIDGE', desc: 'Seamless asset porting across major VR ecosystems and mobile engines.' },
    { phase: 'PHASE 04', title: 'NEURAL LINK SYNC', desc: 'Direct brain-computer interface simulation & biometric spatial feedback.' },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-in fade-in duration-300">
      {/* Hero Header */}
      <div className="relative text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 text-red-500 bg-red-950/40 border border-red-900/40 px-3 py-1 rounded-full text-xs font-tech-mono tracking-[0.25em] uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-red-500 animate-pulse" />
          <span>CYBER OF X — THE MANIFESTO</span>
        </div>
        <h1 className="font-orbitron font-extrabold text-3xl sm:text-5xl text-white tracking-wide mb-4">
          REDESIGNING REALITY FOR THE DIGITAL AGE
        </h1>
        <p className="font-chakra text-sm sm:text-base text-gray-300 leading-relaxed">
          Cyber of X is a next-generation decentralized metaverse ecosystem where physical limitations fade, allowing creators, gamers, and visionaries to interact, trade, and build without boundaries.
        </p>
      </div>

      {/* Core Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
        {stats.map((s, idx) => (
          <div
            key={idx}
            className="p-6 rounded-xl bg-[#08080f]/90 border border-red-900/30 text-center shadow-[0_0_20px_rgba(0,0,0,0.8)] hover:border-red-500/60 transition-all duration-300"
          >
            <div className="font-orbitron font-extrabold text-2xl sm:text-4xl text-[#ff003c] glow-red-text mb-1">
              {s.value}
            </div>
            <div className="font-tech-mono text-xs text-gray-400 tracking-wider uppercase">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Core Pillars Grid */}
      <div className="mb-20">
        <div className="flex items-center space-x-2 text-red-500 mb-2">
          <Terminal className="w-4 h-4" />
          <span className="font-tech-mono text-xs tracking-[0.3em] uppercase">SYSTEM ARCHITECTURE</span>
        </div>
        <h2 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white mb-8">
          FOUR PILLARS OF OUR METAVERSE
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className="group p-6 rounded-xl bg-[#08080f]/90 border border-red-900/30 hover:border-red-500/70 transition-all duration-300 flex items-start space-x-4 shadow-[0_0_20px_rgba(0,0,0,0.8)]"
              >
                <div className="w-12 h-12 rounded-lg bg-red-950/60 border border-red-500/50 flex items-center justify-center shrink-0 text-red-400 group-hover:text-white group-hover:bg-red-600 transition-colors shadow-[0_0_15px_rgba(255,0,60,0.4)]">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-orbitron font-bold text-base text-white group-hover:text-red-400 transition-colors mb-2">
                    {p.title}
                  </h3>
                  <p className="font-chakra text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Roadmap Section */}
      <div className="mb-16">
        <div className="flex items-center space-x-2 text-red-500 mb-2">
          <Award className="w-4 h-4" />
          <span className="font-tech-mono text-xs tracking-[0.3em] uppercase">CHRONO TIMELINE</span>
        </div>
        <h2 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white mb-8">
          DEVELOPMENT ROADMAP
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roadmap.map((rm, idx) => (
            <div
              key={idx}
              className="relative p-6 rounded-xl bg-[#08080f]/90 border border-red-900/30 hover:border-red-500/60 transition-all duration-300"
            >
              <span className="inline-block px-2.5 py-1 rounded bg-red-950/60 border border-red-900/50 font-tech-mono text-[10px] text-red-400 tracking-wider mb-3">
                {rm.phase}
              </span>
              <h3 className="font-orbitron font-bold text-sm text-white mb-2">
                {rm.title}
              </h3>
              <p className="font-chakra text-xs text-gray-400 leading-relaxed">
                {rm.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-r from-red-950/60 via-black to-red-950/60 border border-red-600/50 text-center relative overflow-hidden shadow-[0_0_40px_rgba(255,0,60,0.3)]">
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <h2 className="font-orbitron font-extrabold text-2xl sm:text-4xl text-white">
            READY TO CLAIM YOUR VIRTUAL IDENTITY?
          </h2>
          <p className="font-chakra text-xs sm:text-sm text-gray-300">
            Join thousands of active explorers in Cyber of X and step into the future of digital presence.
          </p>
          <button
            onClick={onExplore}
            className="mt-4 px-8 py-3.5 rounded-full bg-red-600 hover:bg-red-500 font-orbitron font-bold text-sm text-white shadow-[0_0_25px_rgba(255,0,60,0.8)] transition-all active:scale-95"
          >
            ENTER THE METAVERSE NOW
          </button>
        </div>
      </div>
    </div>
  );
}