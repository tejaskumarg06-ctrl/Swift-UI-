const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Remove import
content = content.replace('import { SwipeReveal } from "./components/SwipeReveal";\n', '');
content = content.replace('import { SwipeReveal } from "./components/SwipeReveal";', '');

// Remove component
content = content.replace('<SwipeReveal />\n\n      ', '');
content = content.replace('<SwipeReveal />\n', '');
content = content.replace('<SwipeReveal />', '');

fs.writeFileSync('src/App.tsx', content);
console.log("Removed SwipeReveal");
