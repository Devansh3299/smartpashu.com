import React, { useState } from 'react';
import { CalendarDays, AlertCircle, CheckCircle, ArrowRight, Loader2, Landmark } from 'lucide-react';
import { motion } from 'motion/react';

export default function DemoForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    herdSize: '1–10 cows',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Basic Indian phonenumber check
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your name.');
      return;
    }
    if (formData.phone.replace(/[^0-9]/g, '').length < 10) {
      setErrorMessage('Please provide a valid 10-digit phone/WhatsApp number.');
      return;
    }
    if (!formData.location.trim()) {
      setErrorMessage('Please state your Village, District, or State.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API registration lag
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1500);
  };

  return (
    <section className="bg-zinc-950 py-20 lg:py-28 text-white relative select-none">
      <div className="absolute left-1/3 bottom-10 -z-10 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column values */}
          <div className="lg:col-span-5 space-y-5 text-center lg:text-left">
            <span className="text-sm font-bold uppercase tracking-widest text-emerald-400">
              // Book a demo
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to future-proof your farm?
            </h2>
            <p className="text-base text-zinc-400">
              We understand that seeing is believing. We'll arrange a free, on-site, fully functional hardware collar demo anywhere across India within 7 days.
            </p>

            <div className="pt-6 border-t border-zinc-90 w-full lg:max-w-md select-none grid grid-cols-3 gap-3">
              <div className="text-center bg-zinc-900/40 border border-zinc-900 rounded-xl p-3">
                <span className="text-emerald-400 font-extrabold text-lg block">7 Days</span>
                <span className="text-[9px] text-zinc-500 font-bold uppercase mt-0.5">On-site setup</span>
              </div>
              <div className="text-center bg-zinc-900/40 border border-zinc-900 rounded-xl p-3">
                <span className="text-emerald-400 font-extrabold text-lg block">Free</span>
                <span className="text-[9px] text-zinc-500 font-bold uppercase mt-0.5">Hardware test</span>
              </div>
              <div className="text-center bg-zinc-900/40 border border-zinc-900 rounded-xl p-3">
                <span className="text-emerald-400 font-extrabold text-lg block">India</span>
                <span className="text-[9px] text-zinc-500 font-bold uppercase mt-0.5">Full support</span>
              </div>
            </div>
          </div>

          {/* Right Column Interactive Form card */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            
            <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 md:p-8 backdrop-blur-md shadow-xl">
              
              {submitSuccess ? (
                <div className="text-center py-8 space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white">Demo request registered!</h3>
                    <p className="mt-2 text-xs text-zinc-402 leading-relaxed">
                      Thank you, <span className="text-emerald-400 font-bold">{formData.name}</span>! Our regional manager for <span className="text-zinc-200 font-semibold">{formData.location}</span> will call your WhatsApp number <span className="text-zinc-200 font-mono font-bold">{formData.phone}</span> within 24 hours to secure your slots.
                    </p>
                  </div>
                  <div className="rounded-lg bg-zinc-950 p-3 border border-zinc-900 text-[11px] text-zinc-500 text-center">
                    Estimated agent dispatch arrival: <span className="text-emerald-400 font-semibold">Under 7 Business Days</span>
                  </div>
                  <button 
                    onClick={() => {
                      setSubmitSuccess(false);
                      setFormData({ name: '', phone: '', location: '', herdSize: '1–10 cows' });
                    }}
                    className="text-xs font-bold text-zinc-400 hover:text-white cursor-pointer px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-900/40"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {errorMessage && (
                    <div className="flex items-center space-x-2.5 rounded-xl bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-400">
                      <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-extrabold text-zinc-400 uppercase tracking-widest">
                      Your name
                    </label>
                    <input 
                      type="text" 
                      id="name"
                      placeholder="Ramesh Patel"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="mt-1.5 w-full rounded-xl border border-zinc-805 bg-zinc-950/40 py-2.5 px-3.5 text-xs text-white focus:border-emerald-500 focus:outline-none placeholder-zinc-650"
                      required
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-extrabold text-zinc-400 uppercase tracking-widest">
                      Phone (WhatsApp preferred)
                    </label>
                    <input 
                      type="tel" 
                      id="phone"
                      placeholder="+91 98XXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="mt-1.5 w-full rounded-xl border border-zinc-805 bg-zinc-950/40 py-2.5 px-3.5 text-xs text-white focus:border-emerald-500 focus:outline-none placeholder-zinc-650"
                      required
                    />
                  </div>

                  {/* Location field */}
                  <div>
                    <label htmlFor="location" className="block text-xs font-extrabold text-zinc-400 uppercase tracking-widest">
                      Village / District
                    </label>
                    <input 
                      type="text" 
                      id="location"
                      placeholder="Anand, Gujarat"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="mt-1.5 w-full rounded-xl border border-zinc-805 bg-zinc-950/40 py-2.5 px-3.5 text-xs text-white focus:border-emerald-500 focus:outline-none placeholder-zinc-650"
                      required
                    />
                  </div>

                  {/* Herd size drop selector */}
                  <div>
                    <label htmlFor="herdSize" className="block text-xs font-extrabold text-zinc-400 uppercase tracking-widest">
                      Herd size
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
                      {['1–10 cows', '11–50 cows', '51–100 cows', '100+ cows'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setFormData({...formData, herdSize: opt})}
                          className={`py-2 px-1 text-center rounded-lg border text-[10px] font-bold cursor-pointer transition-all ${
                            formData.herdSize === opt 
                              ? 'bg-emerald-500 text-black border-transparent' 
                              : 'bg-zinc-950/50 text-zinc-400 border-zinc-850 hover:text-white'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-6 w-full flex items-center justify-center rounded-xl bg-emerald-500 hover:bg-emerald-400 py-3.5 text-center text-xs font-black uppercase text-black cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.25)] transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        <span>Registering slot...</span>
                      </>
                    ) : (
                      <>
                        <span>Request my free demo</span>
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
