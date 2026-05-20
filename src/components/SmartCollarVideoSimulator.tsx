import React, { useState, useEffect } from 'react';
import { Camera, ToggleLeft, ToggleRight, Radio, Activity, Sparkles, Thermometer, MapPin, CheckCircle, ShieldAlert, Zap, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FeedMetrics {
  feedName: string;
  cowCount: number;
  avgRumination: number;
  anomalyDetected: boolean;
  alertCount: number;
  cows: {
    id: string;
    name: string;
    status: "Optimal" | "Fever Alert" | "Estrus Peak" | "Grazing";
    temp: number;
    activity: number; // km/h
    rumination: number; // min/day
    collarBattery: number;
    color: string;
    position: { x: number; y: number };
  }[];
}

const FEEDS: Record<string, FeedMetrics> = {
  pasture: {
    feedName: "East Grazing Pasture (Cam 1)",
    cowCount: 4,
    avgRumination: 412,
    anomalyDetected: false,
    alertCount: 0,
    cows: [
      { id: "COW-042", name: "Lakshmi", status: "Optimal", temp: 38.6, activity: 1.4, rumination: 420, collarBattery: 94, color: "from-emerald-400 to-cyan-500", position: { x: 25, y: 35 } },
      { id: "COW-055", name: "Gauri", status: "Grazing", temp: 38.5, activity: 2.1, rumination: 440, collarBattery: 89, color: "from-emerald-450 to-teal-400", position: { x: 65, y: 55 } },
      { id: "COW-101", name: "Kamdhenu", status: "Optimal", temp: 38.4, activity: 0.2, rumination: 455, collarBattery: 97, color: "from-emerald-300 to-cyan-400", position: { x: 40, y: 70 } },
      { id: "COW-088", name: "Kapila", status: "Grazing", temp: 38.6, activity: 1.8, rumination: 408, collarBattery: 91, color: "from-teal-400 to-emerald-500", position: { x: 15, y: 65 } }
    ]
  },
  milking: {
    feedName: "Main Milking Parlor (Cam 2)",
    cowCount: 3,
    avgRumination: 382,
    anomalyDetected: true,
    alertCount: 1,
    cows: [
      { id: "COW-017", name: "Ganga", status: "Fever Alert", temp: 39.8, activity: 0.1, rumination: 310, collarBattery: 82, color: "from-red-400 to-orange-500", position: { x: 30, y: 45 } },
      { id: "COW-042", name: "Lakshmi", status: "Optimal", temp: 38.6, activity: 0.4, rumination: 420, collarBattery: 94, color: "from-emerald-400 to-cyan-500", position: { x: 70, y: 35 } },
      { id: "COW-099", name: "Yamuna", status: "Optimal", temp: 38.7, activity: 0.3, rumination: 415, collarBattery: 86, color: "from-emerald-400 to-teal-500", position: { x: 50, y: 60 } }
    ]
  },
  quarantine: {
    feedName: "Veterinary Care & Maternity (Cam 3)",
    cowCount: 2,
    avgRumination: 325,
    anomalyDetected: true,
    alertCount: 2,
    cows: [
      { id: "COW-008", name: "Saraswati", status: "Estrus Peak", temp: 39.1, activity: 3.4, rumination: 345, collarBattery: 78, color: "from-indigo-400 to-purple-500", position: { x: 20, y: 50 } },
      { id: "COW-017", name: "Ganga", status: "Fever Alert", temp: 39.8, activity: 0.1, rumination: 310, collarBattery: 82, color: "from-red-400 to-orange-500", position: { x: 60, y: 60 } }
    ]
  }
};

export default function SmartCollarVideoSimulator() {
  const [activeFeedId, setActiveFeedId] = useState<"pasture" | "milking" | "quarantine">("pasture");
  const [showAiOverlays, setShowAiOverlays] = useState(true);
  const [showThermalScan, setShowThermalScan] = useState(false);
  const [selectedCowId, setSelectedCowId] = useState<string>("COW-042");
  const [videoTimeline, setVideoTimeline] = useState(0);

  // Smooth live time metrics tracking
  useEffect(() => {
    const interval = setInterval(() => {
      setVideoTimeline((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const activeFeed = FEEDS[activeFeedId];
  const selectedCow = activeFeed.cows.find(c => c.id === selectedCowId) || activeFeed.cows[0];

  return (
    <section className="bg-zinc-950 py-20 border-t border-zinc-900 overflow-hidden relative select-none">
      {/* Dynamic ambient backgrounds */}
      <div className="absolute right-10 top-10 h-72 w-72 rounded-full bg-cyan-500/[0.02] blur-3xl" />
      <div className="absolute left-10 bottom-10 h-96 w-96 rounded-full bg-emerald-500/[0.02] blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Descriptive Section Heading */}
        <div className="text-center mb-10 max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/25">
            // INTERACTIVE HARDWARE IN ACTION
          </span>
          <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
            See collar telemetry in real time.
          </h3>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Our smart collars work alongside standard CCTV camera streams. Click the controls below to toggle AI computer vision overlays, thermal scans, and individual cow metrics!
          </p>
        </div>

        {/* Brand layout grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Block: Interactive Video Frame */}
          <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
            
            <div className="relative aspect-[16/9] w-full rounded-2xl bg-zinc-950 border border-zinc-850 overflow-hidden shadow-2xl flex flex-col justify-between group">
              
              {/* Thermal Filter Scan Overlay Layer */}
              <AnimatePresence>
                {showThermalScan && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.65 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-gradient-to-tr from-blue-900 via-purple-900 to-red-800 mix-blend-color-burn pointer-events-none z-10"
                    style={{ filter: "hue-rotate(240deg) saturate(3)" }}
                  />
                )}
              </AnimatePresence>

              {/* Grid scanning effect */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.03)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />

              {/* Top Bar Video Feed Stats */}
              <div className="absolute top-0 inset-x-0 bg-gradient-to-b from-zinc-950/90 to-transparent p-4 flex items-center justify-between z-20">
                <div className="flex items-center space-x-3">
                  <div className="bg-red-500 h-2 w-2 rounded-full animate-ping" />
                  <span className="text-xs font-mono font-bold uppercase text-white tracking-widest flex items-center gap-1.5">
                    <Camera className="h-3.5 w-3.5 text-red-500" />
                    {activeFeed.feedName}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="rounded bg-zinc-900/90 border border-zinc-800 px-2.5 py-0.5 text-[9px] font-bold text-zinc-400 font-mono">
                    FPS: 30.00
                  </span>
                  <span className="rounded bg-emerald-500 px-2 py-0.5 text-[9px] font-black text-zinc-950 uppercase tracking-wider animate-pulse">
                    INTELLIGENT_ANALYSIS_STABLE
                  </span>
                </div>
              </div>

              {/* RENDER DYNAMIC FLOATING COWS (Simulated computer-vision objects) */}
              <div className="absolute inset-0 flex items-center justify-center">
                {activeFeed.cows.map((cow) => {
                  const isCowSelected = cow.id === selectedCowId;
                  return (
                    <motion.div
                      key={cow.id}
                      onClick={() => setSelectedCowId(cow.id)}
                      className={`absolute cursor-pointer select-none transition-all duration-300 z-20`}
                      style={{ left: `${cow.position.x}%`, top: `${cow.position.y}%` }}
                      initial={false}
                      animate={{
                        scale: isCowSelected ? 1.05 : 1,
                        y: [0, (cow.id === "COW-042" ? -4 : cow.id === "COW-055" ? 2 : -2), 0]
                      }}
                      transition={{
                        y: { repeat: Infinity, duration: cow.id === "COW-042" ? 4 : 5, ease: "easeInOut" }
                      }}
                    >
                      {/* Bounding Box Wrapper around cow representation */}
                      {showAiOverlays && (
                        <div className={`p-1.5 rounded-lg border-2 backdrop-blur-[1px] transition-all ${
                          isCowSelected ? 'border-emerald-400 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.35)]' : 'border-emerald-500/20 bg-zinc-900/30'
                        }`}>
                          <div className="flex items-center space-x-1.5">
                            <span className="text-[10px] uppercase font-black tracking-wide text-white">
                              {cow.name}
                            </span>
                            <span className={`h-1.5 w-1.5 rounded-full ${
                              cow.status === "Fever Alert" ? "bg-red-500 animate-pulse" :
                              cow.status === "Estrus Peak" ? "bg-purple-400 animate-bounce" : "bg-emerald-400"
                            }`} />
                          </div>

                          <div className="mt-1 block space-y-0.5 text-[8px] sm:text-[9px] font-mono text-zinc-300">
                            <div>Rumi: {cow.rumination} mcd</div>
                            <div>Temp: {cow.temp}°C</div>
                          </div>

                          {/* Dynamic Signal Arc radiating from smart neck collar */}
                          <div className="absolute -top-1 -left-1 flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                          </div>
                        </div>
                      )}

                      {/* Fallback Cow Vector Marker (if overlays are hidden) */}
                      {!showAiOverlays && (
                        <div className="h-6 w-6 rounded-full bg-white/10 border border-white flex items-center justify-center text-[10px] font-bold text-white shadow-xl">
                          🐄
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Live Video Scanlines Overlay Line */}
              <div 
                className="absolute inset-x-0 h-[2px] bg-emerald-500/10 shadow-[0_0_10px_rgba(16,185,129,0.5)] z-20 pointer-events-none"
                style={{
                  top: `${videoTimeline}%`,
                  transition: "top 0.4s linear"
                }}
              />

              {/* Bottom Telemetry HUD Inside Video overlay */}
              <div className="mt-auto bg-gradient-to-t from-zinc-950/95 to-transparent p-4 h-16 flex items-end justify-between z-20 pointer-events-none">
                <span className="text-[10px] text-zinc-550 font-mono font-bold tracking-wider">
                  ANT-COW SYNC: LINK STABLE [99.24% uptime]
                </span>

                <div className="flex items-center space-x-3 text-[10px] font-mono text-zinc-400">
                  <span className="flex items-center gap-1">
                    <Radio className="h-3 w-3 text-emerald-400 animate-pulse" /> Live Uplink
                  </span>
                  <span>TIME: 20:18:20 (UTC)</span>
                </div>
              </div>

            </div>

            {/* Video Controls Switch Row */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-zinc-900/30 border border-zinc-900/80 rounded-xl p-4">
              
              {/* Select Camera button group */}
              <div className="flex flex-wrap gap-2.5">
                {[
                  { id: 'pasture', label: 'Pasture (Cam 1)' },
                  { id: 'milking', label: 'Milking Area' },
                  { id: 'quarantine', label: 'Health Barn' }
                ].map((feed) => (
                  <button
                    key={feed.id}
                    onClick={() => {
                      setActiveFeedId(feed.id as any);
                      // Auto-select first cow in the new list
                      const nextCows = FEEDS[feed.id].cows;
                      if (nextCows.length) setSelectedCowId(nextCows[0].id);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all border ${
                      activeFeedId === feed.id 
                        ? 'bg-emerald-500 text-zinc-950 border-transparent shadow-[0_0_15px_rgba(16,185,129,0.25)]' 
                        : 'bg-zinc-950/80 text-zinc-400 border-zinc-850 hover:text-zinc-200'
                    }`}
                  >
                    {feed.label}
                  </button>
                ))}
              </div>

              {/* Toggle filters */}
              <div className="flex items-center space-x-4">
                {/* AI Overlays Toggle */}
                <button 
                  onClick={() => setShowAiOverlays(!showAiOverlays)}
                  className="flex items-center space-x-1.5 text-xs text-zinc-400 hover:text-white cursor-pointer"
                >
                  <Layers className={`h-4 w-4 ${showAiOverlays ? 'text-emerald-400' : 'text-zinc-600'}`} />
                  <span>AI Boxes</span>
                </button>

                {/* Thermal Thermal scan filters */}
                <button 
                  onClick={() => setShowThermalScan(!showThermalScan)}
                  className="flex items-center space-x-1.5 text-xs text-zinc-400 hover:text-white cursor-pointer"
                >
                  <Thermometer className={`h-4 w-4 ${showThermalScan ? 'text-orange-400 animate-pulse' : 'text-zinc-650'}`} />
                  <span>Mastitis Thermal</span>
                </button>
              </div>

            </div>

          </div>

          {/* Right Block: Active Cow Detection Metrics Dashboard */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            
            {/* Hologram Card container */}
            <div className="flex-grow rounded-2xl border border-zinc-800/80 bg-zinc-900/20 p-5 md:p-6 backdrop-blur-md flex flex-col justify-between space-y-5 shadow-xl">
              
              {/* Telemetry Title Header */}
              <div className="space-y-1 pb-3 border-b border-zinc-90 w-full">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Zap className="h-4 w-4 text-emerald-400 animate-bounce" />
                    <span className="text-xs font-black uppercase text-zinc-400 tracking-wider">COLLAR CALIBRATION HUD</span>
                  </div>
                  <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[9px] font-bold text-emerald-400 uppercase">
                    1.2 GHz LINK
                  </span>
                </div>
                
                <h4 className="text-lg font-black text-white truncate text-center sm:text-left pt-2.5">
                  {selectedCow.name} Diagnostic Stream
                </h4>
                <p className="text-[10px] text-zinc-550 block font-mono">
                  ID: {selectedCow.id} | collar_ref: COLLAR-{(selectedCow.temp * 10).toFixed(0)}A
                </p>
              </div>

              {/* Grid block metrics of SELECTED COW */}
              <div className="grid grid-cols-2 gap-3 flex-grow my-3">
                
                {/* Temperature status */}
                <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-3 space-y-1 flex flex-col justify-between">
                  <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1">
                    <Thermometer className="h-3 w-3 text-red-400" /> Temperature
                  </span>
                  <div className="py-1">
                    <span className="text-xl font-black text-white font-mono">{selectedCow.temp}°C</span>
                  </div>
                  <span className={`text-[9px] font-bold uppercase ${
                    selectedCow.temp > 39.5 ? 'text-red-400 animate-pulse' : 'text-emerald-400'
                  }`}>
                    {selectedCow.temp > 39.5 ? '🔥 High Fever' : '✓ Normal Vital'}
                  </span>
                </div>

                {/* Rumination stats */}
                <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-3 space-y-1 flex flex-col justify-between">
                  <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1">
                    <Activity className="h-3 w-3 text-cyan-400" /> Rumination
                  </span>
                  <div className="py-1">
                    <span className="text-xl font-black text-white font-mono">{selectedCow.rumination}</span>
                    <span className="text-[10px] text-zinc-500 ml-1">min</span>
                  </div>
                  <span className={`text-[9px] font-bold uppercase ${
                    selectedCow.rumination < 350 ? 'text-orange-400' : 'text-emerald-400'
                  }`}>
                    {selectedCow.rumination < 350 ? '⚠️ Bloat Risk' : '✓ Digestion Stable'}
                  </span>
                </div>

                {/* Activity level */}
                <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-3 space-y-1 flex flex-col justify-between">
                  <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-emerald-400" /> Grazing Speed
                  </span>
                  <div className="py-1">
                    <span className="text-xl font-black text-white font-mono">{selectedCow.activity}</span>
                    <span className="text-[10px] text-zinc-500 ml-1">km/h</span>
                  </div>
                  <span className="text-[9px] font-bold text-emerald-400 uppercase">
                    ✓ GeoFence Safe
                  </span>
                </div>

                {/* Collar Battery index */}
                <div className="bg-zinc-950/80 border border-zinc-900 rounded-xl p-3 space-y-1 flex flex-col justify-between">
                  <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest flex items-center gap-1">
                    <Zap className="h-3 w-3 text-emerald-400" /> Collar Power
                  </span>
                  <div className="py-1">
                    <span className="text-xl font-black text-white font-mono">{selectedCow.collarBattery}%</span>
                  </div>
                  <span className="text-[9px] font-bold text-zinc-500 uppercase font-mono">
                    Solar Self-Charge
                  </span>
                </div>

              </div>

              {/* Status Alert Recommendation Dialog box */}
              <div className="pt-3 border-t border-zinc-90 w-full space-y-2">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-4 w-4 text-emerald-400 animate-spin" />
                  <span className="text-xs font-black uppercase text-zinc-350 tracking-wider">
                    ESTRUS & DISEASE DIAGNOSES
                  </span>
                </div>
                
                <div className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                  selectedCow.status === "Fever Alert" 
                    ? "bg-red-500/10 border-red-500/25 text-red-400" 
                    : selectedCow.status === "Estrus Peak" 
                    ? "bg-indigo-500/10 border-indigo-505/25 text-indigo-400" 
                    : "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                }`}>
                  {selectedCow.status === "Fever Alert" ? (
                    <ShieldAlert className="h-5 w-5 shrink-0 animate-bounce" />
                  ) : (
                    <CheckCircle className="h-5 w-5 shrink-0 animate-pulse" />
                  )}
                  
                  <div className="space-y-1 text-xs">
                    <p className="font-extrabold text-white">Status: {selectedCow.status}</p>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">
                      {selectedCow.status === "Fever Alert" 
                        ? "Potential early mastitis. Automated veterinary diagnostic email requested to co-founders." 
                        : selectedCow.status === "Estrus Peak"
                        ? "Optimal insemination cycle window is fully open. Alerting co-founders on Whatsapp."
                        : "Herd metrics show maximum structural recovery. Ruminating cycle is perfectly safe."
                      }
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
