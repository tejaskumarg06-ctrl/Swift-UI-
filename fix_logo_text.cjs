const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const target = `<div id="brand-logo-container" className="flex items-center group cursor-pointer">
          <div className="relative flex items-center justify-center">
            <img 
              src="https://i.postimg.cc/0NJTLmhk/Screenshot-2026-07-10-at-5-01-28-PM.png" 
              alt="Swift Logo" 
              className="h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-105" 
            />
          </div>
        </div>`;

const replacement = `<div id="brand-logo-container" className="flex items-center gap-2 group cursor-pointer">
          <div className="relative flex items-center justify-center">
            <img 
              src="https://i.postimg.cc/0NJTLmhk/Screenshot-2026-07-10-at-5-01-28-PM.png" 
              alt="Swift Logo" 
              className="h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-105" 
            />
          </div>
          <span className="text-orange-500 font-sans text-[26px] font-bold tracking-tight">
            Swift UI
          </span>
        </div>`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Success");
} else {
  console.log("Target not found");
}
