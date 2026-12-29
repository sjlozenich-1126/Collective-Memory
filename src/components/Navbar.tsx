import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ActiveRoute } from '../types/archive';

interface NavbarProps {
  route: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  savedCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  route,
  onNavigate,
  savedCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; target: ActiveRoute; isActive: boolean }[] = [
    {
      label: 'Story',
      target: { view: 'home' },
      isActive: route.view === 'home' || route.view === 'article' || route.view === 'timeline',
    },
    {
      label: 'Memory Bank',
      target: { view: 'memory-bank' },
      isActive: route.view === 'memory-bank',
    },
    {
      label: 'Coherence',
      target: { view: 'framework' },
      isActive: route.view === 'framework',
    },
    {
      label: savedCount > 0 ? `Saved (${savedCount})` : 'Saved',
      target: { view: 'saved' },
      isActive: route.view === 'saved',
    },
  ];

  const handleLinkClick = (target: ActiveRoute) => {
    onNavigate(target);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0d0d0c]/95 backdrop-blur-md border-b border-[#ece6da]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center gap-6">
        {/* Zone 1: Single wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick({ view: 'home' })}
          className="font-display text-2xl font-bold tracking-[0.06em] uppercase text-[#ece6da] hover:text-[#c59b57] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c83e32]"
        >
          Demopocrisy
        </button>

        {/* Zone 2: Right-justified compact single-line nav links */}
        <nav
          aria-label="Primary archive navigation"
          className="hidden md:flex ml-auto items-center gap-5 text-xs font-mono tracking-wider"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.target)}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c83e32] ${
                item.isActive
                  ? 'text-[#ece6da] font-medium'
                  : 'text-[#b5aea0] hover:text-[#ece6da]'
              }`}
            >
              {item.label}
              <span
                className={`absolute left-0 right-0 -bottom-0.5 h-px transition-opacity duration-200 ${
                  item.isActive ? 'bg-[#c83e32] opacity-100' : 'opacity-0'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Mobile drawer trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden ml-auto inline-flex items-center justify-center w-11 h-11 text-[#ece6da] border border-[#ece6da]/15 hover:bg-[#1c1b19] transition-colors cursor-pointer shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#ece6da]/12 bg-[#121110] px-5 py-5">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className={`text-left py-2.5 px-2 font-mono text-xs tracking-wider border-b border-[#ece6da]/8 last:border-b-0 cursor-pointer ${
                  item.isActive ? 'text-[#c83e32] font-medium' : 'text-[#ece6da]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
