const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// We need to find the Architectural Feature Grid Cards and modify them.
// They are inside <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 md:gap-x-36 lg:gap-x-44 gap-y-16 md:gap-y-28 w-full max-w-5xl relative py-12">
// They are currently motion.div elements.

// 1. Add gsap import / declaration at the top
if (!content.includes('declare global {')) {
  content = content.replace(
    'import { motion, AnimatePresence } from "motion/react";',
    'import { motion, AnimatePresence } from "motion/react";\nimport { useEffect, useRef } from "react";\ndeclare global {\n  interface Window {\n    gsap: any;\n  }\n}'
  );
} else {
  // If we already have imports, just make sure useEffect and useRef are there, we know they might not be since it just used useState.
  content = content.replace('import React, { useState } from "react";', 'import React, { useState, useEffect, useRef } from "react";');
  if (!content.includes('interface Window {')) {
    content = content.replace('declare global {', 'declare global {\n  interface Window {\n    gsap: any;\n  }');
  }
}

// 2. Add the ref and useEffect in the App component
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

// 3. Add ref to the grid
content = content.replace(
  '<div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 md:gap-x-36 lg:gap-x-44 gap-y-16 md:gap-y-28 w-full max-w-5xl relative py-12">',
  '<div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-x-24 md:gap-x-36 lg:gap-x-44 gap-y-16 md:gap-y-28 w-full max-w-5xl relative py-12">'
);

// 4. Change motion.div to div and add class feature-card-gsap
// We can use regex to replace all motion.div in the cards area.
// Let's do it carefully by reading the file and replacing just the motion.divs that have initial={{ opacity: 0, x: -30, y: 15 }} etc.

const motionDivRegexLeft = /<motion\.div\s*initial=\{\{\s*opacity:\s*0,\s*x:\s*-30,\s*y:\s*15\s*\}\}\s*whileInView=\{\{\s*opacity:\s*1,\s*x:\s*0,\s*y:\s*0\s*\}\}\s*viewport=\{\{\s*once:\s*true,\s*margin:\s*"-100px"\s*\}\}\s*transition=\{\{\s*duration:\s*0\.8,\s*ease:\s*"easeOut"\s*\}\}\s*whileHover=\{\{\s*y:\s*-8,\s*transition:\s*\{\s*duration:\s*0\.2\s*\}\s*\}\}\s*className="relative z-10 w-full max-w-\[380px\] rounded-3xl bg-white\/45 backdrop-blur-xl border border-zinc-200\/60 p-8 shadow-\[0_20px_50px_rgba\(0,0,0,0\.03\),inset_0_1px_1px_rgba\(255,255,255,0\.7\)\] overflow-hidden"\s*>/g;

content = content.replace(motionDivRegexLeft, '<div className="feature-card-gsap relative z-10 w-full max-w-[380px] rounded-3xl bg-white/45 backdrop-blur-xl border border-zinc-200/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden transition-transform duration-200 hover:-translate-y-2">');

const motionDivRegexRight = /<motion\.div\s*initial=\{\{\s*opacity:\s*0,\s*x:\s*30,\s*y:\s*15\s*\}\}\s*whileInView=\{\{\s*opacity:\s*1,\s*x:\s*0,\s*y:\s*0\s*\}\}\s*viewport=\{\{\s*once:\s*true,\s*margin:\s*"-100px"\s*\}\}\s*transition=\{\{\s*duration:\s*0\.8,\s*ease:\s*"easeOut"\s*\}\}\s*whileHover=\{\{\s*y:\s*-8,\s*transition:\s*\{\s*duration:\s*0\.2\s*\}\s*\}\}\s*className="relative z-10 w-full max-w-\[380px\] rounded-3xl bg-white\/45 backdrop-blur-xl border border-zinc-200\/60 p-8 shadow-\[0_20px_50px_rgba\(0,0,0,0\.03\),inset_0_1px_1px_rgba\(255,255,255,0\.7\)\] overflow-hidden"\s*>/g;

content = content.replace(motionDivRegexRight, '<div className="feature-card-gsap relative z-10 w-full max-w-[380px] rounded-3xl bg-white/45 backdrop-blur-xl border border-zinc-200/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden transition-transform duration-200 hover:-translate-y-2">');

// We also need to change the closing tags </motion.div> to </div>. But we must only do this for the cards.
// A simpler way: since we replaced the open tags, let's just find the closing tags in that section.
// Actually, in App.tsx there might be other motion.divs. Let's do a targeted replace for closing tags that come right after </div>\n            </div>
// Wait, the structure is:
// <div className="relative w-full max-w-[380px] group">
//   <div className="feature-card-gsap ...">
//      ...
//   </motion.div>
// </div>
//
// We can just regex replace `</motion.div>\n            </div>` with `</div>\n            </div>` if they are card closures, but they might be other closures.
// Let's write a script that processes the file line by line or use a more precise regex.

fs.writeFileSync('update_gsap_part2.js', `
const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Because we replaced the <motion.div> opening tags with <div className="feature-card-gsap...">, we have unbalanced </motion.div> tags.
// Let's replace </motion.div> with </div> anywhere between "LEFT SIDE: 4 CARDS" and "End of 8 cards"
const startIndex = content.indexOf('LEFT SIDE: 4 CARDS');
const endIndex = content.indexOf('Architecture visual lines mapping');

if (startIndex !== -1 && endIndex !== -1) {
  let section = content.substring(startIndex, endIndex);
  section = section.replace(/<\\/motion\\.div>/g, '</div>');
  content = content.substring(0, startIndex) + section + content.substring(endIndex);
}

fs.writeFileSync('src/App.tsx', content);
`);

fs.writeFileSync('src/App.tsx', content);
console.log("Part 1 done");
