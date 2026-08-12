const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// The partner section "Your Partner in Business Growth"
content = content.replace(/text-white uppercase tracking-tighter/g, 'text-zinc-900 uppercase tracking-tighter');
content = content.replace(/text-white\/90 text-\[13px\] leading-relaxed max-w-\[280px\] text-left mb-16/g, 'text-zinc-700 text-[13px] leading-relaxed max-w-[280px] text-left mb-16');
content = content.replace(/<span className="font-semibold text-white">/g, '<span className="font-semibold text-zinc-900">');
content = content.replace(/<h3 className="text-white text-\[22px\] font-light leading-\[1\.1\] tracking-tight">/g, '<h3 className="text-zinc-900 text-[22px] font-light leading-[1.1] tracking-tight">');
content = content.replace(/<ArrowRight className="w-4 h-4 text-white" \/>/g, '<ArrowRight className="w-4 h-4 text-zinc-900" />');
content = content.replace(/<p className="text-white\/70 text-\[10px\] leading-relaxed max-w-\[190px\]">/g, '<p className="text-zinc-600 text-[10px] leading-relaxed max-w-[190px]">');
content = content.replace(/<span className="text-white text-\[10px\] font-semibold tracking-wider">/g, '<span className="text-zinc-900 text-[10px] font-semibold tracking-wider">');

// The big SWIFT text
content = content.replace(/<h1 className="text-\[180px\].*?text-white\/90/g, '<h1 className="text-[180px] sm:text-[250px] md:text-[320px] lg:text-[400px] font-bold text-zinc-900/10');

// Node list
content = content.replace(/<p className="font-semibold text-white mb-1">/g, '<p className="font-semibold text-zinc-900 mb-1">');
content = content.replace(/<p className="text-xs text-white\/70 mb-2">/g, '<p className="text-xs text-zinc-500 mb-2">');
content = content.replace(/<span className="text-white\/60">Capacity<\/span>/g, '<span className="text-zinc-500">Capacity</span>');
content = content.replace(/text-white' : 'text-orange-600/g, 'text-zinc-900\' : \'text-orange-600');

// Map container text
content = content.replace(/<p className="mt-4 text-sm sm:text-base text-white\/80 font-medium leading-relaxed max-w-xl mx-auto">/g, '<p className="mt-4 text-sm sm:text-base text-zinc-600 font-medium leading-relaxed max-w-xl mx-auto">');
content = content.replace(/text-white\/90 uppercase tracking-wider flex items-center gap-2/g, 'text-zinc-800 uppercase tracking-wider flex items-center gap-2');
content = content.replace(/text-white\/70 uppercase font-semibold/g, 'text-zinc-600 uppercase font-semibold');
content = content.replace(/text-white\/60 uppercase block mb-4 px-2/g, 'text-zinc-500 uppercase block mb-4 px-2');

// Tab in global nodes
content = content.replace(/bg-zinc-900 border-orange-500\/50 text-white/g, 'bg-zinc-900 border-orange-500/50 text-white');
content = content.replace(/bg-white\/10 border-white\/10 text-white\/70 hover:bg-white/g, 'bg-white/10 border-white/10 text-zinc-500 hover:bg-white');

// Global node details
content = content.replace(/text-white\/60 uppercase tracking-widest block font-bold/g, 'text-zinc-500 uppercase tracking-widest block font-bold');
content = content.replace(/text-white mt-1 tracking-tight/g, 'text-zinc-900 mt-1 tracking-tight');
content = content.replace(/text-white\/80 font-semibold/g, 'text-zinc-600 font-semibold');
content = content.replace(/text-white\/60/g, 'text-zinc-500');
content = content.replace(/text-white font-semibold/g, 'text-zinc-900 font-semibold');
content = content.replace(/text-white font-mono font-bold/g, 'text-zinc-900 font-mono font-bold');
content = content.replace(/text-white\/70 font-mono break-all/g, 'text-zinc-600 font-mono break-all');

// Feature icons
content = content.replace(/text-white\/80 transition-colors duration-500/g, 'text-zinc-600 transition-colors duration-500');

// Terminal Section
content = content.replace(/text-white\/70 group-hover\/btn:text-blue-700/g, 'text-zinc-600 group-hover/btn:text-blue-700');
content = content.replace(/text-white\/70 font-sans/g, 'text-zinc-600 font-sans');
content = content.replace(/text-white\/90 max-h-\[480px\]/g, 'text-zinc-800 max-h-[480px]');
content = content.replace(/text-white\/80 bg-black\/20 px-2 py-0\.5/g, 'text-zinc-700 bg-black/5 px-2 py-0.5');
content = content.replace(/text-white\/80/g, 'text-zinc-700');

// Footer
content = content.replace(/text-white\/60 text-\[11px\] font-medium/g, 'text-zinc-500 text-[11px] font-medium');
content = content.replace(/border-white\/20 text-white\/60/g, 'border-zinc-200 text-zinc-500');

fs.writeFileSync('src/App.tsx', content);
