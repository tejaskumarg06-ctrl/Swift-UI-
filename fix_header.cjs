const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const target = `<div className="hidden md:flex items-center">
          <button 
            id="btn-nav-get-started"
            onClick={handleGetStartedClick}
            className="bg-zinc-900 text-white font-sans font-medium px-5 py-2.5 rounded-full text-sm hover:bg-zinc-800 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-md shadow-zinc-900/10 cursor-pointer"
          >
            Get Started
          </button>
        </div>`;

const replacement = `<div className="hidden md:flex items-center gap-6">
          <span className="text-zinc-500 font-sans text-sm font-medium">02:16 PM (USA)</span>
          <button 
            id="btn-nav-get-started"
            onClick={handleGetStartedClick}
            className="bg-white text-zinc-900 border border-zinc-200 font-sans font-medium px-5 py-2.5 rounded-full text-sm hover:bg-zinc-50 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-sm shadow-zinc-900/5 cursor-pointer"
          >
            Get Started
          </button>
        </div>`;

if(content.includes(target)) {
    content = content.replace(target, replacement);
    fs.writeFileSync('src/App.tsx', content);
    console.log("Success");
} else {
    console.log("Target not found");
}
