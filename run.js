const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');
console.log(content.split('--- HERO CONTENT FLOW ---')[1].substring(0, 1500));
