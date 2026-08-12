const fs = require('fs');

const patchContent = fs.readFileSync('patch_section.cjs', 'utf8');

// Extract the newSection string from patch_section.cjs
const startTick = patchContent.indexOf('`');
const endTick = patchContent.lastIndexOf('`');
const originalOrangeSection = patchContent.slice(startTick + 1, endTick);

let appContent = fs.readFileSync('src/App.tsx', 'utf8');

const startStr = '{/* --- CREATIVE BRANDING STUDIO SECTION --- */}';
const endStr = '{/* --- GLOBAL INFRASTRUCTURE MESH SECTION --- */}';

const startIndex = appContent.indexOf(startStr);
const endIndex = appContent.indexOf(endStr);

if (startIndex !== -1 && endIndex !== -1) {
  appContent = appContent.slice(0, startIndex) + originalOrangeSection + '\n      ' + appContent.slice(endIndex);
  fs.writeFileSync('src/App.tsx', appContent);
  console.log("Reverted to original orange UI");
} else {
  console.log("Could not find boundaries in App.tsx");
}
