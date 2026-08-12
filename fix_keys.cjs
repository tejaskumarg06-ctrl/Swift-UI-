const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/id:\s*logCounter[^+,\n]*(?:\+\s*\d+)?,/g, 'id: Date.now() + Math.random(),');

fs.writeFileSync('src/App.tsx', content);
console.log("Keys fixed");
