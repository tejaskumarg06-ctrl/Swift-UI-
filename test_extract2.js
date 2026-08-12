const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStart = content.indexOf('{/* --- GLOBAL INFRASTRUCTURE MESH SECTION --- */}');
const targetEnd = content.indexOf('{/* --- ROADMAP SECTION --- */}');

if (targetStart !== -1 && targetEnd !== -1) {
    console.log("Found boundaries");
} else {
    console.log("Not found boundaries");
}
