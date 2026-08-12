const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetRightColStart = content.indexOf('<div className="flex-1 w-full flex flex-col justify-center items-end');
const targetMainEnd = content.indexOf('</main>');

if (targetRightColStart !== -1 && targetMainEnd !== -1) {
    const rightColContent = content.substring(targetRightColStart, targetMainEnd);
    console.log("Found boundaries. Right col length:", rightColContent.length);
} else {
    console.log("Not found boundaries");
}
