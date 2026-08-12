const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const heroTarget = `<motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-sans text-[2.8rem] sm:text-[4.2rem] md:text-[5.4rem] lg:text-[5.8rem] font-light leading-[1.05] tracking-tight text-zinc-900 flex flex-col select-none"
            >
              <span className="block text-zinc-800 font-light">
                Technology
              </span>
              <span className="block font-light text-zinc-900">
                Crafted for{" "}
                <span className="bg-gradient-to-r from-[#e62e05] to-[#ff6622] bg-clip-text text-transparent font-light">
                  All
                </span>
              </span>
              <span className="block font-light text-zinc-900">
                Not{" "}
                <span className="font-light italic bg-gradient-to-r from-[#ff5321] via-[#ff7836] to-[#ffa859] bg-clip-text text-transparent">
                  Machines
                </span>
              </span>
            </motion.h1>

            {/* Subtext description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
              id="hero-subtitle"
              className="mt-8 text-base sm:text-lg md:text-[20px] text-zinc-600 max-w-xl font-sans font-light leading-relaxed tracking-normal"
            >
              We create clear, intuitive, and accessible digital experiences
              shaped by real human behavior.
            </motion.p>`;

const heroReplacement = `<motion.h1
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
            </motion.p>`;

content = content.replace(heroTarget, heroReplacement);
fs.writeFileSync('src/App.tsx', content);
console.log("Success");
