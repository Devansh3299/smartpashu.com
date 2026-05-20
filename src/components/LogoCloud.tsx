import React from 'react';
import { DAIRIES } from '../data';

export default function LogoCloud() {
  const doubleDairies = [...DAIRIES, ...DAIRIES];

  return (
    <section className="bg-zinc-950 py-10 border-y border-zinc-900 select-none overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
          Trusted by 240+ professional dairies & cooperatives across India
        </h2>
        
        {/* Continuous horizontal slider container */}
        <div className="relative mt-8 w-full overflow-hidden mask-horizontal">
          
          {/* Loop and render double length array for infinite effect */}
          <div className="flex w-max animate-marquee space-x-12 py-2">
            {doubleDairies.map((dairy, idx) => (
              <div 
                key={`${dairy}-${idx}`} 
                className="flex items-center space-x-1.5 text-zinc-400 hover:text-emerald-400 font-bold transition-colors cursor-pointer text-sm sm:text-base tracking-tight"
              >
                <span>{dairy.slice(0, -2)}</span>
                <span className="text-emerald-500 font-extrabold text-xs">{dairy.slice(-1)}</span>
              </div>
            ))}
          </div>

          {/* Fallback styling block to inject infinite scroll rule safely */}
          <style dangerouslySetInnerHTML={{ __html: `
            .mask-horizontal {
              mask-image: linear-gradient(to right, transparent, white 20%, white 80%, transparent);
              -webkit-mask-image: linear-gradient(to right, transparent, white 20%, white 80%, transparent);
            }
            @keyframes marquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 28s linear infinite;
            }
            .animate-marquee:hover {
              animation-play-state: paused;
            }
          `}} />

        </div>
      </div>
    </section>
  );
}
