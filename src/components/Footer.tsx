import React, { useState } from 'react';
import { Send, ChevronRight } from 'lucide-react';
import SmartPashuLogo from './SmartPashuLogo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    
    setIsSubmitting(true);
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email: email.trim() }),
      });
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900/80 pt-16 pb-12 text-zinc-400 select-none">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-900">
          
          {/* Brand copy & slogan */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center">
              <SmartPashuLogo />
            </div>
            
            <p className="text-xs leading-relaxed text-zinc-400 max-w-sm">
              AI + IoT for the next generation of dairy. Healthier herds, smarter farms, more profit. Protecting dairy operations across Bharat.
            </p>

            {/* Newsletter input */}
            <form onSubmit={handleSubscribe} className="pt-2 max-w-xs">
              <p className="text-[10px] font-bold text-zinc-550 uppercase tracking-widest mb-1.5">Join our Dairy intelligence reports</p>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="you@farm.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-zinc-900 bg-zinc-900/60 py-2 pl-3 pr-10 text-xs text-white focus:border-emerald-500 focus:outline-none placeholder-zinc-600"
                  required
                />
                <button 
                  type="submit"
                  className="absolute right-1 top-1 flex h-6 w-8 items-center justify-center rounded-md bg-emerald-500 hover:bg-emerald-400 text-black cursor-pointer transition-colors"
                >
                  <Send className="h-3 w-3" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[10px] font-bold text-emerald-400 mt-1.5">Subscribed! Check email shortly.</p>
              )}
            </form>
          </div>

          {/* Links structure columns */}
          <div className="md:col-span-8 grid grid-cols-3 gap-6">
            
            {/* Column 1: Product */}
            <div>
              <h5 className="text-xs font-extrabold text-white uppercase tracking-widest">Product</h5>
              <ul className="mt-4 space-y-2 text-xs">
                {['Features', 'Dashboard', 'Pricing', 'Changelog'].map((link) => (
                  <li key={link}>
                    <span className="hover:text-emerald-400 cursor-pointer text-zinc-400 transition-colors flex items-center">
                      <ChevronRight className="h-2.5 w-2.5 mr-1 text-zinc-650" /> {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Company */}
            <div>
              <h5 className="text-xs font-extrabold text-white uppercase tracking-widest">Company</h5>
              <ul className="mt-4 space-y-2 text-xs">
                {['About', 'Careers', 'Press', 'Contact'].map((link) => (
                  <li key={link}>
                    <span className="hover:text-emerald-400 cursor-pointer text-zinc-400 transition-colors flex items-center">
                      <ChevronRight className="h-2.5 w-2.5 mr-1 text-zinc-650" /> {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Resources */}
            <div>
              <h5 className="text-xs font-extrabold text-white uppercase tracking-widest">Resources</h5>
              <ul className="mt-4 space-y-2 text-xs">
                {['Docs', 'Guides', 'API', 'Status'].map((link) => (
                  <li key={link}>
                    <span className="hover:text-emerald-400 cursor-pointer text-zinc-400 transition-colors flex items-center">
                      <ChevronRight className="h-2.5 w-2.5 mr-1 text-zinc-650" /> {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        {/* Bottom meta row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-zinc-550 font-bold uppercase tracking-wider">
          <span>&copy; 2026 SmartPashu Technologies &bull; Made in India</span>
          
          <div className="flex items-center space-x-6">
            <span className="hover:text-zinc-450 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-zinc-450 cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-zinc-450 cursor-pointer transition-colors">Security</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
