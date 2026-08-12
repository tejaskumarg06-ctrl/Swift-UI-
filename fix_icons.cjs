const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// The regex needs to find the icon container for each card under "LEFT SIDE: 4 CARDS" and "RIGHT SIDE: 4 CARDS"
// The structure is:
// <div className="relative w-12 h-12 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center mb-6 shadow-sm group/icon">
//   <IconName className="relative z-10 w-5.5 h-5.5 text-zinc-700 transition-colors duration-500 group-hover:text-orange-600" strokeWidth={1.8} />
// </div>

const iconRegex = /<div className="relative w-12 h-12 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center mb-6 shadow-sm group\/icon">\s*<([A-Za-z]+) className="relative z-10 w-5\.5 h-5\.5 text-zinc-700 transition-colors duration-500 group-hover:text-[A-Za-z\-0-9]+" strokeWidth=\{1\.8\} \/>\s*<\/div>/g;

content = content.replace(iconRegex, (match, iconName) => {
  return `<div className="relative w-12 h-12 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center mb-6 shadow-sm overflow-hidden group/icon">
                    {/* SVG Vector Wave Fill inside the sign/icon */}
                    <div className="absolute inset-0 z-0 bg-blue-50/80 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                      <svg className="absolute bottom-0 w-[200%] h-full text-blue-200 animate-[spin_4s_linear_infinite]" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ transformOrigin: 'center bottom' }}>
                        <path d="M0,50 Q25,20 50,50 T100,50 L100,100 L0,100 Z" fill="currentColor" opacity="0.5" />
                        <path d="M0,60 Q25,40 50,60 T100,60 L100,100 L0,100 Z" fill="currentColor" opacity="0.3" />
                      </svg>
                    </div>
                    <${iconName} className="relative z-10 w-5 h-5 text-zinc-700 transition-colors duration-500 group-hover:text-blue-600" strokeWidth={1.8} />
                  </div>`;
});

fs.writeFileSync('src/App.tsx', content);
console.log("Icons updated with fill animation.");
