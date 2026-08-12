const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = '<div className="min-h-screen bg-white text-zinc-900 relative overflow-hidden flex flex-col font-sans selection:bg-orange-500/15 selection:text-orange-900">';
const replacement = '<div className="min-h-screen bg-[#0a0000] text-white relative overflow-hidden flex flex-col font-sans selection:bg-orange-500/15 selection:text-white">';

content = content.replace(targetStr, replacement);

const targetGlowStart = content.indexOf('{/* Immersive radial glowing background elements for outstanding glass-morphism contrast */}');
const targetGlowEnd = content.indexOf('{/* --- HEADER / NAVBAR --- */}');

if (targetGlowStart !== -1 && targetGlowEnd !== -1) {
  const newGlows = `{/* Immersive radial glowing background elements for outstanding glass-morphism contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-[#380100] via-[#1a0000] to-[#0a0000] pointer-events-none select-none z-0" />
      
      <div 
        id="bg-glow-main"
        className="absolute bottom-[-10%] right-[-10%] w-[1200px] h-[1000px] rounded-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#ff3300]/80 via-[#ff1a00]/40 to-transparent blur-[120px] pointer-events-none select-none z-0" 
      />
      <div 
        id="bg-glow-right-top"
        className="absolute top-[10%] right-[10%] w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#ff4e1a]/60 via-[#ff2200]/20 to-transparent blur-[130px] pointer-events-none select-none z-0" 
      />

      `;
  content = content.slice(0, targetGlowStart) + newGlows + content.slice(targetGlowEnd);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Success");
} else {
  console.log("Not found");
}
