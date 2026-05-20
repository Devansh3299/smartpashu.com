import React, { useState, useEffect } from 'react';
import { CalendarDays, AlertCircle, CheckCircle, ArrowRight, Loader2, Mail, ExternalLink, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface EmailLog {
  id: string;
  timestamp: string;
  type: string;
  recipient: string;
  subject: string;
  status: "success" | "warning" | "error";
  message: string;
  previewUrl?: string;
}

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
  const [mailLogs, setMailLogs] = useState<EmailLog[]>([]);
  const [lastPreviewUrl, setLastPreviewUrl] = useState<string | null>(null);

  // Fetch email logs on mount and after successful submission
  const fetchLogs = async () => {
    try {
      const res = await fetch('/api/email-logs');
      if (res.ok) {
        const data = await res.json();
        setMailLogs(data.logs || []);
      }
    } catch (err) {
      console.error('Failed fetching email log trail:', err);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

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
    
    try {
      const response = await fetch('/api/submit-demo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          location: formData.location.trim(),
          herdSize: formData.herdSize,
          source: "Main Site Book Demo Form"
        }),
      });

      const resData = await response.json();
      
      if (response.ok && resData.success) {
        setSubmitSuccess(true);
        if (resData.previewUrl) {
          setLastPreviewUrl(resData.previewUrl);
        }
        // Refresh logging stream
        await fetchLogs();
      } else {
        setErrorMessage(resData.error || 'High traffic detected. Please try submitting again shortly.');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage('Offline check. Connection to co-founder servers interrupted.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-zinc-950 py-20 lg:py-28 text-white relative select-none">
      {/* Dynamic blurred radial glows */}
      <div className="absolute left-1/4 bottom-10 -z-10 h-96 w-96 rounded-full bg-emerald-500/[0.03] blur-3xl" />
      <div className="absolute right-10 top-1/4 -z-10 h-72 w-72 rounded-full bg-cyan-500/[0.02] blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column values and background details */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <motion.span 
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-xs font-black uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20"
            >
              // Secure On-site Trial
            </motion.span>
            
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
              Ready to future-proof your farm?
            </h2>
            <p className="text-base text-zinc-400 leading-relaxed">
              We understand that seeing is believing. We will arrange a free, on-site, fully functional smart collar hardware demo anywhere across India within 7 days.
            </p>

            <div className="pt-6 border-t border-zinc-900 w-full lg:max-w-md select-none grid grid-cols-3 gap-3">
              <div className="text-center bg-zinc-900/40 border border-zinc-900/60 rounded-xl p-3">
                <span className="text-emerald-400 font-extrabold text-lg block">7 Days</span>
                <span className="text-[9px] text-zinc-500 font-bold uppercase mt-0.5">On-site setup</span>
              </div>
              <div className="text-center bg-zinc-900/40 border border-zinc-900/60 rounded-xl p-3">
                <span className="text-emerald-400 font-extrabold text-lg block">Free</span>
                <span className="text-[9px] text-zinc-500 font-bold uppercase mt-0.5">Hardware test</span>
              </div>
              <div className="text-center bg-emerald-500 font-extrabold text-lg block text-zinc-950 rounded-xl p-3">
                <span className="font-extrabold block">India</span>
                <span className="text-[9px] font-bold uppercase mt-0.5">Full support</span>
              </div>
            </div>

            {/* Recipients Callout */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-xl p-4 max-w-md">
              <div className="flex items-center space-x-2 text-zinc-300 text-xs font-bold mb-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                <span>Dual Co-Founders Routing Active</span>
              </div>
              <p className="text-[11px] text-zinc-500 leading-snug">
                All form telemetry, user bookings, and diagnostics are wired to send real-time alerts to the central co-founder accounts:
              </p>
              <div className="mt-3 space-y-1 block font-mono text-[11px] text-emerald-400">
                <div className="flex items-center space-x-1.5 bg-zinc-950 p-1.5 rounded border border-zinc-900">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>devanshubhalerao1006@gmail.com</span>
                </div>
                <div className="flex items-center space-x-1.5 bg-zinc-950 p-1.5 rounded border border-zinc-900">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  <span>bhushanmute2001@gmail.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Interactive Form card */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-900 bg-zinc-900/10 p-6 md:p-8 backdrop-blur-md shadow-xl">
              
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-8 space-y-5"
                  >
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.15)] animate-bounce">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-white">Indian Regional Slot Locked!</h3>
                      <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                        Excellent, <span className="text-emerald-400 font-bold">{formData.name}</span>! Automated co-founder notifications with livestock metrics have been submitted correctly.
                      </p>
                    </div>

                    {lastPreviewUrl && (
                      <div className="bg-emerald-950/20 border border-emerald-900/30 rounded-xl p-4 max-w-sm mx-auto space-y-2.5">
                        <div className="flex items-center justify-center space-x-2 text-xs font-bold text-emerald-400">
                          <Mail className="h-4 w-4" />
                          <span>Mailing Channel Verified!</span>
                        </div>
                        <p className="text-[10px] text-zinc-400">
                          Click below to inspect the actual generated layout sent to the founders in the Sandbox test server:
                        </p>
                        <a 
                          href={lastPreviewUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-[11px] font-black uppercase px-3.5 py-2 transition-all cursor-pointer shadow-lg"
                        >
                          <span>Inspect Outbox Email</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}

                    <div className="rounded-lg bg-zinc-950 p-3.5 border border-zinc-900 text-[11px] text-zinc-500 text-center">
                      Our dispatch specialist will contact your WhatsApp <span className="text-zinc-300 font-mono font-bold">{formData.phone}</span> in <span className="text-emerald-400 font-semibold">Under 24 Hours</span>.
                    </div>
                    
                    <button 
                      onClick={() => {
                        setSubmitSuccess(false);
                        setLastPreviewUrl(null);
                        setFormData({ name: '', phone: '', location: '', herdSize: '1–10 cows' });
                      }}
                      className="text-xs font-extrabold text-zinc-400 hover:text-white cursor-pointer px-4 py-2.5 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-900 transition-colors"
                    >
                      Submit another request
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    
                    {errorMessage && (
                      <div className="flex items-center space-x-2.5 rounded-xl bg-red-500/10 border border-red-500/20 p-3.5 text-xs text-red-400">
                        <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    {/* Name field */}
                    <div>
                      <label htmlFor="name" className="block text-xs font-extrabold text-zinc-400 uppercase tracking-widest">
                        Farmer / Proprietor Name
                      </label>
                      <input 
                        type="text" 
                        id="name"
                        placeholder="e.g. Ramesh Patel"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="mt-1.5 w-full rounded-xl border border-zinc-850 bg-zinc-950/40 py-2.5 px-3.5 text-xs text-white focus:border-emerald-500 focus:outline-none placeholder-zinc-700 transition-all font-medium"
                        required
                      />
                    </div>

                    {/* Phone field */}
                    <div>
                      <label htmlFor="phone" className="block text-xs font-extrabold text-zinc-400 uppercase tracking-widest">
                        WhatsApp Contact Number
                      </label>
                      <input 
                        type="tel" 
                        id="phone"
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="mt-1.5 w-full rounded-xl border border-zinc-850 bg-zinc-950/40 py-2.5 px-3.5 text-xs text-white focus:border-emerald-500 focus:outline-none placeholder-zinc-700 transition-all font-mono"
                        required
                      />
                    </div>

                    {/* Location field */}
                    <div>
                      <label htmlFor="location" className="block text-xs font-extrabold text-zinc-400 uppercase tracking-widest">
                        Village, District or State
                      </label>
                      <input 
                        type="text" 
                        id="location"
                        placeholder="e.g. Anand, Gujarat"
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        className="mt-1.5 w-full rounded-xl border border-zinc-850 bg-zinc-950/40 py-2.5 px-3.5 text-xs text-white focus:border-emerald-500 focus:outline-none placeholder-zinc-700 transition-all font-medium"
                        required
                      />
                    </div>

                    {/* Herd size selection GRID */}
                    <div>
                      <label className="block text-xs font-extrabold text-zinc-400 uppercase tracking-widest">
                        Lactating Cow Herd Count
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
                        {['1–10 cows', '11–50 cows', '51–100 cows', '100+ cows'].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setFormData({...formData, herdSize: opt})}
                            className={`py-2 px-1 text-center rounded-lg border text-[10px] font-bold cursor-pointer transition-all ${
                              formData.herdSize === opt 
                                ? 'bg-emerald-500 text-zinc-950 font-black border-transparent shadow-[0_0_12px_rgba(16,185,129,0.3)]' 
                                : 'bg-zinc-950/40 text-zinc-400 border-zinc-850 hover:bg-zinc-900 hover:text-white'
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
                      className="mt-6 w-full flex items-center justify-center rounded-xl bg-emerald-500 hover:bg-emerald-400 py-3.5 text-center text-xs font-black uppercase text-zinc-950 cursor-pointer shadow-[0_0_20px_rgba(16,185,129,0.25)] hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] transition-all"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4.5 w-4.5 animate-spin text-zinc-950" />
                          <span>Submitting and emailing co-founders...</span>
                        </>
                      ) : (
                        <>
                          <span>Secure Free Hardware Trial Entry</span>
                          <ArrowRight className="ml-2 h-4 w-4 text-zinc-950" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>

            {/* Email Dispatch Audit Monitor Panel */}
            <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <h4 className="text-xs font-black uppercase tracking-widest text-zinc-300">Operational Email Outbox Trail</h4>
                </div>
                <span className="text-[9px] font-bold text-zinc-550 uppercase tracking-wider bg-zinc-900 border border-zinc-850 px-2 py-0.5 rounded">
                  Gateway Logging
                </span>
              </div>
              
              <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                {mailLogs.length === 0 ? (
                  <div className="text-center py-4 text-zinc-650 text-[11px] italic font-mono">
                    No outbound emails recorded in this session. Send a lead above to test!
                  </div>
                ) : (
                  mailLogs.map((log) => (
                    <div key={log.id} className="text-[11px] bg-zinc-900 border border-zinc-850/60 rounded p-2.5 space-y-1 font-mono hover:border-emerald-500/20 transition-all">
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-400 font-bold">[{log.timestamp}]</span>
                        <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-1 rounded-sm">
                          GATEWAY_DISPATCH
                        </span>
                      </div>
                      <div className="text-zinc-400">
                        <span className="text-zinc-500">Recipients:</span> {log.recipient}
                      </div>
                      <div className="text-zinc-300 truncate">
                        <span className="text-zinc-500">Subject:</span> {log.subject}
                      </div>
                      <div className="text-zinc-500 flex items-center justify-between pt-1 border-t border-zinc-900/40 text-[10px]">
                        <span>St: {log.message}</span>
                        {log.previewUrl && (
                          <a 
                            href={log.previewUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-emerald-400 hover:underline flex items-center space-x-1 font-bold"
                          >
                            <span>Inspect</span>
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
