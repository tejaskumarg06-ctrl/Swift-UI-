const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Root background
content = content.replace(
  '<div className="min-h-screen bg-[#0a0000] text-white relative overflow-hidden flex flex-col font-sans selection:bg-orange-500/15 selection:text-white">',
  '<div className="min-h-screen bg-white text-zinc-900 relative overflow-hidden flex flex-col font-sans selection:bg-orange-500/15 selection:text-orange-900">'
);

// 2. Glows
const targetGlowStart = content.indexOf('{/* Immersive radial glowing background elements for outstanding glass-morphism contrast */}');
const targetGlowEnd = content.indexOf('{/* --- HEADER / NAVBAR --- */}');

if (targetGlowStart !== -1 && targetGlowEnd !== -1) {
  const originalGlows = `{/* Immersive radial glowing background elements for outstanding glass-morphism contrast */}
      <div 
        id="bg-glow-orange"
        className="absolute top-[10%] left-[-15%] w-[700px] h-[700px] rounded-full bg-[#ff4e1a]/12 blur-[150px] pointer-events-none select-none" 
      />
      <div 
        id="bg-glow-right-top"
        className="absolute top-[-5%] right-[-10%] w-[650px] h-[650px] rounded-full bg-[#ff5321]/10 blur-[130px] pointer-events-none select-none" 
      />
      <div 
        id="bg-glow-right-bottom"
        className="absolute bottom-[10%] right-[-10%] w-[700px] h-[700px] rounded-full bg-[#ff4e1a]/10 blur-[150px] pointer-events-none select-none" 
      />

      `;
  content = content.slice(0, targetGlowStart) + originalGlows + content.slice(targetGlowEnd);
}

// 3. Nav hover text
content = content.replace(/text-white\/70 hover:text-white/g, 'text-zinc-500 hover:text-zinc-900');
content = content.replace(/text-white" : "text-white\/60/g, 'text-zinc-900" : "text-zinc-500');

// 4. Header BG
content = content.replace(/bg-black\/20 backdrop-blur-md border border-white\/10/g, 'bg-white/10 backdrop-blur-md border border-zinc-200/50');
// The chip in hero
content = content.replace(/bg-white\/10 backdrop-blur-md border border-white\/20 shadow-\[0_8px_30px_rgba\(0,0,0,0.04\)/g, 'bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.04)');
content = content.replace(/<span className="text-white\/90 text-xs md:text-sm font-semibold tracking-tight">/g, '<span className="text-zinc-800 text-xs md:text-sm font-semibold tracking-tight">');
content = content.replace(/<div className="h-6 w-px bg-white\/20 mx-1"><\/div>/g, '<div className="h-6 w-px bg-zinc-200 mx-1"></div>');
content = content.replace(/<span className="text-white\/60 font-sans text-sm font-medium">02:16 PM \(USA\)<\/span>/g, '<span className="text-zinc-500 font-sans text-sm font-medium">02:16 PM (USA)</span>');

// 5. Button Get Started
content = content.replace(/bg-white text-black border border-white\/20 font-sans font-medium px-5 py-2.5 rounded-full text-sm hover:bg-white\/90/g, 'bg-white text-zinc-900 border border-zinc-200 font-sans font-medium px-5 py-2.5 rounded-full text-sm hover:bg-zinc-50');

// 6. Headline text
content = content.replace(/tracking-tight text-white flex flex-col/g, 'tracking-tight text-zinc-900 flex flex-col');
content = content.replace(/text-white\/90 font-light relative z-10/g, 'text-zinc-900 font-light relative z-10');
content = content.replace(/text-white relative z-10/g, 'text-zinc-900 relative z-10');
content = content.replace(/text-white\/70 max-w-xl font-sans/g, 'text-zinc-600 max-w-xl font-sans');

// 7. Stats
content = content.replace(/<span className="text-white font-medium text-sm">900\+ Happy Clients<\/span>/g, '<span className="text-zinc-900 font-medium text-sm">900+ Happy Clients</span>');
content = content.replace(/<span className="text-white\/60 font-light text-xs">Over 5years<\/span>/g, '<span className="text-zinc-500 font-light text-xs">Over 5years</span>');

content = content.replace(/text-4xl font-light text-white tracking-tight/g, 'text-4xl font-light text-zinc-900 tracking-tight');
content = content.replace(/text-xs text-white\/70 font-semibold/g, 'text-xs text-zinc-600 font-semibold');
content = content.replace(/text-\[10px\] text-white\/50 font-mono/g, 'text-[10px] text-zinc-400 font-mono');

// 8. Verified Nodes
content = content.replace(/text-white\/70 font-sans text-\[11px\] uppercase/g, 'text-zinc-500 font-sans text-[11px] uppercase');
content = content.replace(/text-white\/90 font-semibold text-sm/g, 'text-zinc-700 font-semibold text-sm');
content = content.replace(/text-white\/90 font-bold text-sm/g, 'text-zinc-800 font-bold text-sm');
content = content.replace(/text-white\/90 font-medium text-sm/g, 'text-zinc-800 font-medium text-sm');
content = content.replace(/text-white\/90" \/><span className="text-zinc-800 font-bold text-sm">Wager/g, 'text-zinc-800" /><span className="text-zinc-800 font-bold text-sm">Wager');

content = content.replace(/<Layers className="w-4 h-4 text-white\/90"/g, '<Layers className="w-4 h-4 text-zinc-700"');
content = content.replace(/<Zap className="w-4 h-4 text-white\/90"/g, '<Zap className="w-4 h-4 text-zinc-800"');
content = content.replace(/<Globe className="w-4 h-4 text-white\/90"/g, '<Globe className="w-4 h-4 text-zinc-800"');
content = content.replace(/<Shield className="w-4 h-4 text-white\/90"/g, '<Shield className="w-4 h-4 text-zinc-800"');

// 9. Fix some background colors inside sections
content = content.replace(/bg-black\/20 border-white\/10 text-black hover:bg-white\/10/g, 'bg-zinc-50/50 border-zinc-100 text-zinc-600 hover:bg-zinc-50');
content = content.replace(/bg-white border-white\/20 text-black/g, 'bg-white border-zinc-200/50 text-zinc-900');
content = content.replace(/bg-white\/10 text-orange-600/g, 'bg-white/60 text-orange-600');
content = content.replace(/text-black border-white\/10 hover:bg-white\/10/g, 'text-zinc-600 border-zinc-200/60 hover:bg-zinc-50/50');
content = content.replace(/text-white\/60 hover:text-white\/80 hover:bg-zinc-200\/30/g, 'text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100/50');

// "SPACE Access" text
content = content.replace(/<h3 className="text-2xl font-bold text-white tracking-tight">SPACE Access<\/h3>/g, '<h3 className="text-2xl font-bold text-zinc-900 tracking-tight">SPACE Access</h3>');
content = content.replace(/<p className="text-white\/60 mt-1 max-w-xs">/g, '<p className="text-zinc-500 mt-1 max-w-xs">');

fs.writeFileSync('src/App.tsx', content);
console.log("Reverted basic theme changes to white.");
