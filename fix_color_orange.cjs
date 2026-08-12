const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Replace blue with orange for the card icons
content = content.replace(/text-blue-100\/80/g, 'text-orange-100/80');
content = content.replace(/text-blue-200\/60/g, 'text-orange-200/60');
content = content.replace(/group-hover:text-blue-600/g, 'group-hover:text-orange-600');

fs.writeFileSync('src/App.tsx', content);
