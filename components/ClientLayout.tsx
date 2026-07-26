'use client'
import { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Navbar } from '@/components/Navbar';
import { TrailerModal } from '@/components/TrailerModal';
import { SearchOverlay } from '@/components/SearchOverlay';
import { JoinModal } from '@/components/JoinModal';
import { NavLink } from '@/lib/types';

interface ClientLayoutProps {
  children: React.ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isJoinOpen, setIsJoinOpen] = useState(false);
  const [joinModalTitle, setJoinModalTitle] = useState('JOIN CYBER OF X');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('home');

  const navLinks: NavLink[] = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'services', label: 'SERVICES' },
    { id: 'marketplace', label: 'MARKETPLACE' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenExplore = () => {
    setJoinModalTitle('EXPLORE DIMENSION');
    setIsJoinOpen(true);
  };

  const handleOpenJoin = () => {
    setJoinModalTitle('JOIN CYBER OF X');
    setIsJoinOpen(true);
  };

  return (
    <>
      {/* Left Rail Sidebar */}
      <Sidebar
        onFollowClick={(platform: string) => {
          if (platform === 'menu') {
            setIsMobileMenuOpen((prev) => !prev);
          } else {
            showToast(`Opening ${platform}...`);
          }
        }}
      />

      {/* Top Navbar */}
      <Navbar
        navLinks={navLinks}
        activeLink={activeNav}
        onSelectNav={(id: string) => {
          setActiveNav(id);
          showToast(`Navigated to ${id.toUpperCase()}`);
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
        onJoinUs={handleOpenJoin}
        isMobileOpenExternal={isMobileMenuOpen}
        onToggleMobileExternal={() => setIsMobileMenuOpen((prev) => !prev)}
      />

      {/* Main Content */}
      <main className="relative z-20 pl-16 md:pl-20 pt-20 flex flex-col min-h-screen">
        {children}
      </main>

      {/* Modals & Overlays */}
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      <JoinModal
        isOpen={isJoinOpen}
        onClose={() => setIsJoinOpen(false)}
        title={joinModalTitle}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-lg bg-red-950/90 border border-red-500 text-xs font-tech-mono text-white shadow-[0_0_20px_rgba(255,0,60,0.6)] animate-in fade-in slide-in-from-bottom-2">
          {toastMessage}
        </div>
      )}
    </>
  );
}