const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Hub Support Chip Enhancement
const hubTarget = `            {/* Chip: Globe icon + Hub support... */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-3 mb-6"
            >
              <svg className="w-6 h-6 text-zinc-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                <path d="M2 12h20" />
              </svg>
              <div className="h-5 w-px bg-zinc-300 mx-1"></div>
              <span className="text-zinc-800 text-xs md:text-sm font-medium tracking-tight">
                Hub support from<br className="hidden sm:block" /> all over the world
              </span>
            </motion.div>`;

const hubReplacement = `            {/* Chip: Globe icon + Hub support... */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex items-center gap-3 mb-8 bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_30px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,1)] px-5 py-2.5 rounded-full w-fit group hover:shadow-[0_8px_30px_rgba(255,80,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] hover:border-orange-500/30 transition-all duration-300 cursor-default"
            >
              <div className="bg-gradient-to-tr from-orange-100 to-orange-50 w-8 h-8 rounded-full flex items-center justify-center border border-orange-500/20 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-4 h-4 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  <path d="M2 12h20" />
                </svg>
              </div>
              <div className="h-6 w-px bg-zinc-200 mx-1"></div>
              <span className="text-zinc-800 text-xs md:text-sm font-semibold tracking-tight">
                Hub support from all over the world
              </span>
            </motion.div>`;

content = content.replace(hubTarget, hubReplacement);

// 2. Glass Cards with pop-up animation
const cardsTarget = `            {/* Glass Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
              className="mt-16 flex flex-wrap items-center gap-6"
            >
              <div className="w-48 h-32 rounded-3xl bg-white/10 backdrop-blur-xl border border-zinc-200/50 p-5 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.7)] relative group hover:border-orange-500/30 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.7)] transition-all duration-300">
                <div className="flex justify-between items-start w-full">
                  <span className="text-4xl font-light text-zinc-900 tracking-tight">150+</span>
                  <span className="text-lg text-zinc-400 font-medium group-hover:text-orange-400 transition-colors">*</span>
                </div>
                <div className="flex justify-between items-end w-full">
                  <span className="text-xs text-zinc-600 font-medium max-w-[80px] leading-tight">Projects delivered</span>
                  <span className="text-[10px] text-zinc-400 font-mono">nos</span>
                </div>
              </div>

              <div className="w-48 h-32 rounded-3xl bg-white/10 backdrop-blur-xl border border-zinc-200/50 p-5 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.04),inset_0_1px_1px_rgba(255,255,255,0.7)] relative group hover:border-orange-500/30 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.7)] transition-all duration-300">
                <div className="flex justify-between items-start w-full">
                  <span className="text-4xl font-light text-zinc-900 tracking-tight">98%</span>
                  <span className="text-lg text-zinc-400 font-medium group-hover:text-orange-400 transition-colors">*</span>
                </div>
                <div className="flex justify-between items-end w-full">
                  <span className="text-xs text-zinc-600 font-medium max-w-[80px] leading-tight">Client satisfaction</span>
                  <span className="text-[10px] text-zinc-400 font-mono">nos</span>
                </div>
              </div>
            </motion.div>`;

const cardsReplacement = `            {/* Glass Cards */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.2, delayChildren: 0.6 }
                }
              }}
              className="mt-16 flex flex-wrap items-center gap-6"
            >
              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 12 } }
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="w-48 h-32 rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/60 p-5 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] relative group hover:border-orange-500/30 hover:shadow-[0_20px_40px_rgba(255,80,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] transition-colors duration-300 cursor-default"
              >
                <div className="flex justify-between items-start w-full">
                  <span className="text-4xl font-light text-zinc-900 tracking-tight">150+</span>
                  <span className="text-lg text-zinc-400 font-medium group-hover:text-orange-400 transition-colors">*</span>
                </div>
                <div className="flex justify-between items-end w-full">
                  <span className="text-xs text-zinc-600 font-semibold max-w-[80px] leading-tight">Projects delivered</span>
                  <span className="text-[10px] text-zinc-400 font-mono">nos</span>
                </div>
              </motion.div>

              <motion.div 
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 12 } }
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="w-48 h-32 rounded-3xl bg-white/20 backdrop-blur-2xl border border-white/60 p-5 flex flex-col justify-between shadow-[0_8px_30px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] relative group hover:border-orange-500/30 hover:shadow-[0_20px_40px_rgba(255,80,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] transition-colors duration-300 cursor-default"
              >
                <div className="flex justify-between items-start w-full">
                  <span className="text-4xl font-light text-zinc-900 tracking-tight">98%</span>
                  <span className="text-lg text-zinc-400 font-medium group-hover:text-orange-400 transition-colors">*</span>
                </div>
                <div className="flex justify-between items-end w-full">
                  <span className="text-xs text-zinc-600 font-semibold max-w-[80px] leading-tight">Client satisfaction</span>
                  <span className="text-[10px] text-zinc-400 font-mono">nos</span>
                </div>
              </motion.div>
            </motion.div>`;

content = content.replace(cardsTarget, cardsReplacement);

fs.writeFileSync('src/App.tsx', content);
console.log("Success");
