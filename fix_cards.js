const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Pattern for the old card structure
const regex = /\{\/\* Elegant orange colour filling animation inside on hover \*\/\}\n\s*<div className="absolute inset-0 bg-gradient-to-tr from-orange-500\/10 to-amber-500\/10 opacity-0 group-hover:opacity-100 scale-y-0 group-hover:scale-y-100 origin-bottom transition-all duration-500 ease-out z-0 pointer-events-none" \/>\n\n\s*<div className="relative z-10">\n\s*<div className="w-12 h-12 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center mb-6 shadow-sm transition-all duration-500 group-hover:border-orange-200 group-hover:bg-orange-50\/50">\n\s*<([a-zA-Z]+) className="w-5.5 h-5.5 text-zinc-700 transition-colors duration-500 group-hover:text-orange-600" strokeWidth=\{1.8\} \/>\n\s*<\/div>\n\s*<h3 className="font-sans text-\[22px\] font-normal text-zinc-900 leading-snug tracking-tight transition-colors duration-500 group-hover:text-orange-950">/g;

content = content.replace(regex, (match, iconName) => {
  return `<div className="relative z-10">
                  <div className="relative w-12 h-12 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center mb-6 shadow-sm overflow-hidden group/icon">
                    <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-orange-600 scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500 ease-out z-0 pointer-events-none" />
                    <${iconName} className="relative z-10 w-5.5 h-5.5 text-zinc-700 transition-colors duration-500 group-hover:text-white" strokeWidth={1.8} />
                  </div>
                  <h3 className="font-sans text-[22px] font-normal text-zinc-900 leading-snug tracking-tight">`;
});

fs.writeFileSync('src/App.tsx', content);
console.log("Done");
