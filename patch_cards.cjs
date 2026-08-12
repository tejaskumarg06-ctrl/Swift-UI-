const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Restore Expanded Card background
content = content.replace(
  /w-full max-w-4xl rounded-\[2\.5rem\] bg-white\/20 backdrop-blur-2xl border border-white\/20 p-8 md:p-12/g,
  'w-full max-w-4xl rounded-[2.5rem] bg-white/20 backdrop-blur-2xl border border-white/60 p-8 md:p-12'
);

// 2. Restore Small Cards background
content = content.replace(
  /w-48 h-32 rounded-3xl bg-white\/20 backdrop-blur-2xl border border-white\/20 p-5/g,
  'w-48 h-32 rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/60 p-5'
);

// 3. Restore Hero Chip background
content = content.replace(
  /bg-white\/10 backdrop-blur-md border border-white\/20 shadow-\[0_8px_30px_rgba\(0,0,0,0\.04\),inset_0_1px_1px_rgba\(255,255,255,1\)\]/g,
  'bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,1)]'
);

// 4. Fix specific text colors in Neural Fusion Core
content = content.replace(/<span className="font-mono text-sm uppercase tracking-widest text-white\/60">Neural Fusion Core v4\.8<\/span>/g, '<span className="font-mono text-sm uppercase tracking-widest text-zinc-600">Neural Fusion Core v4.8</span>');
content = content.replace(/<h3 className="text-2xl sm:text-3xl font-bold text-white\/90 tracking-tight">/g, '<h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">');
content = content.replace(/<p className="text-base text-white\/60 leading-relaxed max-w-lg">/g, '<p className="text-base text-zinc-600 leading-relaxed max-w-lg">');
content = content.replace(/<span className="text-xs font-mono uppercase tracking-wider text-white\/60">{tabContent\[activeTab\]\.metricName}<\/span>/g, '<span className="text-xs font-mono uppercase tracking-wider text-zinc-500">{tabContent[activeTab].metricName}</span>');
content = content.replace(/<span className="text-3xl font-bold font-mono tracking-tight text-white\/90">{tabContent\[activeTab\]\.metricValue}<\/span>/g, '<span className="text-3xl font-bold font-mono tracking-tight text-zinc-800">{tabContent[activeTab].metricValue}</span>');
content = content.replace(/<p className="text-sm text-white\/60 font-medium mt-1">Secure authentication layer via neural network<\/p>/g, '<p className="text-sm text-zinc-600 font-medium mt-1">Secure authentication layer via neural network</p>');

// The text inside the forms
content = content.replace(/<label className="text-xs font-semibold text-white\/70 uppercase tracking-wider pl-1">/g, '<label className="text-xs font-semibold text-zinc-700 uppercase tracking-wider pl-1">');
content = content.replace(/<button type="button" onClick={handleForgetPassword} className="text-xs font-medium text-white\/60 hover:text-white\/90 transition-colors">/g, '<button type="button" onClick={handleForgetPassword} className="text-xs font-medium text-zinc-500 hover:text-zinc-800 transition-colors">');
content = content.replace(/<h2 className="text-\[32px\] md:text-\[40px\] font-normal text-white leading-\[1\.05\] tracking-tight mb-8 uppercase">/g, '<h2 className="text-[32px] md:text-[40px] font-normal text-zinc-900 leading-[1.05] tracking-tight mb-8 uppercase">');
content = content.replace(/<p className="text-white\/90 text-\[13px\] leading-relaxed max-w-\[260px\] mb-10">/g, '<p className="text-zinc-700 text-[13px] leading-relaxed max-w-[260px] mb-10">');
content = content.replace(/<p className="text-white\/70 leading-relaxed text-sm max-w-md hidden md:block">/g, '<p className="text-zinc-600 leading-relaxed text-sm max-w-md hidden md:block">');

// Pricing cards
content = content.replace(/text-white font-sans text-3xl sm:text-4xl md:text-\[45px\] font-light tracking-tight leading-tight/g, 'text-zinc-900 font-sans text-3xl sm:text-4xl md:text-[45px] font-light tracking-tight leading-tight');
content = content.replace(/mt-4 text-sm sm:text-base text-white\/70 font-light leading-relaxed/g, 'mt-4 text-sm sm:text-base text-zinc-600 font-light leading-relaxed');

// Toggles below pricing
content = content.replace(/font-sans text-xs uppercase tracking-widest text-white\/60 mb-8 font-semibold block text-center/g, 'font-sans text-xs uppercase tracking-widest text-zinc-500 mb-8 font-semibold block text-center');

// Global changes for any missed generic cards:
// For the 6 bento box cards, they have things like <h3 className="font-sans text-[22px] font-normal text-white leading-snug tracking-tight">
content = content.replace(/font-sans text-\[22px\] font-normal text-white leading-snug tracking-tight/g, 'font-sans text-[22px] font-normal text-zinc-900 leading-snug tracking-tight');
content = content.replace(/text-white\/70 text-xs sm:text-\[13px\] font-light leading-relaxed mt-3 max-w-\[290px\] transition-colors duration-500 group-hover:text-white\/80/g, 'text-zinc-600 text-xs sm:text-[13px] font-light leading-relaxed mt-3 max-w-[290px] transition-colors duration-500 group-hover:text-zinc-800');

// Features bento box backgrounds:
// bg-white/10 backdrop-blur-xl border border-white/10
content = content.replace(/bg-white\/10 backdrop-blur-xl border border-white\/10 p-8 shadow-\[0_20px_50px_rgba\(0,0,0,0\.03\),inset_0_1px_1px_rgba\(255,255,255,0\.7\)\]/g, 'bg-white/40 backdrop-blur-xl border border-white/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)]');

fs.writeFileSync('src/App.tsx', content);
