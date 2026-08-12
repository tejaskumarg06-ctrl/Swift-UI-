const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

if (!content.includes('declare global {')) {
  content = content.replace(
    'import { motion, AnimatePresence } from "motion/react";',
    'import { motion, AnimatePresence } from "motion/react";\nimport { useEffect, useRef } from "react";\ndeclare global {\n  interface Window {\n    gsap: any;\n  }\n}'
  );
} else {
  if (!content.includes('useEffect')) {
    content = content.replace('import React, { useState } from "react";', 'import React, { useState, useEffect, useRef } from "react";');
  }
  if (!content.includes('interface Window {')) {
    content = content.replace('declare global {', 'declare global {\n  interface Window {\n    gsap: any;\n  }');
  }
}

const refCode = `
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.gsap && gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.feature-card-gsap');
      
      // Initial state
      window.gsap.set(cards, { opacity: 0, y: 30 });
      
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          window.gsap.to(cards, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out"
          });
          observer.disconnect();
        }
      }, { threshold: 0.1 });
      
      observer.observe(gridRef.current);
      
      return () => observer.disconnect();
    }
  }, []);
`;

if (!content.includes('const gridRef = useRef')) {
  content = content.replace('export default function App() {', 'export default function App() {' + refCode);
}

content = content.replace(
  '<div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 md:gap-x-36 lg:gap-x-44 gap-y-16 md:gap-y-28 w-full max-w-5xl relative py-12">',
  '<div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-24 md:gap-x-36 lg:gap-x-44 gap-y-16 md:gap-y-28 w-full max-w-5xl relative py-12">'
);

const motionDivRegexLeft = /<motion\.div\s*initial=\{\{\s*opacity:\s*0,\s*x:\s*-30,\s*y:\s*15\s*\}\}\s*whileInView=\{\{\s*opacity:\s*1,\s*x:\s*0,\s*y:\s*0\s*\}\}\s*viewport=\{\{\s*once:\s*true,\s*margin:\s*"-100px"\s*\}\}\s*transition=\{\{\s*duration:\s*0\.8,\s*ease:\s*"easeOut"\s*\}\}\s*whileHover=\{\{\s*y:\s*-8,\s*transition:\s*\{\s*duration:\s*0\.2\s*\}\s*\}\}\s*className="relative z-10 w-full max-w-\[380px\] rounded-3xl bg-white\/45 backdrop-blur-xl border border-zinc-200\/60 p-8 shadow-\[0_20px_50px_rgba\(0,0,0,0\.03\),inset_0_1px_1px_rgba\(255,255,255,0\.7\)\] overflow-hidden"\s*>/g;

content = content.replace(motionDivRegexLeft, '<div className="feature-card-gsap opacity-0 relative z-10 w-full max-w-[380px] rounded-3xl bg-white/45 backdrop-blur-xl border border-zinc-200/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden transition-transform duration-200 hover:-translate-y-2">');

const motionDivRegexRight = /<motion\.div\s*initial=\{\{\s*opacity:\s*0,\s*x:\s*30,\s*y:\s*15\s*\}\}\s*whileInView=\{\{\s*opacity:\s*1,\s*x:\s*0,\s*y:\s*0\s*\}\}\s*viewport=\{\{\s*once:\s*true,\s*margin:\s*"-100px"\s*\}\}\s*transition=\{\{\s*duration:\s*0\.8,\s*ease:\s*"easeOut"\s*\}\}\s*whileHover=\{\{\s*y:\s*-8,\s*transition:\s*\{\s*duration:\s*0\.2\s*\}\s*\}\}\s*className="relative z-10 w-full max-w-\[380px\] rounded-3xl bg-white\/45 backdrop-blur-xl border border-zinc-200\/60 p-8 shadow-\[0_20px_50px_rgba\(0,0,0,0\.03\),inset_0_1px_1px_rgba\(255,255,255,0\.7\)\] overflow-hidden"\s*>/g;

content = content.replace(motionDivRegexRight, '<div className="feature-card-gsap opacity-0 relative z-10 w-full max-w-[380px] rounded-3xl bg-white/45 backdrop-blur-xl border border-zinc-200/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden transition-transform duration-200 hover:-translate-y-2">');

fs.writeFileSync('src/App.tsx', content);
