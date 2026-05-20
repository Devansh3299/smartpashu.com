import React from 'react';
import * as Icons from 'lucide-react';
import { CAPABILITIES } from '../data';
import { motion } from 'motion/react';

export default function Capabilities() {
  
  // Helper to dynamically render Lucide Icons by string key
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="h-6 w-6 text-emerald-400" />;
    }
    return <Icons.Activity className="h-6 w-6 text-emerald-400" />;
  };

  return (
    <section id="features" className="bg-zinc-950 py-20 lg:py-28 text-white select-none relative">
      <div className="absolute right-10 top-1/3 -z-10 h-72 w-72 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-400">
            // Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
            Every cow gets a personal AI doctor.
          </h2>
          <p className="mt-4 text-base text-zinc-400 sm:text-lg">
            Eight intelligent systems working 24/7 across your entire herd — silently, accurately, untiringly.
          </p>
        </div>

        {/* Feature Grid with hover effects */}
        <div className="mx-auto mt-16 max-w-5xl sm:mt-20">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ scale: 1.03, y: -4, boxShadow: "0 20px 35px -15px rgba(16, 185, 129, 0.12)" }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/10 p-5 hover:border-zinc-800 hover:bg-zinc-900/30 transition-shadow duration-350 cursor-pointer"
              >
                {/* Background ambient light */}
                <div className="absolute -right-3 -top-3 h-16 w-16 rounded-full bg-emerald-500/5 blur-xl group-hover:bg-emerald-500/10 transition-colors" />

                <div>
                  {/* Icon wrap */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-zinc-700/80 group-hover:bg-zinc-800/80 transition-all">
                    {renderIcon(cap.icon)}
                  </div>

                  <h3 className="mt-4 text-base font-bold text-zinc-100 group-hover:text-white transition-colors">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400 group-hover:text-zinc-300">
                    {cap.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center text-[11px] font-bold tracking-wider text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 uppercase">
                  System active &bull; 24/7
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
