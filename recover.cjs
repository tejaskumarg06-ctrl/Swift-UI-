const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const lastIdx = content.lastIndexOf('import React, { useState');
console.log("Last index:", lastIdx);

const recovered = content.substring(lastIdx);
fs.writeFileSync('src/App.tsx', recovered);
console.log("Recovered file written.");
