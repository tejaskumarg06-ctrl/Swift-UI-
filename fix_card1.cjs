const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Inside Card 1 "472+" 
content = content.replace(/<h3 className="text-\[44px\] font-normal text-white tracking-tighter mb-0 leading-none">472\+<\/h3>/g, '<h3 className="text-[44px] font-normal text-zinc-900 tracking-tighter mb-0 leading-none">472+</h3>');
content = content.replace(/<p className="text-\[11px\] text-white\/80 font-medium mt-2">Expert solutions.<\/p>/g, '<p className="text-[11px] text-zinc-700 font-medium mt-2">Expert solutions.</p>');

fs.writeFileSync('src/App.tsx', content);
