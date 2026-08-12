const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const startIdx = content.indexOf('LEFT SIDE: 4 CARDS');
const endIdx = content.indexOf('Architecture visual lines mapping');

let section = content.substring(startIdx, endIdx);

section = section.replace(/<motion\.div[\s\S]*?className="relative z-10 w-full max-w-\[380px\] rounded-3xl bg-white\/45 backdrop-blur-xl border border-zinc-200\/60 p-8 shadow-\[0_20px_50px_rgba\(0,0,0,0\.03\),inset_0_1px_1px_rgba\(255,255,255,0\.7\)\] overflow-hidden"\s*>/g, 
'<div className="feature-card-gsap opacity-0 relative z-10 w-full max-w-[380px] rounded-3xl bg-white/45 backdrop-blur-xl border border-zinc-200/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden transition-transform duration-200 hover:-translate-y-2">');

content = content.substring(0, startIdx) + section + content.substring(endIdx);

fs.writeFileSync('src/App.tsx', content);
console.log("Fixed motion.div in App.tsx");
