const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const heroFlowStart = '      {/* --- HERO CONTENT FLOW --- */}';
const mainEnd = '      </main>';

const startIndex = content.indexOf(heroFlowStart);
const endIndex = content.indexOf(mainEnd) + mainEnd.length;

if (startIndex === -1 || endIndex === -1) {
  console.log("Could not find start or end index");
  process.exit(1);
}

const replacement = `      {/* --- HERO CONTENT FLOW --- */}
      <main className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-16 md:py-24 flex-grow flex items-center">
        <div className="flex flex-col lg:flex-row gap-10 w-full items-center">
          
          {/* Headline, Subtext, CTA Button */}
          <div className="flex flex-col justify-center max-w-3xl w-full">
            
            {/* Chip: Globe icon + Hub support... */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-2 mb-6"
            >
              <Globe className="w-5 h-5 text-zinc-900" />
              <div className="h-4 w-px bg-zinc-300 mx-1"></div>
              <span className="text-zinc-900 text-xs md:text-sm font-medium tracking-tight">
                Hub support peoples from<br className="hidden sm:block" /> all over the world
              </span>
            </motion.div>

            {/* Reduced fontweight headline using exact DM Sans and light tracking */}
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
              }}
              className="font-sans text-[2.8rem] sm:text-[4.2rem] md:text-[5.4rem] lg:text-[5.8rem] font-light leading-[1.05] tracking-tight text-zinc-900 flex flex-col select-none relative"
            >
              {/* SVG Vector Background Animation */}
              <div className="absolute -left-[10%] -top-[30%] z-0 flex items-center justify-center opacity-60 mix-blend-multiply pointer-events-none w-[120%] h-[150%]">
                <motion.svg 
                  initial={{ scale: 0, rotate: -45, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="absolute w-full h-full text-orange-500/10" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                </motion.svg>
                <motion.svg 
                  initial={{ scale: 0, rotate: 45, opacity: 0 }}
                  animate={{ scale: 0.8, rotate: 0, opacity: 1 }}
                  transition={{ duration: 2, ease: "easeOut", delay: 0.2 }}
                  className="absolute w-[80%] h-[80%] text-orange-400/10" viewBox="0 0 100 100" fill="currentColor">
                  <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                </motion.svg>
              </div>

              <span className="flex flex-wrap gap-x-[0.25em] text-zinc-800 font-light relative z-10">
                {["Technology"].map((word, i) => (
                  <motion.span key={\`w1-\${i}\`} variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="inline-block">{word}</motion.span>
                ))}
              </span>
              <span className="flex flex-wrap gap-x-[0.25em] font-light text-zinc-900 relative z-10">
                {["Crafted", "for"].map((word, i) => (
                  <motion.span key={\`w2-\${i}\`} variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="inline-block">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="bg-gradient-to-r from-[#e62e05] to-[#ff6622] bg-clip-text text-transparent font-light inline-block">
                  All
                </motion.span>
              </span>
              <span className="flex flex-wrap gap-x-[0.25em] font-light text-zinc-900 relative z-10">
                {["Not"].map((word, i) => (
                  <motion.span key={\`w3-\${i}\`} variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="inline-block">{word}</motion.span>
                ))}
                <motion.span variants={{ hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } } }} className="font-light italic bg-gradient-to-r from-[#ff5321] via-[#ff7836] to-[#ffa859] bg-clip-text text-transparent inline-block">
                  Machines
                </motion.span>
              </span>
            </motion.h1>

            {/* Subtext description */}
            <motion.p
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.04, delayChildren: 0.6 } }
              }}
              id="hero-subtitle"
              className="mt-8 text-base sm:text-lg md:text-[20px] text-zinc-600 max-w-xl font-sans font-light leading-relaxed tracking-normal flex flex-wrap gap-x-[0.25em]"
            >
              {"We create clear, intuitive, and accessible digital experiences shaped by real human behavior.".split(" ").map((word, i) => (
                <motion.span
                  key={\`w4-\${i}\`}
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>

            {/* Simple primary Call-To-Action button & Avatars */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <button 
                id="btn-hero-get-started"
                onClick={() => {}}
                className="bg-gradient-to-r from-[#e62e05] to-[#f24e1e] text-white pl-7 pr-2.5 py-2.5 rounded-full font-sans font-medium text-[15px] inline-flex items-center justify-between gap-6 hover:brightness-110 hover:scale-[1.02] active:scale-[0.97] transition-all duration-300 group shadow-[0_4px_24px_rgba(230,46,5,0.18)] cursor-pointer"
              >
                <span>Get started</span>
                <span className="bg-white text-orange-600 w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1 shadow-md">
                  <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                </span>
              </button>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  <img src="https://i.pravatar.cc/100?img=33" alt="Client 1" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://i.pravatar.cc/100?img=47" alt="Client 2" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                  <img src="https://i.pravatar.cc/100?img=12" alt="Client 3" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-zinc-900 font-medium text-sm">900+ Happy Clients</span>
                  <span className="text-zinc-500 font-light text-xs">Over 5years</span>
                </div>
              </div>
            </motion.div>

            {/* Glass Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="mt-16 flex flex-wrap items-center gap-6"
            >
              <div className="w-48 h-32 rounded-3xl bg-white/10 backdrop-blur-xl border border-zinc-200/50 p-5 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.7)] relative group hover:border-orange-500/30 transition-colors">
                <div className="flex justify-between items-start w-full">
                  <span className="text-4xl font-light text-zinc-900 tracking-tight">150+</span>
                  <span className="text-lg text-zinc-400 font-medium">*</span>
                </div>
                <div className="flex justify-between items-end w-full">
                  <span className="text-xs text-zinc-600 font-medium max-w-[80px] leading-tight">Projects delivered</span>
                  <span className="text-[10px] text-zinc-400 font-mono">nos</span>
                </div>
              </div>

              <div className="w-48 h-32 rounded-3xl bg-white/10 backdrop-blur-xl border border-zinc-200/50 p-5 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.7)] relative group hover:border-orange-500/30 transition-colors">
                <div className="flex justify-between items-start w-full">
                  <span className="text-4xl font-light text-zinc-900 tracking-tight">98%</span>
                  <span className="text-lg text-zinc-400 font-medium">*</span>
                </div>
                <div className="flex justify-between items-end w-full">
                  <span className="text-xs text-zinc-600 font-medium max-w-[80px] leading-tight">Client satisfaction</span>
                  <span className="text-[10px] text-zinc-400 font-mono">nos</span>
                </div>
              </div>
            </motion.div>

          </div>
          
          <div className="flex-1 w-full hidden lg:flex items-center justify-center relative min-h-[400px]">
            {/* Kept empty as per request to not add extra background components.
                The SVG Background vector animation is preserved inside the headline relative container. */}
          </div>
        </div>
      </main>`;

const newContent = content.substring(0, startIndex) + replacement + content.substring(endIndex);
fs.writeFileSync('src/App.tsx', newContent);
console.log("Success");
