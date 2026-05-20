import React, { useState, useEffect, useMemo } from 'react';
import { 
  Activity, Thermometer, Radio, Heart, Bell, AlertTriangle, Check, Search, Filter, 
  MapPin, PhoneCall, HelpCircle, RefreshCw, Send, Sparkles, ChevronRight, TrendingUp,
  Inbox, Share2, Compass, Play, Pause, Layers
} from 'lucide-react';
import { SAMPLE_HERD, INITIAL_ALERTS } from '../data';
import { Cow, CowAlert } from '../types';
import { motion } from 'motion/react';

interface DashboardDemoProps {
  standalone?: boolean;
}

export default function DashboardDemo({ standalone = false }: DashboardDemoProps) {
  const [selectedCowId, setSelectedCowId] = useState<string>('COW-042');
  const [herd, setHerd] = useState<Cow[]>(SAMPLE_HERD);
  const [alerts, setAlerts] = useState<CowAlert[]>(INITIAL_ALERTS);
  const [activeMenu, setActiveMenu] = useState<string>('Overview');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [timeRange, setTimeRange] = useState<'24h' | '7d' | '30d'>('24h');
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-simulation for telemetry variables
  useEffect(() => {
    if (!isSimulating) return;

    const timer = setInterval(() => {
      setHerd(prevHerd => 
        prevHerd.map(cow => {
          // Lakshmi and Ganga trigger realistic fluctuating bio values
          const hrJitter = Math.floor((Math.random() - 0.5) * 3);
          const tempJitter = Number(((Math.random() - 0.5) * 0.15).toFixed(2));
          
          let nextHr = cow.heartRate + hrJitter;
          let nextTemp = cow.temperature + tempJitter;

          // Clamping to sensible bounds
          if (nextHr < 58) nextHr = 60;
          if (nextHr > 90) nextHr = 85;
          if (nextTemp < 37.8) nextTemp = 38.2;
          if (nextTemp > 40.5) nextTemp = 40.2;

          return {
            ...cow,
            heartRate: nextHr,
            temperature: Number(nextTemp.toFixed(1)),
          };
        })
      );
    }, 2500);

    return () => clearInterval(timer);
  }, [isSimulating]);

  const activeCow = useMemo(() => {
    return herd.find(c => c.id === selectedCowId) || herd[0];
  }, [herd, selectedCowId]);

  // Actions interaction
  const triggerAction = (type: string, message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const filteredCows = useMemo(() => {
    return herd.filter(cow => {
      const matchesSearch = cow.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            cow.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            cow.breed.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (statusFilter === 'All') return matchesSearch;
      if (statusFilter === 'Alerts') return matchesSearch && (cow.status === 'Action Needed' || cow.status === 'Under Observation');
      return matchesSearch && cow.status === statusFilter;
    });
  }, [herd, searchQuery, statusFilter]);

  // Dynamic status count helper
  const statusStats = useMemo(() => {
    const total = herd.length;
    const healthy = herd.filter(c => c.status === 'Healthy').length;
    const observation = herd.filter(c => c.status === 'Under Observation').length;
    const action = herd.filter(c => c.status === 'Action Needed').length;
    return { total, healthy, observation, action };
  }, [herd]);

  return (
    <div id="dashboard-preview" className={`relative bg-zinc-950 px-4 select-none ${standalone ? 'py-6 md:py-12' : 'py-16 md:py-24'}`}>
      {!standalone && (
        <div className="mx-auto max-w-7xl px-2 text-center pb-12">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-400">
            // Live preview
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
            Mission control for your herd.
          </h2>
          <span className="mt-2 text-xs font-mono text-zinc-500 block">
            Click & explore the active software interface directly below.
          </span>
        </div>
      )}

      {/* Floating Interactive Toast Alerts */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-black shadow-lg animate-bounce">
          <Check className="h-5 w-5" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container framed like a premium web app */}
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-950 shadow-2xl">
        
        {/* Device Address Bar */}
        <div className="flex items-center justify-between border-b border-zinc-950 bg-zinc-900/60 px-4 py-3">
          <div className="flex items-center space-x-2">
            <span className="h-3 w-3 rounded-full bg-red-500/80" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <span className="h-3 w-3 rounded-full bg-green-500/80" />
            <span className="hidden sm:inline-block pl-2 text-xs font-mono text-zinc-500 tracking-wide">
              app.smartpashu.in/dashboard
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setIsSimulating(!isSimulating)}
              className="flex items-center space-x-1.5 rounded-full bg-zinc-950/80 hover:bg-zinc-950 border border-zinc-800 px-3 py-1 text-[11px] font-bold text-zinc-400 cursor-pointer"
            >
              {isSimulating ? (
                <>
                  <Pause className="h-3 w-3 text-amber-500" />
                  <span>Pause Stream</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 text-emerald-500" />
                  <span>Resume Stream</span>
                </>
              )}
            </button>
            <div className="flex items-center space-x-1.5 rounded-full bg-zinc-900/90 border border-emerald-500/20 px-2.5 py-0.5 text-xs text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-semibold uppercase tracking-wider text-[10px]">Connected</span>
            </div>
          </div>
        </div>

        {/* Workspace Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[580px]">
          
          {/* Main Dashboard Panel Component */}
          <div className="md:col-span-12 flex flex-col">
            
            {/* Inner Stats Overview row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-zinc-900 bg-zinc-900/10">
              
              <div className="p-4 border-r border-zinc-900">
                <p className="text-[10px] font-extrabold text-zinc-500 uppercase tracking-wider">Healthy Cows</p>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-2xl font-black text-white">247</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-400/5 px-1.5 py-0.5 rounded border border-emerald-500/10">+2.1%</span>
                </div>
              </div>

              <div className="p-4 border-r border-zinc-900">
                <p className="text-[10px] font-extrabold text-zinc-500 uppercase tracking-wider">Daily Avg yield</p>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-2xl font-black text-white">23.4 <span className="text-xs font-medium text-zinc-500">L</span></span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-400/5 px-1.5 py-0.5 rounded border border-emerald-500/10">+18%</span>
                </div>
              </div>

              <div className="p-4 sm:border-r border-zinc-900">
                <p className="text-[10px] font-extrabold text-zinc-500 uppercase tracking-wider">Active Alerts</p>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-2xl font-black text-amber-500">3</span>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-400/5 px-1.5 py-0.5 rounded border border-emerald-500/10">-12%</span>
                </div>
              </div>

              <div className="p-4">
                <p className="text-[10px] font-extrabold text-zinc-500 uppercase tracking-wider">Herd Risk Score</p>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="text-2xl font-black text-white">12<span className="text-xs font-medium text-emerald-400 uppercase tracking-wider pl-1.5">Low</span></span>
                  <span className="text-xs font-bold text-zinc-500">Baseline OK</span>
                </div>
              </div>

            </div>

            {/* Split Grid: Left Sidebar Cow Selection vs Right Individual Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 flex-1">
              
              {/* Left Column: Cow list selector */}
              <div className="lg:col-span-4 border-r border-zinc-900 bg-zinc-950 flex flex-col h-[520px] overflow-hidden">
                
                {/* Quick Filters */}
                <div className="p-3.5 border-b border-zinc-900 space-y-2 bg-gradient-to-b from-zinc-900/20 to-transparent">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-zinc-500" />
                    <input 
                      type="text" 
                      placeholder="Search herd database..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-md border border-zinc-800 bg-zinc-900 py-1.5 pl-8 pr-3 text-xs text-white focus:border-emerald-500 focus:outline-none placeholder-zinc-500"
                    />
                  </div>
                  
                  {/* Status category toggle */}
                  <div className="flex gap-1.5 overflow-x-auto py-0.5 no-scrollbar">
                    {['All', 'Healthy', 'Observing', 'Alerts'].map((filt) => (
                      <button
                        key={filt}
                        onClick={() => {
                          if (filt === 'Observing') {
                            setStatusFilter('Under Observation');
                          } else {
                            setStatusFilter(filt);
                          }
                        }}
                        className={`px-2.5 py-1 text-[10px] font-bold rounded-md border flex-nowrap cursor-pointer whitespace-nowrap transition-all ${
                          (statusFilter === filt || (filt === 'Observing' && statusFilter === 'Under Observation'))
                            ? 'bg-emerald-500 text-black border-transparent'
                            : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                        }`}
                      >
                        {filt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Simulated Cow List scrollable */}
                <div className="flex-1 overflow-y-auto no-scrollbar divide-y divide-zinc-900/50">
                  {filteredCows.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-8 text-center h-full">
                      <Inbox className="h-8 w-8 text-zinc-650" />
                      <p className="mt-2 text-xs font-semibold text-zinc-500">No matching cow profiles found</p>
                    </div>
                  ) : (
                    filteredCows.map((cow, cIdx) => {
                      const isSelected = cow.id === selectedCowId;
                      return (
                        <motion.div
                          key={cow.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: Math.min(5, cIdx) * 0.04 }}
                          whileHover={{ x: 3, backgroundColor: "rgba(24, 24, 27, 0.45)" }}
                          whileTap={{ scale: 0.99 }}
                          onClick={() => setSelectedCowId(cow.id)}
                          className={`p-3.5 flex items-center justify-between cursor-pointer transition-all ${
                            isSelected 
                              ? 'bg-zinc-900/60 border-l-2 border-emerald-500' 
                              : ''
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            {/* Profile Indicator Badge */}
                            <div className="relative">
                              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 font-black text-[13px] text-zinc-300">
                                {cow.name[0]}
                              </div>
                              <span className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-zinc-950 ${
                                cow.status === 'Healthy' ? 'bg-emerald-500' :
                                cow.status === 'Under Observation' ? 'bg-amber-400' :
                                cow.status === 'Action Needed' ? 'bg-red-500' : 'bg-zinc-400'
                              }`} />
                            </div>

                            <div>
                              <div className="flex items-center space-x-1.5">
                                <span className="text-xs font-bold text-zinc-100">{cow.name}</span>
                                <span className="text-[9px] font-mono font-medium text-zinc-500">#{cow.id.split('-')[1]}</span>
                              </div>
                              <div className="mt-0.5 flex items-center space-x-2 text-[10px] text-zinc-400">
                                <span>{cow.breed.split(' ')[0]}</span>
                                <span>&bull;</span>
                                <span className="font-mono text-zinc-500">{cow.heartRate} bpm</span>
                              </div>
                            </div>
                          </div>

                          <span className="text-[10px] font-semibold text-zinc-500">
                            {cow.yieldRate} L/d
                          </span>
                        </motion.div>
                      );
                    })
                  )}
                </div>

              </div>

              {/* Right Column: Dynamic diagnostics detailed screen */}
              <div className="lg:col-span-8 flex flex-col h-[520px] overflow-y-auto no-scrollbar bg-gradient-to-b from-zinc-900/10 to-zinc-950">
                
                {/* Active Bio Header */}
                <div className="p-4 border-b border-zinc-900 bg-zinc-900/20 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center space-x-3.5">
                    <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-800 text-white font-black text-base">
                      {activeCow.name[0]}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-base font-extrabold text-white">{activeCow.name}</h3>
                        <span className="text-[11px] font-mono text-zinc-500">ID: {activeCow.id}</span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        {activeCow.breed} &bull; Collar ID: <code className="text-zinc-500 font-mono text-[10px]">{activeCow.collarId}</code>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className={`rounded-xl px-2.5 py-1 text-[10px] font-extrabold uppercase border ${
                      activeCow.status === 'Healthy' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      activeCow.status === 'Under Observation' ? 'bg-amber-400/10 text-amber-400 border-amber-400/20' :
                      'bg-red-500/10 text-red-400 border-red-500/20'
                    }`}>
                      {activeCow.status}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500">Updated {activeCow.lastUpdate}</span>
                  </div>
                </div>

                {/* Standard grid panel: Vitals & IoT Diagnostic Predictor Feed */}
                <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                  
                  {/* Temperature */}
                  <div className="rounded-xl border border-zinc-900 bg-zinc-900/20 p-3 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest">Temperature</span>
                      <Thermometer className="h-4 w-4 text-orange-500" />
                    </div>
                    <div className="mt-3">
                      <p className="text-xl font-black text-white">{activeCow.temperature}°C</p>
                      <span className="text-[9px] font-semibold text-zinc-500 block mt-0.5">
                        {activeCow.temperature > 39.2 ? 'Fever threshold alert!' : 'Healthy internal homeostasis'}
                      </span>
                    </div>
                  </div>

                  {/* Rumination minutes */}
                  <div className="rounded-xl border border-zinc-900 bg-zinc-900/20 p-3 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest">Rumination</span>
                      <Compass className="h-4 w-4 text-teal-400 animate-spin" style={{ animationDuration: '8s' }} />
                    </div>
                    <div className="mt-3">
                      <p className="text-xl font-black text-white">{activeCow.rumination} <span className="text-xs font-normal text-zinc-500">min/day</span></p>
                      <span className="text-[9px] font-semibold text-zinc-500 block mt-0.5">
                        {activeCow.rumination < 350 ? 'Severe intake threat!' : 'Excellent digestive cycle'}
                      </span>
                    </div>
                  </div>

                  {/* Current Yield rate */}
                  <div className="rounded-xl border border-zinc-900 bg-zinc-900/20 p-3 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-widest">Direct Yield</span>
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div className="mt-3">
                      <p className="text-xl font-black text-white">{activeCow.yieldRate} <span className="text-xs font-normal text-zinc-500">L/day</span></p>
                      <span className="text-[9px] font-semibold text-zinc-500 block mt-0.5">
                        {activeCow.yieldRate > 22 ? 'Peak lactation phase' : 'Steady secretion'}
                      </span>
                    </div>
                  </div>

                </div>

                {/* SVG Visual Graph Plotted manually for responsive 24h timeline */}
                <div className="px-4 pb-2">
                  <div className="rounded-xl border border-zinc-900 bg-zinc-900/10 p-3">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Activity className="h-4 w-4 text-rose-500 animate-pulse" />
                        <span className="text-[11px] font-extrabold text-white uppercase tracking-wider">Herd vitals telemetry graph &bull; {timeRange}</span>
                      </div>
                      
                      <div className="flex space-x-1">
                        {['24h', '7d', '30d'].map((time) => (
                          <button
                            key={time}
                            onClick={() => setTimeRange(time as any)}
                            className={`px-2 py-0.5 text-[9px] font-bold rounded-md border cursor-pointer ${
                              timeRange === time 
                                ? 'bg-zinc-800 text-white border-zinc-750' 
                                : 'bg-transparent text-zinc-500 border-transparent hover:text-zinc-300'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Highly responsive vector plot */}
                    <div className="relative h-28 w-full bg-zinc-950/20 rounded-lg p-1.5 border border-zinc-900/40">
                      
                      {/* Interactive SVG lines scaling based on activeCow's history */}
                      <svg viewBox="0 0 400 100" preserveAspectRatio="none" className="h-full w-full">
                        {/* Static baseline grids */}
                        <line x1="0" y1="20" x2="400" y2="20" stroke="#1f2937" strokeWidth="0.5" strokeDasharray="2 2" />
                        <line x1="0" y1="50" x2="400" y2="50" stroke="#1f2937" strokeWidth="0.5" strokeDasharray="2 2" />
                        <line x1="0" y1="80" x2="400" y2="80" stroke="#1f2937" strokeWidth="0.5" strokeDasharray="2 2" />

                        {/* Plotted line representing heart rate */}
                        <path
                          d={`M 0 ${100 - activeCow.history[0].heartRate * 1.1} 
                             L 100 ${100 - activeCow.history[1].heartRate * 1.1} 
                             L 200 ${100 - activeCow.history[2].heartRate * 1.1} 
                             L 300 ${100 - activeCow.history[3].heartRate * 1.1} 
                             L 400 ${100 - activeCow.history[4].heartRate * 1.1}`}
                          fill="none"
                          stroke={activeCow.status === 'Healthy' ? '#10b981' : activeCow.status === 'Under Observation' ? '#fbbf24' : '#f87171'}
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          className="drop-shadow-[0_0_4px_rgba(16,185,129,0.3)]"
                        />

                        {/* Heatmap/rumination secondary timeline line */}
                        <path
                          d={`M 0 ${activeCow.history[0].temperature * 2} 
                             L 100 ${activeCow.history[1].temperature * 2} 
                             L 200 ${activeCow.history[2].temperature * 2} 
                             L 300 ${activeCow.history[3].temperature * 2} 
                             L 400 ${activeCow.history[4].temperature * 2}`}
                          fill="none"
                          stroke="#38bdf8"
                          strokeWidth="1.5"
                          strokeDasharray="4 2"
                        />
                      </svg>

                      {/* Spark graph timeline markers */}
                      <div className="absolute bottom-1.5 left-2 right-2 flex justify-between text-[8px] font-mono font-bold text-zinc-500">
                        <span>12 hours ago</span>
                        <span>8 hours ago</span>
                        <span>4 hours ago</span>
                        <span>Just now</span>
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between text-[9px] text-zinc-500 font-medium">
                      <div className="flex items-center space-x-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        <span>Baseline Heart rate (bpm)</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                        <span>Correlated temperature scale</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* AI diagnosis & quick Indian veterinary operations */}
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3 mt-auto">
                  
                  {/* Neural model results card */}
                  <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.02] p-3.5">
                    <p className="text-[10px] font-extrabold text-emerald-400 tracking-widest uppercase flex items-center">
                      <Sparkles className="mr-1.5 h-3 w-3" /> SmartPashu Prediction
                    </p>
                    <h4 className="mt-2 text-sm font-extrabold text-zinc-100">{activeCow.prediction}</h4>
                    <p className="mt-1 text-[11px] text-zinc-400">
                      Calculated confidence margin: <span className="text-emerald-400 font-bold">96.8% certainty</span> based on 4.2B historical sensor values.
                    </p>
                    <div className="mt-3 text-[10px] font-bold text-teal-400 uppercase">
                      Action requested &bull; {activeCow.predictionTime}
                    </div>
                  </div>

                  {/* Immediate actions */}
                  <div className="rounded-xl border border-zinc-900 bg-zinc-905 p-3.5 flex flex-col justify-between">
                    <p className="text-[10px] font-extrabold text-zinc-400 tracking-widest uppercase">Immediate Actions</p>
                    
                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <button 
                        onClick={() => triggerAction('whatsapp', `Successfully sent full symptoms log of ${activeCow.name} to owner via WhatsApp!`)}
                        className="py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs cursor-pointer flex items-center justify-center space-x-1.5"
                      >
                        <Send className="h-3.5 w-3.5" />
                        <span>Ping Owner</span>
                      </button>
                      
                      <button 
                        onClick={() => triggerAction('vet', `Emergency certified dairy vet dispatch pinged with ${activeCow.name}'s collar metrics.`)}
                        className="py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 text-white font-bold text-xs cursor-pointer flex items-center justify-center space-x-1.5"
                      >
                        <PhoneCall className="h-3.5 w-3.5 text-emerald-400" />
                        <span>S.O.S. Vet</span>
                      </button>
                    </div>

                    <button
                      onClick={() => triggerAction('gps', `GPS lock confirmed at Lat 22.57, Lon 88.36 (Patel Field Center). Distance is 120m.`)}
                      className="mt-2 py-1.5 text-center text-[10px] font-bold text-zinc-400 hover:text-white"
                    >
                      Verify visual collared coordinate &bull; Live GPS
                    </button>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
