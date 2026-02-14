import React from "react";

export default function Card({ children, className = "" }) {
  return (
    <div 
      className={`
        relative overflow-hidden
        /* Base Layer - Icy Gradient instead of flat white */
        bg-gradient-to-br from-white via-white to-sky-50/80
        /* Rounded corners */
        rounded-[2rem]
        /* Borders - slightly thicker, changing color on hover */
        border-2 border-sky-100/80 hover:border-sky-300/50
        /* Shadows - Soft base blue glow, intensifying on hover */
        shadow-lg shadow-sky-100/40
        hover:shadow-2xl hover:shadow-sky-400/30
        /* Spacing */
        p-6 md:p-8
        /* Animations - Smoother, with lift and slight scale */
        transition-all duration-500 ease-out
        hover:-translate-y-2 hover:scale-[1.02]
        /* Group for inner element targets */
        group
        /* Injected classes */
        ${className}
      `}
    >
      {/* DECORATION 1: Permanent "Ice Refraction" Glow in top right */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-sky-400/10 blur-3xl rounded-full pointer-events-none mix-blend-multiply" />

      {/* DECORATION 2: Moving "Sheen" Gradient on Hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out pointer-events-none transform -translate-x-full group-hover:translate-x-full" style={{ transitionDuration: '1.5s' }} />
      
      {/* Content relative z-index to sit above decorations */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}