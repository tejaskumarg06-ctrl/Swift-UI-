const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/hover:bg-white hover:text-white/g, 'hover:bg-white hover:text-black');
content = content.replace(/bg-white border border-white\/20 text-white\/90/g, 'bg-white border border-white/20 text-black');
content = content.replace(/bg-white border-white\/20 text-white\/70/g, 'bg-white border-white/20 text-black');

fs.writeFileSync('src/App.tsx', content);
