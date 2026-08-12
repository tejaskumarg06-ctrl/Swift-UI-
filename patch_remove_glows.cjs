const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Glows
const targetGlowStart = content.indexOf('{/* Immersive radial glowing background elements for outstanding glass-morphism contrast */}');
const targetGlowEnd = content.indexOf('{/* --- HEADER / NAVBAR --- */}');

if (targetGlowStart !== -1 && targetGlowEnd !== -1) {
  content = content.slice(0, targetGlowStart) + content.slice(targetGlowEnd);
}

fs.writeFileSync('src/App.tsx', content);
