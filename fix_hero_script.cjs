const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const heroFlowStart = '      {/* --- HERO CONTENT FLOW --- */}';
const mainStartIndex = content.indexOf(heroFlowStart);
if (mainStartIndex === -1) {
  console.log("Could not find hero flow start");
} else {
  const xcodeSectionStart = '      {/* --- XCODE DEVELOPER SECTION --- */}';
  const xcodeStartIndex = content.indexOf(xcodeSectionStart);
  
  if (xcodeStartIndex === -1) {
    console.log("Could not find xcode section");
  } else {
    const originalHero = content.substring(mainStartIndex, xcodeStartIndex);
    console.log("Hero section length: " + originalHero.length);
  }
}
