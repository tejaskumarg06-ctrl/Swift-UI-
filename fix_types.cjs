const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/declare global \{\s*interface Window \{\s*gsap: any;\s*\}\s*\}/, '');

fs.writeFileSync('src/App.tsx', content);
console.log("Types fixed");
