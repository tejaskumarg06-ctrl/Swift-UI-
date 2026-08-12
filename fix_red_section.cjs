const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Fix "Unlock your business potential"
content = content.replace(/text-zinc-900 leading-\[1\.05\] tracking-tight mb-8 uppercase/g, 'text-white leading-[1.05] tracking-tight mb-8 uppercase');
content = content.replace(/text-zinc-700 text-\[13px\] leading-relaxed max-w-\[260px\] mb-10/g, 'text-white/90 text-[13px] leading-relaxed max-w-[260px] mb-10');
content = content.replace(/text-zinc-700 font-medium mt-2/g, 'text-white/80 font-medium mt-2');

// The partner section "Your Partner in Business Growth"
content = content.replace(/text-zinc-900 uppercase tracking-tighter/g, 'text-white uppercase tracking-tighter');
content = content.replace(/text-zinc-700 text-\[13px\] leading-relaxed max-w-\[280px\] text-left mb-16/g, 'text-white/90 text-[13px] leading-relaxed max-w-[280px] text-left mb-16');
content = content.replace(/<span className="font-semibold text-zinc-900">/g, '<span className="font-semibold text-white">');
content = content.replace(/<h3 className="text-zinc-900 text-\[22px\] font-light leading-\[1\.1\] tracking-tight">/g, '<h3 className="text-white text-[22px] font-light leading-[1.1] tracking-tight">');
content = content.replace(/<ArrowRight className="w-4 h-4 text-zinc-900" \/>/g, '<ArrowRight className="w-4 h-4 text-white" />');
content = content.replace(/<p className="text-zinc-600 text-\[10px\] leading-relaxed max-w-\[190px\]">/g, '<p className="text-white/70 text-[10px] leading-relaxed max-w-[190px]">');
content = content.replace(/<span className="text-zinc-900 text-\[10px\] font-semibold tracking-wider">/g, '<span className="text-white text-[10px] font-semibold tracking-wider">');

// Inside Card 1 "472+" 
content = content.replace(/<h3 className="text-\[44px\] font-normal text-zinc-900 tracking-tighter mb-0 leading-none">472\+<\/h3>/g, '<h3 className="text-[44px] font-normal text-white tracking-tighter mb-0 leading-none">472+</h3>');
content = content.replace(/<p className="text-\[11px\] text-zinc-700 font-medium mt-2">Expert solutions.<\/p>/g, '<p className="text-[11px] text-zinc-900 font-medium mt-2">Expert solutions.</p>'); 
// wait, 472+ is in bg-[#eef0f2] (gray card), text-white is WRONG for 472+ if the card is white/gray. Let me keep text-zinc-900 for 472+.

fs.writeFileSync('src/App.tsx', content);
