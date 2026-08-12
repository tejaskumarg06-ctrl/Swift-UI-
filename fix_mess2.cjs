const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// I want to change the motion.button at line 1802 back to closing motion.button at 1825
content = content.replace(/<\/button>\s*<\/div>\s*\);\s*\}\)\}/g, '</motion.button>\n                  </div>\n                );\n            })}');

// And the one at line 1944: replace </motion.button> with </button> since I replaced its opening tag back to <button
content = content.replace(/<\/motion\.button>/g, '</button>');

fs.writeFileSync('src/App.tsx', content);
