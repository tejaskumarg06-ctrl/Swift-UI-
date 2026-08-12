const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Header nav links and specific texts
content = content.replace(/text-zinc-500 hover:text-zinc-900/g, 'text-white/70 hover:text-white');
content = content.replace(/text-zinc-900/g, 'text-white');
content = content.replace(/text-zinc-800/g, 'text-white/90');
content = content.replace(/text-zinc-700/g, 'text-white/80');
content = content.replace(/text-zinc-600/g, 'text-white/70');
content = content.replace(/text-zinc-500/g, 'text-white/60');
content = content.replace(/text-zinc-400/g, 'text-white/50');

// Header background
content = content.replace(/bg-white\/10 backdrop-blur-md border border-zinc-200\/50/g, 'bg-black/20 backdrop-blur-md border border-white/10');
content = content.replace(/border-zinc-200\/50/g, 'border-white/10');
content = content.replace(/border-zinc-200\/60/g, 'border-white/10');
content = content.replace(/border-zinc-200/g, 'border-white/20');
content = content.replace(/border-zinc-100/g, 'border-white/10');

// Button backgrounds
content = content.replace(/bg-white text-zinc-900 border border-zinc-200/g, 'bg-white text-black border border-white/20');
content = content.replace(/hover:bg-zinc-50/g, 'hover:bg-white/90');

// Global backgrounds that were white or zinc-50
content = content.replace(/bg-zinc-50\/50/g, 'bg-black/20');
content = content.replace(/bg-zinc-50/g, 'bg-black/20');
content = content.replace(/bg-white\/40/g, 'bg-white/10');
content = content.replace(/bg-white\/60/g, 'bg-white/10');
content = content.replace(/bg-white\/80/g, 'bg-white/10');

fs.writeFileSync('src/App.tsx', content);
console.log("Success phase 2");
