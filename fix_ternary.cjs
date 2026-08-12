const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/selectedCommand === "SYNC_LEDGER"[\s\S]*?\: xcodeCommands\[selectedCommand\]\.requestBody\(density\),/, 'xcodeCommands[selectedCommand].requestBody(density, syncEnabled),');

fs.writeFileSync('src/App.tsx', content);
