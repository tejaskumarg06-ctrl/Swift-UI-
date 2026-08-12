const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/<\/p>\s*<\/button>\s*<\/div>\s*\);\s*\}\)\}/g, '</p>\n                  </motion.button>\n                  </div>\n                );\n            })}');

fs.writeFileSync('src/App.tsx', content);
