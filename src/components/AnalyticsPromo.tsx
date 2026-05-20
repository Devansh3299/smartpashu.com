import React from 'react';
import { Sparkles, TrendingDown, Eye, Database, Brain, Percent, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function AnalyticsPromo() {
  // Weekly mock heatmap status
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  // Simulated heat values: 0 is green (good), 1 is yellow (mild risk), 2 is red (high risk)
  const heatmapData = [
    [0, 0, 0, 0, 1, 0, 0], // Cow 1
    [0, 1, 0, 0, 0, 0, 0], // Cow 2
    [0, 0, 2, 0, 0, 1, 0], // Cow 3
    [0, 0, 0, 0, 0, 0, 0], // Cow 4
    [0, 0, 0, 1, 0, 0, 0], // Cow 5
  ];

  return (
    <section id="analytics" className="bg-zinc-950 py-20 lg:py-28 text-white relative select-none">
      <div className="absolute left-1/3 bottom-10 -z-10 h-80 w-80 rounded-full bg-teal-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Description */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 rounded-full bg-zinc-900 border border-zinc-800 px-3 py-1 text-xs text-emerald-400">
              <Brain className="h-4 w-4" />
              <span className="font-semibold uppercase tracking-wider text-[10px]">// AI Analytics</span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Predictive intelligence <br className="hidden sm:inline" />
              at herd scale.
            </h2>
            
            <p className="text-base text-zinc-400">
              Trained on 4.2 billion sensor readings across 240+ farms. The model gets sharper every hour, correlating vital logs with weather, feeding times, and local epidemic baselines.
            </p>

            <div className="space-y-4 pt-4">
              
              {/* Point 1 */}
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800">
                  <TrendingDown className="h-5 w-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-100">Trend forecasting</h4>
                  <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                    30-day yield, rumination stability and local heat projections calculated daily per animal.
                  </p>
                </div>
              </div>

              {/* Point 2 */}
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800">
                  <Zap className="h-5 w-5 text-teal-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-100">Predictive insights</h4>
                  <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                    Automatic risk metrics updates in real time as raw IoT collar collar readings stream in.
                  </p>
                </div>
              </div>

              {/* Point 3 */}
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800">
                  <Sparkles className="h-5 w-5 text-emerald-400 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-100">Smart recommendations</h4>
                  <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                    Custom optimized feed mixing guidelines, insemination windows and care suggestions tuned dynamically.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Heatmap and Neon Cow Collar Graphics */}
          <div className="lg:col-span-6 flex justify-center">
            
            {/* Holographic Panel */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/10 p-5 backdrop-blur-md shadow-xl"
            >
              
              {/* Heatmap Graphic Area */}
              <div className="border-b border-zinc-900 pb-5">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-xs font-extrabold uppercase tracking-widest text-zinc-400">Herd Health Heatmap</h4>
                  <span className="text-[10px] font-mono text-zinc-500">Live 7-Day Cycle</span>
                </div>

                {/* Days of week axis */}
                <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-bold text-zinc-500 mb-2">
                  {weekDays.map((day) => (
                    <span key={day}>{day}</span>
                  ))}
                </div>

                {/* Rows representing cows */}
                <div className="space-y-1.5">
                  {heatmapData.map((row, rIdx) => (
                    <div key={rIdx} className="grid grid-cols-7 gap-1.5">
                      {row.map((val, cIdx) => (
                        <div 
                          key={cIdx} 
                          className={`h-5 rounded-md border flex items-center justify-center transition-all ${
                            val === 0 ? 'bg-emerald-500/10 border-emerald-500/20 hover:bg-emerald-500/35' :
                            val === 1 ? 'bg-amber-500/20 border-amber-500/30 hover:bg-amber-500/40 animate-pulse' :
                            'bg-red-500/20 border-red-500/30 hover:bg-red-500/40 animate-ping'
                          }`}
                          title={`Click to inspect details`}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between text-[10px] text-zinc-500 font-medium">
                  <div className="flex items-center space-x-1.5">
                    <span className="h-2.5 w-2.5 rounded bg-emerald-500/10 border border-emerald-500/20 block" />
                    <span>Healthy State</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="h-2.5 w-2.5 rounded bg-amber-500/20 border border-amber-500/30 block" />
                    <span>Estrus / Heat</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="h-2.5 w-2.5 rounded bg-red-500/20 border border-red-500/30 block" />
                    <span>Mastitis Fever</span>
                  </div>
                </div>

              </div>

              {/* Cinematic Neon Graphic Representation (Glowing green collar mockup) */}
              <div className="pt-5 flex items-center justify-between">
                <div>
                  <h5 className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-550">Prediction Index</h5>
                  <p className="text-xl font-black text-rose-400 mt-1">12/100</p>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-400/5 border border-emerald-500/10 px-1.5 py-0.5 rounded inline-block mt-1">
                    ↘ -8 since yesterday
                  </span>
                </div>

                {/* Micro tech vector visualization of a glowing collar */}
                <div className="relative h-16 w-32 rounded-lg bg-zinc-950 border border-zinc-900 p-1 flex items-center justify-center overflow-hidden">
                  <svg viewBox="0 0 100 50" className="h-full w-full text-zinc-800" fill="none" stroke="currentColor">
                    <path d="M10 25 C10 10, 90 10, 90 25" strokeWidth="2" strokeDasharray="3 3" />
                    <path d="M10 25 C10 40, 90 40, 90 25" stroke="url(#cardCollar)" strokeWidth="3" className="drop-shadow-[0_0_4px_rgba(16,185,129,0.7)]" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="cardCollar" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute text-[8px] font-mono text-zinc-500 font-bold uppercase bottom-1">
                    IoT COLLAR X
                  </span>
                </div>
              </div>

            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
