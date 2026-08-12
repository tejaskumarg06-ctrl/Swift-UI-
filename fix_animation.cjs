const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Remove the GSAP useEffect block and related refs
const gsapEffectRegex = /const gridRef = useRef<HTMLDivElement>\(null\);[\s\S]*?return \(\) => observer\.disconnect\(\);\s*\}\s*\}, \[\]\);/;
content = content.replace(gsapEffectRegex, '');

// 2. Change the cards grid from <div ref={gridRef}...> to <motion.div ...>
const gridOpenRegex = /<div ref=\{gridRef\} className="grid grid-cols-1 md:grid-cols-2([^"]+)"\s*>/;
content = content.replace(gridOpenRegex, '<motion.div\n          initial="hidden"\n          whileInView="visible"\n          viewport={{ once: true, margin: "-100px" }}\n          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } }}\n          className="grid grid-cols-1 md:grid-cols-2$1"\n        >');

// 3. Find the closing div of this grid and change it to </motion.div>
// The grid contains "LEFT SIDE: 4 CARDS" and "RIGHT SIDE: 4 CARDS" and ends before "SOVEREIGN DEVELOPER SANDBOX SECTION"
const startIdx = content.indexOf('LEFT SIDE: 4 CARDS');
const endIdx = content.indexOf('SOVEREIGN DEVELOPER SANDBOX SECTION');

if (startIdx !== -1 && endIdx !== -1) {
  let section = content.substring(startIdx, endIdx);
  
  // Replace the cards <div className="feature-card-gsap ..."> with <motion.div variants={...}>
  section = section.replace(/<div className="feature-card-gsap opacity-0 relative z-10 w-full max-w-\[380px\] rounded-3xl bg-white\/45 backdrop-blur-xl border border-zinc-200\/60 p-8 shadow-\[0_20px_50px_rgba\(0,0,0,0\.03\),inset_0_1px_1px_rgba\(255,255,255,0\.7\)\] overflow-hidden transition-transform duration-200 hover:-translate-y-2">/g, 
  '<motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} whileHover={{ y: -8, transition: { duration: 0.2 } }} className="relative z-10 w-full max-w-[380px] rounded-3xl bg-white/45 backdrop-blur-xl border border-zinc-200/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.03),inset_0_1px_1px_rgba(255,255,255,0.7)] overflow-hidden">');

  // Since we replaced the inner card <div>s with <motion.div>, we need to replace their closing tags.
  // There are exactly 8 cards. Each has a </div> closing it. 
  // Let's replace the </div> that closes the card. The card ends with `</p>\n                </div>\n              </div>` where the last `</div>` is the card itself.
  section = section.replace(/<\/p>\s*<\/div>\s*<\/div>/g, '</p>\n                </div>\n              </motion.div>');

  // Also replace the closing tag of the grid itself. The grid is a couple of lines before "SOVEREIGN DEVELOPER SANDBOX SECTION"
  // Actually, we replaced `<div ref={gridRef}...>` with `<motion.div...>`, so we need to close it with `</motion.div>`.
  // Wait, let's just do a string replace on the part between end of cards and sandbox section.
  
  content = content.substring(0, startIdx) + section + content.substring(endIdx);
  
  // Now replace the grid's closing tag
  content = content.replace(/<\/div>\s*<\/section>\s*\{\/\* --- SOVEREIGN DEVELOPER SANDBOX SECTION --- \*\/\}/, '</motion.div>\n      </section>\n\n      {/* --- SOVEREIGN DEVELOPER SANDBOX SECTION --- */}');
  
  fs.writeFileSync('src/App.tsx', content);
  console.log("Animation fixed!");
} else {
  console.log("Could not find section.");
}
