import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import SmartCollarVideoSimulator from './components/SmartCollarVideoSimulator';
import Capabilities from './components/Capabilities';
import DashboardDemo from './components/DashboardDemo';
import AnalyticsPromo from './components/AnalyticsPromo';
import Outcomes from './components/Outcomes';
import Testimonials from './components/Testimonials';
import PricingCalculator from './components/PricingCalculator';
import DemoForm from './components/DemoForm';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isDashboardStandalone, setIsDashboardStandalone] = useState<boolean>(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    const root = window.document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  // Auto-scroll logic observer to highlight relevant Navbar items during desktop scroll
  useEffect(() => {
    if (isDashboardStandalone) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      
      const sections = [
        { id: 'features', top: document.getElementById('features')?.offsetTop || 0 },
        { id: 'dashboard', top: document.getElementById('dashboard-preview')?.offsetTop || 0 },
        { id: 'analytics', top: document.getElementById('analytics')?.offsetTop || 0 },
        { id: 'pricing', top: document.getElementById('pricing')?.offsetTop || 0 },
      ];

      const currentSection = sections.reduce((acc, curr) => {
        if (scrollPosition >= curr.top) {
          return curr.id;
        }
        return acc;
      }, 'home');

      setActiveTab(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDashboardStandalone]);

  // Smooth scroll triggers
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(
      sectionId === 'features' ? 'features' :
      sectionId === 'dashboard' ? 'dashboard-preview' :
      sectionId === 'analytics' ? 'analytics' :
      sectionId === 'pricing' ? 'pricing' : ''
    );
    
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Immediate jump-locks for pricing inputs or actions
  const handleScrollToDemo = () => {
    const el = document.getElementById('demo-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans selection:bg-emerald-500 selection:text-black transition-colors duration-300">
      
      {/* Universal navigation headers */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onNavigate={handleScrollToSection}
        onToggleDashboardStandalone={setIsDashboardStandalone}
        isDashboardStandalone={isDashboardStandalone}
        theme={theme}
        onToggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
      />

      <AnimatePresence mode="wait">
        {isDashboardStandalone ? (
          
          /* VIEW A: Standalone Simulated Mission Control Applet */
          <motion.main
            key="standalone-dashboard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="bg-zinc-950 min-h-[calc(100vh-4rem)]"
          >
            {/* Embedded simulation with customized action header */}
            <div className="bg-zinc-900 border-b border-zinc-850 px-4 py-3 flex items-center justify-between select-none">
              <div className="flex items-center space-x-3 text-xs">
                <span className="text-zinc-550 font-bold uppercase tracking-wider">Holographic Simulated Environment</span>
                <span className="text-zinc-650">|</span>
                <span className="text-zinc-400">Press back arrow to exit anytime</span>
              </div>
              
              <button 
                onClick={() => setIsDashboardStandalone(false)}
                className="text-xs font-semibold text-emerald-400 hover:text-white transition-colors cursor-pointer"
              >
                &larr; Return to main site
              </button>
            </div>

            <DashboardDemo standalone={true} />
          </motion.main>

        ) : (

          /* VIEW B: Fully-Featured Content-Rich Brand Landing page */
          <motion.main
            key="landing-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Above the fold intro */}
            <Hero 
              onStartMonitoring={handleScrollToDemo}
              onWatchDemo={() => handleScrollToSection('dashboard')}
            />

            {/* Continuous Logo Cloud */}
            <LogoCloud />

            {/* 8 Systems grids */}
            <Capabilities />

            {/* Interactive Animated Computer Vision Cow & Collar Video Simulator */}
            <SmartCollarVideoSimulator />

            {/* Interactive Embedded Live Dashboard replica */}
            <section className="bg-zinc-950 border-t border-zinc-900/40 relative">
              <div className="absolute left-10 top-1/4 -z-10 h-80 w-80 rounded-full bg-emerald-500/[0.02] blur-3xl" />
              <DashboardDemo standalone={false} />
            </section>

            {/* AI correlation training stats and Heatmaps */}
            <AnalyticsPromo />

            {/* Farm statistics and productivity boost */}
            <Outcomes />

            {/* Ramesh, Anjali, Vikram speech bubble review cards */}
            <Testimonials />

            {/* Pricing tiers and custom cow ROI sliders */}
            <PricingCalculator 
              onPlanSelected={(planName, herdSize) => {
                const el = document.getElementById('demo-section');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
            />

            {/* Standard India-wide lead collector demo scheduler */}
            <div id="demo-section">
              <DemoForm />
            </div>

            {/* Bottom site sections */}
            <Footer />

          </motion.main>
        )}
      </AnimatePresence>

      <Analytics />
    </div>
  );
}
