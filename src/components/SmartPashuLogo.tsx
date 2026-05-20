import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function SmartPashuLogo({ className = "h-11", iconOnly = false }: LogoProps) {
  return (
    <div className={`flex items-center space-x-3 select-none ${className}`}>
      {/* Dynamic Cow + Smart Collar SVG Icon */}
      <div className="relative flex-shrink-0">
        <svg 
          viewBox="0 0 120 120" 
          className="h-10 w-10 sm:h-11 sm:w-11 drop-shadow-[0_0_12px_rgba(16,185,129,0.25)]" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle Outer Glow Accent Ring */}
          <circle cx="60" cy="60" r="56" className="stroke-emerald-500/10" strokeWidth="2" strokeDasharray="3 3" />
          
          {/* Cow Head Base and Ear Structure */}
          <path 
            d="M50 14 C48 10 32 15 28 21 C23 27 21 34 26 39 C31 44 42 38 46 34 L50 25 Z" 
            fill="currentColor" 
            className="text-white"
          />
          {/* Holstein-Friesian Cow Head Shape Face Profile Facing Right */}
          <path 
            d="M32 30 
               C26 33, 21 44, 25 50 
               C28 54, 30 52, 35 48
               C42 42, 45 42, 48 45
               C52 48, 54 62, 58 68
               C61 72, 65 74, 76 75
               C84 76, 92 68, 96 60
               C100 52, 98 48, 92 46
               C86 44, 82 45, 80 43
               C76 40, 72 26, 60 20
               C50 15, 38 24, 32 30 Z" 
            fill="currentColor"
            className="text-white"
          />
          
          {/* Curved Left Horn */}
          <path 
            d="M48 22 C48 12, 40 8, 43 2 C44 0, 52 1, 54 13 Z" 
            fill="currentColor" 
            className="text-zinc-300"
          />
          {/* Curved Right Horn */}
          <path 
            d="M56 18 C58 9, 52 5, 57 0 C58 -1, 64 2, 63 11 C61 14, 58 16, 56 18 Z" 
            fill="currentColor" 
            className="text-emerald-300"
          />

          {/* Holstein Black Spots Overlying Face */}
          <path 
            d="M50 26 
               C54 28, 57 32, 59 36 
               C60 42, 52 48, 48 52 
               C42 56, 38 68, 45 74 
               C52 80, 68 76, 75 68 
               C82 60, 78 48, 70 42
               C62 36, 58 24, 50 26 Z" 
            fill="currentColor" 
            className="text-zinc-950" 
          />
          {/* Snout Details and Muzzle */}
          <path 
            d="M86 47 C89 48, 93 49, 94 53 C95 56, 91 59, 87 58 C84 57, 83 55, 84 52 C84 50, 85 48, 86 47 Z" 
            fill="currentColor" 
            className="text-zinc-950"
          />

          {/* Majestic Intelligent Radar Eye (detects, blinks, streams) */}
          <circle cx="65" cy="38" r="4.5" fill="currentColor" className="text-zinc-950" />
          <circle cx="66" cy="37" r="1.5" fill="white" />

          {/* THE SMART COLLAR - Wrapped around neck in high contrast */}
          <path 
            d="M31 52 C30 55, 33 65, 37 73 C42 81, 48 88, 55 93" 
            stroke="currentColor" 
            strokeWidth="9" 
            strokeLinecap="round"
            className="text-emerald-500"
          />
          <path 
            d="M32 53 C31 56, 34 64, 38 72 C43 80, 49 86, 54 91" 
            stroke="currentColor" 
            strokeWidth="4" 
            strokeLinecap="round"
            className="text-zinc-900"
          />

          {/* SMART TELEMETRY MEDALLION WITH SIGNAL WAVES */}
          <circle cx="58" cy="94" r="14" fill="currentColor" className="text-emerald-500" />
          <circle cx="58" cy="94" r="11" fill="currentColor" className="text-zinc-900" />
          
          {/* Waves Signal symbol (WiFi emblem) */}
          <circle cx="58" cy="98" r="1.5" fill="currentColor" className="text-emerald-400" />
          <path 
            d="M53.5 94.5 A 6 6 0 0 1 62.5 94.5" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            className="text-emerald-400"
          />
          <path 
            d="M51 91 A 10 10 0 0 1 65 91" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            strokeLinecap="round" 
            className="text-emerald-400"
          />
        </svg>

        {/* Outer Halo pulsing radar effect */}
        <span className="absolute -bottom-1 -right-1 flex h-4.5 w-4.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4.5 w-4.5 bg-emerald-500 text-[8px] text-zinc-950 font-black items-center justify-center shadow-md">
            ●
          </span>
        </span>
      </div>

      {/* Brand Logotype Styled in Bold Italic precisely matching screenshot */}
      {!iconOnly && (
        <div className="flex flex-col">
          <div className="flex items-baseline">
            <span className="text-lg sm:text-xl font-black italic tracking-tight text-white font-sans">
              Smart<span className="text-emerald-500">Pashu</span>
            </span>
            <span className="text-emerald-400 font-bold text-base sm:text-lg italic">.in</span>
          </div>
          
          {/* Underline segment with node-pin limits in pure CSS */}
          <div className="flex items-center w-full mt-0.5">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500"></div>
            <div className="h-[2px] flex-grow bg-gradient-to-r from-emerald-500 to-transparent"></div>
            <div className="h-1 w-1 rounded-full bg-emerald-500/40"></div>
          </div>
        </div>
      )}
    </div>
  );
}
