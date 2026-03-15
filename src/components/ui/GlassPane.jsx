import React from 'react';

export default function GlassPane({ children, className = "" }) {
  return (
    <div className={`
      relative overflow-hidden
      bg-white/[0.03] backdrop-blur-2xl 
      border border-white/10 rounded-2xl 
      shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]
      before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/5 before:to-transparent before:pointer-events-none
      ${className}
    `}>
      {children}
    </div>
  );
}