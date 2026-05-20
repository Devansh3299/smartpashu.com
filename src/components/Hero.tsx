import React from 'react';
import { Play, ArrowRight, Activity, Thermometer, Calendar, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onStartMonitoring: () => void;
  onWatchDemo: () => void;
}

export default function Hero({ onStartMonitoring, onWatchDemo }: HeroProps) {
  // Simple state for live pulsing heart rate simulation
  const [pulseHr, setPulseHr] = React.useState(72);
  const [pulseTemp, setPulseTemp] = React.useState(38.6);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setPulseHr(prev => {
        const diff = Math.random() > 0.5 ? 1 : -1;
        const next = prev + diff;
        return next > 75 ? 72 : next < 69 ? 71 : next;
      });
      setPulseTemp(prev => {
        const jitter = (Math.random() - 0.5) * 0.1;
        const next = Number((prev + jitter).toFixed(1));
        return next > 38.8 ? 38.6 : next < 38.4 ? 38.5 : next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-zinc-950 pb-20 pt-16 lg:pb-28 lg:pt-24 select-none">
      {/* Background accents */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />
      <div className="absolute right-1/4 bottom-1/4 -z-10 h-96 w-96 rounded-full bg-teal-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex self-center lg:self-start items-center space-x-2 rounded-full bg-zinc-900/95 border border-zinc-800 px-3 py-1.5 text-xs text-zinc-300 backdrop-blur"
            >
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold text-emerald-400">Live</span>
              <span className="text-zinc-500">•</span>
              <span>12,847 cows monitored right now</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl"
            >
              AI-Powered Cow Health <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 bg-clip-text text-transparent">
                for thoughtful farms.
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 max-w-xl text-base text-zinc-400 sm:text-lg md:text-xl lg:mx-0 mx-auto"
            >
              Smart livestock intelligence for modern dairy farms. IoT sensors + neural networks detect disease 72 hours before symptoms — protecting your herd and your profit.
            </motion.p>

            {/* Interactive Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button 
                onClick={onStartMonitoring}
                className="group relative flex w-full sm:w-auto items-center justify-center rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-black border-none hover:bg-emerald-400 cursor-pointer transition-all duration-200 shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_35px_rgba(16,185,129,0.45)] whitespace-nowrap"
              >
                Start Monitoring
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              
              <button 
                onClick={onWatchDemo}
                className="flex w-full sm:w-auto items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 px-6 py-3 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <Play className="mr-2 h-4 w-4 text-emerald-400 fill-emerald-400" />
                Watch live demo
              </button>
            </motion.div>

            {/* Micro Stats Row */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-12 grid grid-cols-3 gap-4 border-t border-zinc-900 pt-8"
            >
              <div>
                <p className="text-2xl font-black text-white sm:text-3xl">12,847+</p>
                <p className="mt-1 text-xs font-semibold text-zinc-500 uppercase tracking-widest">Cows Monitored</p>
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-400 sm:text-3xl">97%</p>
                <p className="mt-1 text-xs font-semibold text-zinc-500 uppercase tracking-widest">Detection Acc.</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white sm:text-3xl">18%</p>
                <p className="mt-1 text-xs font-semibold text-zinc-500 uppercase tracking-widest">Avg Yield Boost</p>
              </div>
            </motion.div>
          </div>

          {/* Right Graphical Column: Cow Hologram Device Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4 backdrop-blur-md shadow-2xl"
              style={{ contentVisibility: 'auto' }}
            >
              {/* Device Header */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Lakshmi #042</span>
                </div>
                <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400 uppercase border border-emerald-500/20">
                  ● LIVE FEED
                </span>
              </div>

              {/* Cow Graphic Asset Container (Elegant Dark Neon representation of Smart Collar) */}
              <div className="relative mt-4 flex h-52 w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-b from-zinc-900 to-zinc-950 border border-zinc-900 p-2">
                
                {/* Simulated Cow SVG illustration */}
                <svg viewBox="0 0 120 120" className="h-44 w-44 text-zinc-500" fill="none" stroke="currentColor" strokeWidth="1.5">
                  {/* Subtle technical overlay background grids */}
                  <circle cx="60" cy="60" r="50" strokeDasharray="3 3" className="stroke-zinc-800" />
                  <circle cx="60" cy="60" r="30" strokeDasharray="5 5" className="stroke-zinc-800/80" />
                  <line x1="60" y1="5" x2="60" y2="115" className="stroke-zinc-900" />
                  <line x1="5" y1="60" x2="115" y2="60" className="stroke-zinc-900" />

                  {/* Right facing profile cow ear representation */}
                  <path 
                    d="M50 14 C48 10 32 15 28 21 C23 27 21 34 26 39 C31 44 42 38 46 34 L50 25 Z" 
                    className="stroke-zinc-700" 
                  />
                  
                  {/* Cow head profile facing right layout matching SmartPashuLogo exactly */}
                  <path 
                    d="M32 30 
                       C26 33, 21 44, 25 50 
                       C28 54, 30 52, 35 48
                       C42 42, 45 42, 48 45
                       C52 48, 54 62, 58 68
                       C61 72, 65 74, 76 75
                       C84 76, 92 68, 96 60
                       C100 52, 98 48, 92 46
                       C86 44, 82 45, 80 43
                       C76 40, 72 26, 60 20
                       C50 15, 38 24, 32 30 Z" 
                    className="stroke-zinc-500" 
                    strokeWidth="1.5"
                  />

                  {/* Curved Left Horn */}
                  <path 
                    d="M48 22 C48 12, 40 8, 43 2 C44 0, 52 1, 54 13 Z" 
                    className="stroke-zinc-700"
                  />
                  {/* Curved Right Horn */}
                  <path 
                    d="M56 18 C58 9, 52 5, 57 0 C58 -1, 64 2, 63 11 C61 14, 58 16, 56 18 Z" 
                    className="stroke-emerald-500/50"
                  />

                  {/* Snout Details and Muzzle profile */}
                  <path 
                    d="M86 47 C89 48, 93 49, 94 53 C95 56, 91 59, 87 58 C84 57, 83 55, 84 52" 
                    className="stroke-zinc-650"
                  />

                  {/* Majestic Intelligent Radar Eye */}
                  <circle cx="65" cy="38" r="3" className="fill-zinc-600 stroke-none" />
                  <circle cx="66" cy="37" r="1.2" className="fill-white stroke-none" />

                  {/* SMART COLLAR: Glowing highlight across cow cervix / neck */}
                  <path 
                    d="M31 54 C30 57, 33 67, 37 75 C42 83, 48 90, 53 94" 
                    stroke="url(#collarGlow)" 
                    strokeWidth="3.5" 
                    strokeLinecap="round" 
                    className="drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" 
                  />

                  {/* Gradients */}
                  <defs>
                    <linearGradient id="collarGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#10b981" />
                      <stop offset="50%" stopColor="#06b6d4" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Real-time floating status overlay tags */}
                <div className="absolute left-3 top-3 rounded-md bg-zinc-950/80 px-2 py-1 text-[10px] font-bold text-zinc-400 border border-zinc-800">
                  Collar Model X-8
                </div>

                <div className="absolute right-3 bottom-3 flex items-center space-x-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400 border border-emerald-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>Active & Resting</span>
                </div>
              </div>

              {/* Dynamic Health Telemetries */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                
                {/* Heart Rate Block */}
                <div className="rounded-xl bg-zinc-950/70 border border-zinc-800 p-3 flex items-center space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 text-red-400 border border-red-500/10">
                    <Activity className="h-4.5 w-4.5 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-zinc-500 uppercase">Heart Rate</p>
                    <p className="text-base font-bold text-white tracking-tight">
                      {pulseHr} <span className="text-xs text-zinc-500 font-normal">bpm</span>
                    </p>
                  </div>
                </div>

                {/* Body Temperature Block */}
                <div className="rounded-xl bg-zinc-950/70 border border-zinc-800 p-3 flex items-center space-x-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/10">
                    <Thermometer className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-zinc-500 uppercase">Body Temp</p>
                    <p className="text-base font-bold text-white tracking-tight">
                      {pulseTemp} <span className="text-xs text-zinc-500 font-normal">°C</span>
                    </p>
                  </div>
                </div>

              </div>

              {/* AI Prediction Notice - Highlights Neural Analysis */}
              <div className="mt-3.5 rounded-xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 p-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-4 w-4 text-emerald-400 animate-bounce" />
                  <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Neural Predictor Response</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <p className="text-xs font-medium text-zinc-300">Estrus cycle detection</p>
                  <p className="text-sm font-bold text-white flex items-center">
                    <Calendar className="mr-1 h-3.5 w-3.5 text-teal-400" /> Heat cycle in ~6h
                  </p>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
