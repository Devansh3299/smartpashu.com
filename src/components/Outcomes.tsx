import React from 'react';
import { OUTCOMES } from '../data';
import { motion } from 'motion/react';

export default function Outcomes() {
  return (
    <section className="bg-zinc-950 py-20 lg:py-28 text-white relative select-none border-y border-zinc-900">
      <div className="absolute right-0 bottom-10 -z-10 h-72 w-72 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-400">
            // Outcomes
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Numbers our farmers actually see.
          </h2>
          <p className="mt-4 text-base text-zinc-405 leading-relaxed">
            Investing in livestock intelligence pays for itself within the very first lactation cycle. Here is what SmartPashu operators achieve:
          </p>
        </div>

        {/* Dynamic Metric cards */}
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 md:gap-5">
            {OUTCOMES.map((out, idx) => (
              <motion.div
                key={out.metric}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-55px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ scale: 1.04, y: -4, boxShadow: "0 20px 30px -15px rgba(16, 185, 129, 0.12)" }}
                whileTap={{ scale: 0.98 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/10 p-5 hover:border-emerald-500/30 hover:bg-zinc-900/30 transition-all text-center lg:text-left cursor-pointer"
              >
                <div>
                  <span className="text-3xl font-black tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                    {out.metric}
                  </span>
                  
                  <h4 className="mt-3 text-xs font-extrabold text-zinc-150 uppercase tracking-widest leading-snug">
                    {out.label}
                  </h4>
                </div>

                <p className="mt-4 text-[11px] leading-relaxed text-zinc-400">
                  {out.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
