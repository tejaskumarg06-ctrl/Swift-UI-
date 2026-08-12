const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Add import
content = content.replace(
  'import { ImageFanOut } from "./components/ImageFanOut";',
  'import { ImageFanOut } from "./components/ImageFanOut";\nimport { SwipeReveal } from "./components/SwipeReveal";'
);

// Add component before Xcode Developer section
const target = '{/* --- XCODE DEVELOPER SECTION --- */}';
const replacement = '<SwipeReveal />\n\n      ' + target;

content = content.replace(target, replacement);

fs.writeFileSync('src/App.tsx', content);
console.log("Injected SwipeReveal");
