const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const startIndex = content.indexOf('LEFT SIDE: 4 CARDS');
const endIndex = content.indexOf('Architecture visual lines mapping');

if (startIndex !== -1 && endIndex !== -1) {
  let section = content.substring(startIndex, endIndex);
  section = section.replace(/<\/?motion\.div[^>]*>/g, function(match) {
    if (match.startsWith('</')) return '</div>';
    // If it's an opening tag, we already replaced the ones we wanted, but if we missed some, this could be bad.
    // Let's only replace closing tags here.
    return match;
  });
  content = content.substring(0, startIndex) + section + content.substring(endIndex);
}

fs.writeFileSync('src/App.tsx', content);
