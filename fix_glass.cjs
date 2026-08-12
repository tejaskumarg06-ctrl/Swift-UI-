const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// replace bg-white/45 with bg-white/10
content = content.replace(/bg-white\/45/g, 'bg-white/10');
// replace bg-white/50 with bg-white/10 for chips and other elements
content = content.replace(/bg-white\/50/g, 'bg-white/10');
// replace bg-white/60 with bg-white/10
content = content.replace(/bg-white\/60/g, 'bg-white/10');
// replace bg-white/40 with bg-white/10
content = content.replace(/bg-white\/40/g, 'bg-white/10');

fs.writeFileSync('src/App.tsx', content);
