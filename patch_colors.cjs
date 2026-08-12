const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Root background
content = content.replace(
  '<div className="min-h-screen bg-white text-zinc-900 relative overflow-hidden flex flex-col font-sans selection:bg-orange-500/15 selection:text-orange-900">',
  '<div className="min-h-screen bg-[#0a0000] text-white relative overflow-hidden flex flex-col font-sans selection:bg-orange-500/15 selection:text-white">'
);

// 2. Immersive radial glowing background elements
const targetGlowStart = content.indexOf('{/* Immersive radial glowing background elements for outstanding glass-morphism contrast */}');
const targetGlowEnd = content.indexOf('{/* --- HEADER / NAVBAR --- */}');

if (targetGlowStart !== -1 && targetGlowEnd !== -1) {
  const newGlows = `{/* Immersive radial glowing background elements for outstanding glass-morphism contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0000] via-[#4d0000] to-[#b31b00] pointer-events-none select-none z-0" />
      <div className="absolute top-[20%] left-[-10%] w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#ff2a00]/40 via-transparent to-transparent blur-[120px] pointer-events-none select-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[1200px] h-[1000px] rounded-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#ff4d00]/70 via-[#ff1a00]/30 to-transparent blur-[120px] pointer-events-none select-none z-0" />
      
      `;
  content = content.slice(0, targetGlowStart) + newGlows + content.slice(targetGlowEnd);
}

fs.writeFileSync('src/App.tsx', content);
console.log("Success phase 1");
