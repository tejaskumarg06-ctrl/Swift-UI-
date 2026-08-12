const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/<motion\.button whileHover=\{\{ scale: 1\.02 \}\} whileTap=\{\{ scale: 0\.95 \}\} relative overflow-hidden \s*onClick=\{\(\) =>\s*<Ripple color="rgba\(255, 255, 255, 0\.3\)" \/> \{/g, '<button \n                      onClick={() => {');

fs.writeFileSync('src/App.tsx', content);
