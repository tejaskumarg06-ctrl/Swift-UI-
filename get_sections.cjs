const fs = require('fs');
const content = fs.readFileSync('src/App.tsx', 'utf8');
const roadmapStart = content.indexOf('{/* --- ROADMAP SECTION --- */}');
const meshStart = content.indexOf('{/* --- GLOBAL INFRASTRUCTURE MESH SECTION --- */}');
console.log("Roadmap start:", roadmapStart);
console.log("Mesh start:", meshStart);
