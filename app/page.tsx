'use client'
import { useState } from 'react';
import { Play } from 'lucide-react';
import { StatsDock } from '@/components/StatsDock';
import { MarketplaceSection } from '@/components/MarketplaceSection';
import { TrustedBySection } from '@/components/TrustedBySection';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { SlideData } from '@/lib/types';

export default function HomePage() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const slides: SlideData[] = [
    {
      id: '01',
      title: 'METAVERSE',
      subtitle: 'ENTER THE NEXT DIMENSION',
      eyebrow: 'WHERE IMAGINATION MEETS REALITY',
      tagline: 'CYBER OF X',
      leftDesc:
        'Step into multi-layered cyberpunk realms with real-time neural rendering and zero-latency spatial simulation.',
      rightDesc:
        'Connect your avatar across decentralized worlds with quantum smart asset ownership and high-speed combat.',
      activeUsers: '+15M',
      gamesOnline: '+25K',
    },
    {
      id: '02',
      title: 'METAVERSE',
      subtitle: 'EXPLORE NEON CITIES',
      eyebrow: 'UNBOUND REALMS & ZERO BOUNDARIES',
      tagline: 'NEON REALM',
      leftDesc:
        'Step into multi-layered cyberpunk megacities where neural networks power high-speed racing and combat.',
      rightDesc:
        'Connect your avatar across decentralized worlds with zero latency spatial audio and real-time physics.',
      activeUsers: '+22M',
      gamesOnline: '+40K',
    },
    {
      id: '03',
      title: 'METAVERSE',
      subtitle: 'TRADE & CONQUER',
      eyebrow: 'NEXT-GEN CYBER MARKETPLACE',
      tagline: 'COMMUNITY MATRIX',
      leftDesc:
        'Trade rare skins, weapons, and virtual estates with instant smart contract settlements.',
      rightDesc:
        'Form alliances with global clans and dominate competitive arena leagues in Cyber of X.',
      activeUsers: '+35M',
      gamesOnline: '+60K',
    },
    {
      id: '04',
      title: 'METAVERSE',
      subtitle: 'SQUAD ALLIANCES',
      eyebrow: 'REAL-TIME MULTIPLAYER SIMULATION',
      tagline: 'THE FUTURE',
      leftDesc:
        'Join millions of creators building the next generation of virtual experience and games.',
      rightDesc:
        'Unmatched visual fidelity rendered via cloud ray-tracing direct to any device.',
      activeUsers: '+50M',
      gamesOnline: '+85K',
    },
  ];

  const currentSlide = slides[currentSlideIndex];

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenExplore = () => {
    showToast('Opening Explore...');
  };

  return (
    <>
      {/* ✅ BACKGROUND VIDEO LAYER - FIXED POSITIONING */}
      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden flex items-center justify-center">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute min-w-full min-h-full w-auto h-auto object-cover object-center opacity-85 translate-y-24 sm:translate-y-24 lg:translate-y-36 scale-105 pointer-events-none mix-blend-screen"
        >
          <source
            src="https://res.cloudinary.com/dyi3afgq4/video/upload/v1785007474/kling_20260726_Image_to_Video_i_want_the_805_0_w1kvgx.mp4"
            type="video/mp4"
          />
        </video>

        {/* Ambient Red Glow Overlay positioned behind video */}
        <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-radial from-red-600/30 via-red-900/10 to-transparent blur-[90px] rounded-full mix-blend-screen pointer-events-none" />
        
        {/* Subtle Vignette & Grid Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 pointer-events-none" />
        <div className="absolute inset-0 bg-cyber-grid opacity-15 pointer-events-none" />
        <div className="absolute inset-0 bg-cyber-lines opacity-10 pointer-events-none" />
      </div>

      {/* HERO SECTION - Everything inside one container */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2 flex flex-col min-h-[calc(100vh-5rem)]">
        
        {/* Eyebrow / Header Info Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-2 sm:mb-4 gap-2">
          {/* Left Eyebrow */}
          <div className="flex items-center space-x-2">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping" />
            <span className="font-tech-mono text-[10px] sm:text-xs text-gray-400 tracking-[0.3em] uppercase">
              {currentSlide.subtitle}
            </span>
          </div>

          {/* Right Eyebrow Info + Slide Index Number */}
          <div className="flex items-center space-x-4 self-end sm:self-auto">
            <span className="font-tech-mono text-[10px] sm:text-xs text-gray-400 tracking-[0.25em] uppercase hidden md:inline">
              {currentSlide.eyebrow}
            </span>

            <div className="flex items-center space-x-2">
              <span className="font-orbitron font-extrabold text-sm sm:text-base text-red-500 tracking-widest">
                {currentSlide.id}
              </span>

              {/* Status Indicator Boxes */}
              <div className="flex items-center space-x-1">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrentSlideIndex(idx)}
                    className={`w-2 h-2 rounded-xs transition-all ${
                      idx === currentSlideIndex
                        ? 'bg-red-500 shadow-[0_0_8px_#ff003c]'
                        : 'bg-red-950/80 border border-red-900/40 hover:bg-red-800/50'
                    }`}
                    title={`Slide ${s.id}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* METAVERSE Title */}
        <div className="relative my-2 sm:my-4 select-none text-center z-0 overflow-hidden w-full px-1 sm:px-2">
          <h1 className="metaverse-title text-[6.8vw] min-[400px]:text-[7.4vw] sm:text-[8.5vw] md:text-[8.8vw] lg:text-[108px] xl:text-[132px] 2xl:text-[155px] leading-[0.88] uppercase tracking-tighter sm:tracking-[-0.02em] transition-all duration-500 opacity-95 whitespace-nowrap mx-auto w-full text-center">
            {currentSlide.title}
          </h1>
        </div>

        {/* Sub-Hero Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 my-6 md:my-8 max-w-6xl mx-auto px-2 relative z-30">
          {/* Left Column: CYBER OF X */}
          <div className="flex flex-col items-start justify-between space-y-4">
            <div>
              <h2 className="font-orbitron font-bold text-xl sm:text-2xl text-[#ff003c] tracking-widest uppercase glow-red-text mb-3">
                {currentSlide.tagline}
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-chakra max-w-md">
                {currentSlide.leftDesc}
              </p>
            </div>

            {/* EXPLORE NOW Button */}
            <button
              onClick={handleOpenExplore}
              className="group relative mt-2 flex items-center space-x-3 bg-black/80 hover:bg-red-950/60 border border-red-600/70 hover:border-red-500 px-6 py-3 clip-chamfer-btn transition-all duration-300 shadow-[0_0_20px_rgba(255,0,60,0.3)] hover:shadow-[0_0_30px_rgba(255,0,60,0.7)] active:scale-95"
            >
              <span className="font-orbitron font-bold text-xs sm:text-sm tracking-wider text-white group-hover:text-red-400 transition-colors">
                EXPLORE NOW
              </span>
              <div className="flex items-center space-x-1 pl-2">
                <span className="w-1 h-3 bg-red-600 transform -skew-x-12 group-hover:bg-red-400 transition-colors" />
                <span className="w-1 h-3 bg-red-600/70 transform -skew-x-12 group-hover:bg-red-400/80 transition-colors" />
                <span className="w-1 h-3 bg-red-900/50 transform -skew-x-12 group-hover:bg-red-500/50 transition-colors" />
              </div>
            </button>
          </div>

          {/* Right Column: THE FUTURE */}
          <div className="flex flex-col items-start md:items-end justify-between space-y-4 text-left md:text-right">
            <div>
              <h2 className="font-orbitron font-bold text-xl sm:text-2xl text-[#ff003c] tracking-widest uppercase glow-red-text mb-3">
                THE FUTURE
              </h2>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-chakra max-w-md">
                {currentSlide.rightDesc}
              </p>
            </div>

            {/* WATCH TRAILER Button */}
            <button
              onClick={() => setIsTrailerOpen(true)}
              className="group relative mt-2 flex items-center space-x-3 bg-black/80 hover:bg-red-950/60 border border-red-600/70 hover:border-red-500 px-6 py-3 clip-chamfer-btn transition-all duration-300 shadow-[0_0_20px_rgba(255,0,60,0.3)] hover:shadow-[0_0_30px_rgba(255,0,60,0.7)] active:scale-95"
            >
              <div className="w-5 h-5 rounded-full bg-red-950 border border-red-500/80 flex items-center justify-center group-hover:bg-red-600 group-hover:border-red-400 transition-colors">
                <Play className="w-2.5 h-2.5 text-red-400 group-hover:text-white fill-current ml-0.5" />
              </div>
              <span className="font-orbitron font-bold text-xs sm:text-sm tracking-wider text-white group-hover:text-red-400 transition-colors">
                WATCH TRAILER
              </span>
            </button>
          </div>
        </div>

        {/* ✅ STATS DOCK - INSIDE HERO SECTION, WITH BLACK BACKGROUND */}
        <div className="relative z-30 mt-auto pt-8 pb-4">
          <div className="bg-black/90 border border-red-900/30 rounded-xl p-3 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
            <StatsDock
              activeUsers={currentSlide.activeUsers}
              gamesOnline={currentSlide.gamesOnline}
              onNextSlide={handleNextSlide}
              onStatClick={(statId: string) => showToast(`Selected ${statId.replace('-', ' ').toUpperCase()}`)}
            />
          </div>
        </div>
      </div>

      {/* Additional Sections below Hero */}
      <div className="relative z-30 bg-[#040407]/95 border-t border-red-900/30">
        <MarketplaceSection
          onBuyItem={(title: string, price: string) => showToast(`Initiated Purchase: ${title} [${price}]`)}
        />
        <TrustedBySection />
        <TestimonialsSection />
      </div>

      {/* Footer */}
      <footer className="relative z-30 border-t border-red-900/30 py-10 px-6 md:px-12 bg-black/90 text-gray-400">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 rounded bg-red-600 flex items-center justify-center font-orbitron font-bold text-white text-xs">
              X
            </div>
            <span className="font-orbitron font-bold text-white tracking-widest text-sm">
              CYBER OF X METAVERSE © 2026
            </span>
          </div>
          <div className="flex items-center space-x-6 text-xs font-tech-mono">
            <button onClick={() => showToast('Terms of Service')} className="hover:text-red-400 transition-colors">
              TERMS
            </button>
            <button onClick={() => showToast('Privacy Policy')} className="hover:text-red-400 transition-colors">
              PRIVACY
            </button>
            <button onClick={() => showToast('Security Docs')} className="hover:text-red-400 transition-colors">
              SECURITY
            </button>
            <button onClick={() => showToast('System Status: 100% Online')} className="text-red-500 hover:text-red-400 transition-colors flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span>SYSTEM ONLINE</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg bg-red-950/90 border border-red-500 text-xs font-tech-mono text-white shadow-[0_0_20px_rgba(255,0,60,0.6)] animate-in fade-in slide-in-from-bottom-2">
          {toastMessage}
        </div>
      )}
    </>
  );
}