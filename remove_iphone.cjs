const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const startStr = '{/* 3D CSS iPhone */}';
const endStr = '{/* Main Content */}';

const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);

if (startIndex !== -1 && endIndex !== -1) {
  content = content.slice(0, startIndex) + content.slice(endIndex);
  fs.writeFileSync('src/App.tsx', content);
  console.log("iPhone removed");
} else {
  console.log("Could not find boundaries");
}
