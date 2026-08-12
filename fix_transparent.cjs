const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  /<span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba\(255,255,255,0.7\)'}}>Branding<\/span>/g,
  '<span className="text-white/50">Branding</span>'
);

fs.writeFileSync('src/App.tsx', content);
