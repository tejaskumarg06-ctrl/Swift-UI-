const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  /<span className="text-sm font-medium text-white\/90 group-hover\/item:text-orange-500 transition-colors flex items-center justify-between">/g,
  '<span className="text-sm font-medium text-zinc-900 group-hover/item:text-orange-500 transition-colors flex items-center justify-between">'
);
content = content.replace(
  /bg-white\/10 border border-white\/10 rounded-2xl p-4 shadow-2xl backdrop-blur-xl/g,
  'bg-white/40 border border-white/60 rounded-2xl p-4 shadow-2xl backdrop-blur-xl'
);
content = content.replace(
  /<span className="text-xs text-white\/50 mt-0\.5">{feat.desc}<\/span>/g,
  '<span className="text-xs text-zinc-500 mt-0.5">{feat.desc}</span>'
);

fs.writeFileSync('src/App.tsx', content);
