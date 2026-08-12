const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const target = `<div id="brand-logo-container" className="flex items-center gap-2 group cursor-pointer">
          <div className="relative flex items-center justify-center">
            {/* Apple Swift Logo SVG */}
            <svg className="w-10 h-10 transition-transform duration-500 group-hover:scale-105" viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="swift-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ff8a00" />
                  <stop offset="50%" stopColor="#ff4e1a" />
                  <stop offset="100%" stopColor="#e52e11" />
                </linearGradient>
              </defs>
              <path d="M152.4 10.3c-23.7 18.8-49.8 45.4-63.5 74-2.8 6-5 12-6.7 18.3 0 0-11-17.4-34.9-28.7 0 0 13.8 20.4 17.5 41.5 0 0-21.4-13.3-46.7-16 0 0 20.4 22 36.3 32.8-22 1.3-49-14-49-14 26 31 66.8 34.6 102.3 14 16.4-9.6 30-22.5 40-38 9.6-14.8 15.2-32.3 15.2-51 0-8.8-1.7-17-4.8-25-10.4 20-25 31.8-41.7 39 0 0 8.2-19.4 5-36.8-6.6-3.8-18-9.4-38.3-11.8z" fill="url(#swift-grad)"/>
            </svg>
          </div>
          <span className="text-orange-500 font-sans text-[26px] font-bold tracking-tight -ml-1">
            Swift
          </span>
        </div>`;

const replacement = `<div id="brand-logo-container" className="flex items-center group cursor-pointer">
          <div className="relative flex items-center justify-center">
            <img 
              src="https://i.postimg.cc/0NJTLmhk/Screenshot-2026-07-10-at-5-01-28-PM.png" 
              alt="Swift Logo" 
              className="h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-105" 
            />
          </div>
        </div>`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Success");
} else {
  console.log("Target not found");
}
