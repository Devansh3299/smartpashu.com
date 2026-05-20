import React from 'react';
import { Menu, X, Radio, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SmartPashuLogo from './SmartPashuLogo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onNavigate: (sectionId: string) => void;
  onToggleDashboardStandalone: (show: boolean) => void;
  isDashboardStandalone: boolean;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  onNavigate,
  onToggleDashboardStandalone,
  isDashboardStandalone,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { id: 'features', label: 'Features' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'analytics', label: 'AI Analytics' },
    { id: 'pricing', label: 'Pricing' },
  ];

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    if (isDashboardStandalone) {
      onToggleDashboardStandalone(false);
      // Wait for transition, then scroll
      setTimeout(() => {
        onNavigate(sectionId);
      }, 100);
    } else {
      if (sectionId === 'dashboard') {
        onNavigate('dashboard-preview');
      } else {
        onNavigate(sectionId);
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo and Brand */}
        <div 
          className="flex cursor-pointer items-center"
          onClick={() => {
            onToggleDashboardStandalone(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <SmartPashuLogo />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-sm font-medium transition-colors hover:text-white cursor-pointer ${
                activeTab === item.id && !isDashboardStandalone
                  ? 'text-emerald-400 font-semibold'
                  : 'text-zinc-400'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Action buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={onToggleTheme}
            className="p-1.5 rounded-full border border-zinc-800 hover:border-zinc-700 bg-zinc-900/60 text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center"
            title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-emerald-500" />
            )}
          </button>

          <div className="flex items-center space-x-2 rounded-full bg-zinc-900 border border-zinc-800 px-3.5 py-1 text-xs text-emerald-500">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            <span className="font-semibold select-none">12,847 cows live</span>
          </div>

          <button 
            onClick={() => onToggleDashboardStandalone(!isDashboardStandalone)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all border ${
              isDashboardStandalone 
                ? 'bg-zinc-900 text-white border-zinc-700 hover:bg-zinc-800' 
                : 'bg-emerald-500 text-black border-transparent hover:bg-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
            }`}
          >
            {isDashboardStandalone ? 'Back to Site' : 'Launch Demo'}
          </button>
        </div>

        {/* Mobile menu and live badge */}
        <div className="flex items-center space-x-2.5 md:hidden">
          <button
            onClick={onToggleTheme}
            className="p-1.5 rounded-full border border-[var(--border-color)] bg-zinc-900/50 text-zinc-400 hover:text-white transition-all flex items-center justify-center cursor-pointer"
            title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-emerald-400" />
            )}
          </button>

          <div className="flex items-center space-x-1 rounded-full bg-zinc-900 border border-zinc-800 px-2.5 py-0.5 text-[11px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span className="font-medium">12k live</span>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-zinc-800 bg-zinc-950 md:hidden"
          >
            <div className="space-y-1.5 px-4 py-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="block w-full rounded-lg px-3 py-2 text-left text-base font-medium text-zinc-300 hover:bg-zinc-900 hover:text-white"
                >
                  {item.label}
                </button>
              ))}
              <div className="border-t border-zinc-800/80 my-3 pt-3 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onToggleDashboardStandalone(true);
                  }}
                  className="flex w-full items-center justify-center rounded-xl bg-emerald-500 py-2.5 text-center text-sm font-semibold text-black hover:bg-emerald-400"
                >
                  Launch App Dashboard
                </button>
                <div className="flex items-center justify-center space-x-2 text-xs text-zinc-500 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span>Currently tracking 12,847 cows in India</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
