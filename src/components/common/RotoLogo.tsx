import React from "react";

export function RotoLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative w-9 h-9 flex-shrink-0">
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-sm">
          {/* Sun rays */}
          <circle cx="50" cy="40" r="14" fill="#F59E0B" />
          <path d="M50 14V22" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M28 22L34 28" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M72 22L66 28" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 40H28" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <path d="M72 40H80" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          {/* Green Leaf Swirl */}
          <path
            d="M20 66C28 46 54 44 78 48C72 68 50 78 20 66Z"
            fill="#16A34A"
          />
          <path
            d="M32 64C46 52 64 53 76 56C68 70 50 78 32 64Z"
            fill="#22C55E"
          />
          <path
            d="M45 74C65 72 82 62 86 46C90 70 65 84 45 74Z"
            fill="#15803D"
          />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-extrabold tracking-tight text-emerald-950 text-base leading-none">
          ROTO ENERGY
        </span>
        <span className="text-[8.5px] font-semibold text-emerald-700 tracking-wider uppercase mt-0.5 leading-none">
          Renewable Energy Solutions
        </span>
      </div>
    </div>
  );
}
