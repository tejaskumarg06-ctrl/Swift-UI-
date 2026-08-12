const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Fix closing tag
content = content.replace(/<\/motion\.button>\n\n                    <div className="font-mono text-\[10px\] text-zinc-500 uppercase flex items-center gap-2 relative">/g, 
'</button>\n\n                    <div className="font-mono text-[10px] text-zinc-500 uppercase flex items-center gap-2 relative">');

// Re-apply motion.button correctly
const buttonRegex = /<button([\s\S]*?)hover:bg-blue-700"\s*>([\s\S]*?)<\/button>/g;
content = content.replace(buttonRegex, (match, p1, p2) => {
  return `<motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} className="relative overflow-hidden" ${p1}hover:bg-blue-700">\n                      <Ripple color="rgba(255, 255, 255, 0.3)" />${p2}</motion.button>`;
});

fs.writeFileSync('src/App.tsx', content);
