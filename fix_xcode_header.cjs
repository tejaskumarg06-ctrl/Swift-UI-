const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const target = `{/* Section Header */}
        <div className="text-center max-w-3xl mb-16 relative z-10">
          <span className="font-mono text-[10px] text-blue-600 uppercase tracking-widest font-bold block mb-3">
            Development Tools
          </span>
          <h2 className="text-zinc-900 font-sans text-3xl sm:text-4xl md:text-[45px] font-light tracking-tight leading-tight">
            Xcode Developer
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-600 font-light leading-relaxed">`;

const replacement = `{/* Section Header */}
        <div className="text-center max-w-3xl mb-16 relative z-10">
          <span className="font-mono text-[10px] text-blue-600 uppercase tracking-widest font-bold block mb-3">
            Development Tools
          </span>
          <div className="flex items-center justify-center gap-3">
            <img 
              src="https://i.postimg.cc/44LdKL9m/Screenshot-2026-07-15-at-10-52-37-AM.png" 
              alt="Xcode" 
              className="w-10 h-10 object-contain" 
            />
            <h2 className="text-blue-600 font-sans text-3xl sm:text-4xl md:text-[45px] font-light tracking-tight leading-tight">
              Xcode Developer
            </h2>
          </div>
          <p className="mt-4 text-sm sm:text-base text-zinc-600 font-light leading-relaxed">`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Success");
} else {
  console.log("Target not found");
}
