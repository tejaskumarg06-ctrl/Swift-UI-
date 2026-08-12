const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace('<motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}', '<button');
content = content.replace('</motion.button>', '</button>');

fs.writeFileSync('src/App.tsx', content);
