import React from 'react';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section className="bg-zinc-950 py-20 lg:py-28 text-white relative select-none">
      <div className="absolute left-1/4 top-1/4 -z-10 h-72 w-72 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-400">
            // Trusted by farmers
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Real farms. Real wins.
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Hear directly from operators managing small homesteads and scaled industrial dairies.
          </p>
        </div>

        {/* Testimonials List */}
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((test, idx) => (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ scale: 1.02, y: -4, boxShadow: "0 20px 30px -15px rgba(16, 185, 129, 0.1)" }}
                whileTap={{ scale: 0.99 }}
                className="flex flex-col justify-between rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 hover:border-emerald-500/30 hover:bg-zinc-900/25 transition-all text-left relative cursor-pointer"
              >
                {/* Speech decorative element */}
                <Quote className="absolute right-6 top-6 h-10 w-10 text-zinc-800/40 pointer-events-none" />

                <div className="space-y-4">
                  {/* Rating indicator */}
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-sm text-zinc-350 italic leading-relaxed">
                    "{test.quote}"
                  </p>
                </div>

                <div className="mt-8 flex items-center space-x-3.5 pt-4 border-t border-zinc-900">
                  {/* Avatar wrapper */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-500/10 to-teal-400/15 border border-emerald-500/20 text-emerald-400 text-sm font-extrabold">
                    {test.author[0]}
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-zinc-100">{test.author}</h4>
                    <p className="text-[10px] text-zinc-500 mt-0.5">
                      {test.farm} &bull; <span className="text-zinc-400 font-semibold">{test.location}</span>
                    </p>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
