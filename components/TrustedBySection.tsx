import React from 'react';
import { ShieldCheck, Cpu, Globe, Radio, Layers, Flame, Zap } from 'lucide-react';

export const TrustedBySection: React.FC = () => {
  const partners = [
    { name: 'NVIDIA NEURAL', icon: Cpu, metric: 'REAL-TIME RAYTRACING' },
    { name: 'EPIC REALM', icon: Layers, metric: 'UNREAL ENGINE 5.4' },
    { name: 'SOLANA NET', icon: Zap, metric: '65K TPS SPEED' },
    { name: 'CYBER LABS', icon: ShieldCheck, metric: 'QUANTUM ENCRYPTION' },
    { name: 'SPATIAL AUDIO', icon: Radio, metric: '3D AUDIO MATRIX' },
    { name: 'GLOBAL VR', icon: Globe, metric: 'ZERO LATENCY' },
  ];

  return (
    <section className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-y border-red-900/25 bg-black/40 backdrop-blur-sm my-10 select-none">
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 text-red-500 bg-red-950/40 border border-red-900/40 px-3 py-1 rounded-full text-[10px] font-tech-mono tracking-[0.25em] uppercase mb-2">
          <Flame className="w-3.5 h-3.5 text-red-500 animate-bounce" />
          <span>POWERING THE NEXT DIMENSION</span>
        </div>
        <h3 className="font-orbitron font-bold text-lg sm:text-xl text-gray-300 tracking-widest uppercase">
          TRUSTED BY LEADING TECH & GAMING ECOSYSTEMS
        </h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {partners.map((p, idx) => {
          const IconComp = p.icon;
          return (
            <div
              key={idx}
              className="group p-4 rounded-xl bg-[#07070d] border border-red-900/20 hover:border-red-500/60 transition-all duration-300 flex flex-col items-center justify-center text-center hover:scale-105"
            >
              <div className="w-10 h-10 rounded-full bg-red-950/50 border border-red-500/40 flex items-center justify-center mb-2 text-red-400 group-hover:text-white group-hover:bg-red-600 transition-colors shadow-[0_0_10px_rgba(255,0,60,0.3)]">
                <IconComp className="w-5 h-5" />
              </div>
              <span className="font-orbitron font-bold text-xs text-white tracking-wider group-hover:text-red-400 transition-colors">
                {p.name}
              </span>
              <span className="text-[9px] font-tech-mono text-gray-500 mt-1 uppercase">
                {p.metric}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
