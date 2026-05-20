import React, { useState } from 'react';
import { PRICING_PLANS } from '../data';
import { Check, ArrowRight, Activity, Percent, Landmark } from 'lucide-react';
import { motion } from 'motion/react';

interface PricingCalculatorProps {
  onPlanSelected: (planName: string, herdSize: number) => void;
}

export default function PricingCalculator({ onPlanSelected }: PricingCalculatorProps) {
  const [herdSize, setHerdSize] = useState<number>(35);

  // ROI Math
  // 1. System/device cost per cow with smart collar included (Starter = ₹3,000, Pro = ₹2,500)
  const systemCostPerCow = herdSize <= 10 ? 3000 : 2500;
  const totalSystemCost = herdSize * systemCostPerCow;

  // 2. Annual milk productivity gain estimates:
  // Avg cow in India produces ~15 liters of milk/day. Boost of 18% = ~2.7 L more daily.
  // Milk price in India averaged ~₹45 - ₹50 per liter. We use conservative progress.
  const dailyGainLitersPerCow = 2.4; 
  const annualGainLiters = herdSize * dailyGainLitersPerCow * 305; // 305 active lactation days
  const averageMilkPriceINR = 48;
  const annualMilkRevenueBoost = Math.round(annualGainLiters * averageMilkPriceINR);

  // 3. Vet cost savings (Ramesh and Vikram estimates ₹14,000 Saved / Cow / Year)
  const annualVetSavings = herdSize * 14000;

  // 4. Total Annual Net Benefit
  const annualNetSavings = annualMilkRevenueBoost + annualVetSavings - totalSystemCost;
  const paybackPeriodMonths = Math.min(4, Number(((totalSystemCost) / (annualNetSavings / 12)).toFixed(1)));

  return (
    <section id="pricing" className="bg-zinc-950 py-20 lg:py-28 text-white relative select-none border-y border-zinc-900">
      <div className="absolute right-1/4 top-1/3 -z-10 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-400">
            // Pricing
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Honest pricing. Pays for itself.
          </h2>
          <p className="mt-4 text-base text-zinc-400">
            Most farmers recover their cost in under 4 months from yield gains alone. Select a tier or run your own numbers below.
          </p>
        </div>

        {/* Pricing Layout Container */}
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {PRICING_PLANS.map((plan, idx) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, scale: 1.02, boxShadow: "0 25px 50px -12px rgba(16, 185, 129, 0.12)" }}
                whileTap={{ scale: 0.98 }}
                className={`flex flex-col justify-between rounded-2xl border bg-zinc-900/10 p-6 relative transition-colors ${
                  plan.popular 
                    ? 'border-emerald-500 bg-zinc-900/35 shadow-[0_0_20px_rgba(16,185,129,0.15)] ring-1 ring-emerald-500/60' 
                    : 'border-zinc-900 hover:border-zinc-800 bg-zinc-900/15'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-black uppercase text-black">
                     Most Popular
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-black text-white">{plan.name}</h3>
                  <p className="mt-2 text-xs text-zinc-400 leading-normal">{plan.description}</p>
                  
                  {/* Monthly price layout */}
                  <div className="mt-5 flex items-baseline">
                    <span className="text-3xl font-black text-white">
                      {plan.price === -1 ? 'Custom' : `₹${plan.price}`}
                    </span>
                    <span className="ml-1.5 text-xs text-zinc-500 font-medium">
                      / {plan.period}
                    </span>
                  </div>

                  <p className="mt-2 text-[11px] font-mono font-medium text-zinc-450 uppercase tracking-widest">
                    {plan.limits}
                  </p>

                  <ul className="mt-6 space-y-3.5 border-t border-zinc-900/80 pt-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center space-x-2.5 text-xs text-zinc-300">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  onClick={() => onPlanSelected(plan.name, plan.name === 'Starter' ? 8 : plan.name === 'Professional' ? 45 : 120)}
                  className={`mt-8 w-full rounded-xl py-3 text-center text-xs font-bold transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-emerald-500 text-black hover:bg-emerald-400 font-extrabold shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                      : 'bg-zinc-900 text-zinc-200 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800'
                  }`}
                >
                  Get started
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dynamic ROI Interactive Calculator Area */}
        <div className="mx-auto mt-16 max-w-4xl rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 md:p-8 backdrop-blur-md">
          <div className="flex items-center space-x-2 mb-6">
            <Activity className="h-5 w-5 text-emerald-400" />
            <h3 className="text-base font-extrabold text-white uppercase tracking-wider">Dynamic ROI & Savings Calculator</h3>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Slider Input Block */}
            <div className="md:col-span-6 space-y-4">
              <label className="block text-sm font-extrabold text-zinc-300">
                Your Current Herd Size: <span className="text-emerald-400 font-black text-lg pl-1">{herdSize}</span> {herdSize === 1 ? 'cow' : 'cows'}
              </label>
              
              <input 
                type="range" 
                min="1" 
                max="150" 
                value={herdSize} 
                onChange={(e) => setHerdSize(Number(e.target.value))}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 focus:outline-none"
              />

              <div className="flex justify-between text-[11px] font-mono text-zinc-500">
                <span>1 Cow (Starter)</span>
                <span>150 Cows (Scale scale)</span>
              </div>

              <div className="pt-4 border-t border-zinc-900 space-y-2">
                <div className="flex justify-between text-xs text-zinc-400 font-medium">
                  <span>Smart Collar Price:</span>
                  <span className="font-mono text-emerald-400 font-extrabold">₹{systemCostPerCow} / cow (with collar)</span>
                </div>
                <div className="flex justify-between text-xs text-zinc-400 font-medium">
                  <span>Total Investment:</span>
                  <span className="font-mono text-white font-black">₹{totalSystemCost.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Simulated Return display banner */}
            <div className="md:col-span-6 rounded-xl bg-zinc-950 p-4 border border-zinc-900 space-y-4">
              
              <p className="text-[10px] font-extrabold tracking-widest text-emerald-400 uppercase">
                Estimated Annual Net Savings
              </p>

              <div>
                <span className="text-2xl font-black text-white">
                  ₹{annualNetSavings.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-zinc-500 font-medium block mt-0.5">
                  After device & system cost deductions
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 border-t border-zinc-900 pt-3">
                
                <div>
                  <p className="text-[9px] font-extrabold text-zinc-550 uppercase">Milk Boost value</p>
                  <p className="text-sm font-bold text-emerald-400">
                    +₹{annualMilkRevenueBoost.toLocaleString('en-IN')}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] font-extrabold text-zinc-550 uppercase">Vet Costs saved</p>
                  <p className="text-sm font-bold text-emerald-400">
                    +₹{annualVetSavings.toLocaleString('en-IN')}
                  </p>
                </div>

              </div>

              <div className="rounded bg-emerald-500/[0.04] border border-emerald-500/10 p-2.5 flex items-center justify-between text-xs">
                <span className="text-zinc-400 font-medium">Model custom Payback Period:</span>
                <span className="font-extrabold text-white flex items-center">
                  <Landmark className="h-3.5 w-3.5 mr-1.5 text-teal-400" /> ~{paybackPeriodMonths} Months
                </span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
