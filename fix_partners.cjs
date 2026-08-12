const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const target = `<div className="flex-1 w-full hidden lg:flex items-center justify-center relative min-h-[400px]">
            {/* Kept empty as per request to not add extra background components.
                The SVG Background vector animation is preserved inside the headline relative container. */}
          </div>`;

const replacement = `<div className="flex-1 w-full hidden lg:flex flex-col justify-end items-end relative min-h-[400px]">
            {/* Our Partners */}
            <div className="absolute bottom-0 right-0 flex flex-col items-end">
              <span className="text-zinc-600 font-sans text-xs mb-3 font-medium">Our Partners</span>
              <div className="flex items-center gap-6 opacity-60">
                <div className="flex items-center gap-1.5"><Layers className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-semibold text-sm">BookStore</span></div>
                <div className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-bold text-sm">zantic</span></div>
                <div className="flex items-center gap-1.5"><Globe className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-medium text-sm">Crona</span></div>
                <div className="flex items-center gap-1.5"><Activity className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-medium text-sm">Mercury</span></div>
                <div className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-bold text-sm">Wager</span></div>
              </div>
            </div>
          </div>`;

if(content.includes(target)) {
    content = content.replace(target, replacement);
    fs.writeFileSync('src/App.tsx', content);
    console.log("Success");
} else {
    console.log("Target not found");
}
