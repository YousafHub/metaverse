'use client'
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, ArrowRight, Menu, X, Shield, ChevronRight } from 'lucide-react';
import { NavLink } from '@/lib/types';

interface NavbarProps {
  navLinks: NavLink[];
  activeLink?: string;
  onSelectNav: (id: string) => void;
  onOpenSearch: () => void;
  onJoinUs: () => void;
  isMobileOpenExternal?: boolean;
  onToggleMobileExternal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  navLinks,
  activeLink,
  onSelectNav,
  onOpenSearch,
  onJoinUs,
  isMobileOpenExternal,
  onToggleMobileExternal,
}) => {
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);
  const pathname = usePathname();

  const isMenuOpen = isMobileOpenExternal !== undefined ? isMobileOpenExternal : internalMobileOpen;

  const toggleMenu = () => {
    if (onToggleMobileExternal) {
      onToggleMobileExternal();
    } else {
      setInternalMobileOpen((prev) => !prev);
    }
  };

  const handleNavClick = (id: string) => {
    onSelectNav(id);
    if (isMobileOpenExternal !== undefined && onToggleMobileExternal) {
      onToggleMobileExternal();
    } else {
      setInternalMobileOpen(false);
    }
  };

  const isActive = (id: string) => {
    if (activeLink) {
      return id === activeLink;
    }
    if (id === 'home') return pathname === '/';
    return pathname === `/${id}`;
  };

  const getRoute = (id: string) => {
    if (id === 'home') return '/';
    return `/${id}`;
  };

  return (
    <>
      {/* Navbar Header */}
      <header className="fixed top-0 left-16 md:left-20 right-0 h-20 z-40 bg-[#040407]/90 backdrop-blur-md border-b border-red-900/20 flex items-center justify-between px-4 sm:px-6 md:px-12 select-none">
        {/* Brand Logo */}
        <Link 
          href="/"
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-2 sm:space-x-3 cursor-pointer group"
        >
          <div className="relative w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-red-950/80 border border-red-600/80 rounded group-hover:shadow-[0_0_15px_rgba(255,0,60,0.8)] transition-all duration-300">
            <div className="relative w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
              <span className="absolute w-4 sm:w-5 h-0.5 bg-red-500 rotate-45 group-hover:bg-red-400 transition-colors" />
              <span className="absolute w-4 sm:w-5 h-0.5 bg-red-500 -rotate-45 group-hover:bg-red-400 transition-colors" />
              <span className="w-1.5 h-1.5 bg-white rounded-full z-10 shadow-[0_0_8px_#ff003c]" />
            </div>
          </div>

          <span className="font-orbitron font-bold text-base sm:text-lg md:text-xl tracking-wider text-white group-hover:text-red-400 transition-colors">
            CYBER OF X
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {navLinks.map((link) => {
            const active = isActive(link.id);
            return (
              <Link
                key={link.id}
                href={getRoute(link.id)}
                onClick={() => handleNavClick(link.id)}
                className={`relative py-2 text-xs md:text-sm font-orbitron font-semibold tracking-widest uppercase transition-all duration-200 ${
                  active
                    ? 'text-white glow-red-text'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
                {active && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center space-x-1">
                    <div className="w-4 h-0.5 bg-red-600 shadow-[0_0_8px_#ff003c]" />
                  </div>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          <button
            onClick={onOpenSearch}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/60 border border-red-900/40 hover:border-red-500/80 hover:bg-red-950/40 text-gray-300 hover:text-white flex items-center justify-center transition-all duration-300 hover:scale-105 group"
            title="Search"
            aria-label="Search"
          >
            <Search className="w-4 h-4 group-hover:text-red-400 transition-colors" />
          </button>

          <button
            onClick={onJoinUs}
            className="hidden sm:flex relative group overflow-hidden rounded-full bg-gradient-to-r from-[#ff1a53] to-[#ff003c] px-4 sm:px-6 py-2 sm:py-2.5 items-center space-x-2 text-xs md:text-sm font-orbitron font-bold text-white shadow-[0_0_20px_rgba(255,0,60,0.5)] hover:shadow-[0_0_30px_rgba(255,0,60,0.8)] transition-all duration-300 active:scale-95"
          >
            <span className="tracking-wider">JOIN US</span>
            <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-black/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </div>
          </button>

          <button
            onClick={toggleMenu}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-red-950/60 border border-red-600/60 hover:border-red-500 text-white flex items-center justify-center transition-all duration-300 active:scale-95 shadow-[0_0_12px_rgba(255,0,60,0.3)]"
            title="Toggle Navigation Menu"
            aria-label="Toggle Navigation Menu"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-red-400" />
            ) : (
              <Menu className="w-5 h-5 text-red-400" />
            )}
          </button>
        </div>
      </header>

      {/* ✅ Mobile Menu - Separate from header */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 top-20 z-50 bg-[#040407]/98 backdrop-blur-xl overflow-y-auto lg:hidden"
          style={{ height: 'calc(100vh - 5rem)' }}
        >
          <div className="min-h-full flex flex-col justify-between p-6 pb-8">
            {/* Navigation Links */}
            <div className="flex flex-col space-y-3">
              <div className="flex items-center justify-between pb-3 border-b border-red-900/30">
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-red-500" />
                  <span className="font-tech-mono text-xs text-red-400 tracking-widest uppercase">
                    CYBER MATRIX NAVIGATION
                  </span>
                </div>
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              </div>

              <div className="flex flex-col space-y-2 pt-2">
                {navLinks.map((link) => {
                  const active = isActive(link.id);
                  return (
                    <Link
                      key={link.id}
                      href={getRoute(link.id)}
                      onClick={() => handleNavClick(link.id)}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-lg border font-orbitron font-semibold text-sm tracking-widest uppercase transition-all duration-200 ${
                        active
                          ? 'bg-red-950/80 border-red-500 text-white shadow-[0_0_15px_rgba(255,0,60,0.4)]'
                          : 'bg-black/40 border-red-900/20 text-gray-300 hover:text-white hover:border-red-600/50 hover:bg-red-950/30'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-red-500 shadow-[0_0_8px_#ff003c]' : 'bg-gray-600'}`} />
                        <span>{link.label}</span>
                      </div>
                      <ChevronRight className={`w-4 h-4 ${active ? 'text-red-400 translate-x-1' : 'text-gray-600'} transition-transform`} />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-red-900/30 flex flex-col space-y-3">
              <button
                onClick={() => {
                  onJoinUs();
                  if (isMobileOpenExternal !== undefined && onToggleMobileExternal) {
                    onToggleMobileExternal();
                  } else {
                    setInternalMobileOpen(false);
                  }
                }}
                className="w-full py-3.5 rounded-lg bg-gradient-to-r from-[#ff1a53] to-[#ff003c] text-white font-orbitron font-bold text-sm tracking-wider flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(255,0,60,0.6)]"
              >
                <span>JOIN CYBER OF X</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  onOpenSearch();
                  if (isMobileOpenExternal !== undefined && onToggleMobileExternal) {
                    onToggleMobileExternal();
                  } else {
                    setInternalMobileOpen(false);
                  }
                }}
                className="w-full py-3 rounded-lg bg-black/60 border border-red-900/40 text-gray-300 font-orbitron text-xs tracking-wider flex items-center justify-center space-x-2 hover:border-red-500"
              >
                <Search className="w-4 h-4 text-red-400" />
                <span>SEARCH DATABASE</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};