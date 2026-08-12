const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetMainStart = content.indexOf('<div className="flex-1 w-full flex flex-col justify-center items-end');
const targetMainEnd = content.indexOf('</main>');

if (targetMainStart !== -1 && targetMainEnd !== -1) {
    console.log("Found boundaries");
} else {
    console.log("Not found boundaries");
}
