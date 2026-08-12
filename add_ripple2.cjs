const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Replace the execute button manually
const execOpen = content.indexOf('<button');
// wait, just find the exact execute button
const buttonIndex = content.lastIndexOf('<button', content.indexOf('disabled={isConsoleExecuting}'));
if (buttonIndex !== -1) {
  let section = content.substring(buttonIndex, content.indexOf('</button>', buttonIndex) + 9);
  if (section.includes('disabled={isConsoleExecuting}')) {
    let newSection = section.replace('<button', '<motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }} relative overflow-hidden ');
    newSection = newSection.replace('</button>', '</motion.button>');
    newSection = newSection.replace(/>/, '>\n                      <Ripple color="rgba(255, 255, 255, 0.3)" />');
    content = content.replace(section, newSection);
  }
}

fs.writeFileSync('src/App.tsx', content);
