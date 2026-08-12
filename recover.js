const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// The string to find is 'import React, { useState } from "react";'
// Let's find the last occurrence of it.
const lastIdx = content.lastIndexOf('import React, { useState } from "react";');
console.log("Last index:", lastIdx);

// The recovered file is everything from lastIdx to the end.
const recovered = content.substring(lastIdx);
fs.writeFileSync('src/App.tsx.recovered', recovered);
console.log("Recovered file written.");
