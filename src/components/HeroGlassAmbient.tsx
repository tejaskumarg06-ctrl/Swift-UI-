import React from 'react';

export const HeroGlassAmbient = () => {
  return (
    <div
      className="absolute inset-0 z-[1] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="hero-glass-blob animate-float-slow w-64 h-64 top-10 right-20 opacity-80" />
      <div className="hero-glass-blob animate-float-medium w-40 h-40 top-1/2 right-64 opacity-60" />
      <div className="hero-glass-blob animate-float-fast w-28 h-28 bottom-16 right-10 opacity-70" />
    </div>
  );
};
