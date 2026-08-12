const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  '<motion.span variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="bg-gradient-to-r from-[#e62e05] to-[#ff6622] bg-clip-text text-transparent font-light inline-block">\n                  All\n                </motion.span>',
  '<motion.span variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="inline-block">\n                  All\n                </motion.span>'
);

fs.writeFileSync('src/App.tsx', content);
console.log("Success");
