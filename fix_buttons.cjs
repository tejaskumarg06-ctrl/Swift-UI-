const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// The main buttons in Xcode section are:
// 1. Endpoint selector buttons
// 2. The execute button

// Replace endpoint selector buttons to have Google-like styles and motion.button
const cmdButtonRegex = /<button\s*onClick=\{\(\) => setSelectedCommand\(cmdKey\)\}\s*className=\{`w-full text-left p-5 rounded-2xl border transition-all duration-500 cursor-pointer backdrop-blur-md relative overflow-hidden group\/btn z-10 \$\{[\s\S]*?isSelected[\s\S]*?\?[^:]+:[^\}]+\}\`\}\s*>([\s\S]*?)<\/button>/g;

content = content.replace(cmdButtonRegex, `<motion.button
                    onClick={() => setSelectedCommand(cmdKey as any)}
                    whileHover={{ scale: 1.01, boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}
                    whileTap={{ scale: 0.98 }}
                    className={\`w-full text-left p-5 rounded-2xl border transition-colors duration-300 cursor-pointer relative overflow-hidden group/btn z-10 \${
                      isSelected 
                        ? "bg-blue-50 border-blue-200 text-blue-900 shadow-sm" 
                        : "bg-white border-zinc-200 text-zinc-600 hover:bg-zinc-50"
                    }\`}
                  >$1</motion.button>`);

// Fix the SVG icon color inside the selector button
content = content.replace(/text-cyan-600/g, 'text-blue-600');
content = content.replace(/text-cyan-700/g, 'text-blue-700');
content = content.replace(/text-cyan-400/g, 'text-blue-400');
content = content.replace(/bg-cyan-500/g, 'bg-blue-600');
content = content.replace(/border-cyan-500/g, 'border-blue-600');
content = content.replace(/hover:border-cyan-500/g, 'hover:border-blue-600');
content = content.replace(/hover:bg-cyan-500/g, 'hover:bg-blue-600');
content = content.replace(/border-cyan-400/g, 'border-blue-400');


// Replace Execute button
// We'll find the button that has "disabled={isConsoleExecuting}"
const execButtonRegex = /<button\s*onClick=\{[\s\S]*?\}\s*disabled=\{isConsoleExecuting\}\s*className="bg-blue-600\/\[0\.07\] backdrop-blur-md border border-blue-400\/40 text-blue-700 hover:text-white font-extrabold py-3 px-6 rounded-xl transition-all duration-300 text-\[11px\] tracking-wider uppercase font-mono shadow-\[0_4px_20px_rgba\(6,182,212,0\.06\),inset_0_1px_1px_rgba\(255,255,255,0\.7\)\] hover:bg-blue-600 hover:border-blue-600 hover:shadow-\[0_4px_30px_rgba\(6,182,212,0\.2\)\] active:scale-\[0\.99\] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"\s*>([\s\S]*?)<\/button>/g;
// Wait, the regex might fail because of the replace above, let's just use string replace on the execute button class name
content = content.replace(/bg-blue-600\/\[0\.07\] backdrop-blur-md border border-blue-400\/40 text-blue-700 hover:text-white font-extrabold py-3 px-6 rounded-xl transition-all duration-300 text-\[11px\] tracking-wider uppercase font-mono shadow-\[0_4px_20px_rgba\(6,182,212,0\.06\),inset_0_1px_1px_rgba\(255,255,255,0\.7\)\] hover:bg-blue-600 hover:border-blue-600 hover:shadow-\[0_4px_30px_rgba\(6,182,212,0\.2\)\] active:scale-\[0\.99\] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed/g, 
'bg-blue-600 text-white font-medium py-2.5 px-6 rounded-full transition-all duration-200 text-[13px] tracking-wide shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] hover:shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700');

// Fix button element to motion.button for execute button
content = content.replace(/<button([\s\S]*?)disabled=\{isConsoleExecuting\}([\s\S]*?)>([\s\S]*?)<\/button>/, '<motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}$1disabled={isConsoleExecuting}$2>$3</motion.button>');

fs.writeFileSync('src/App.tsx', content);
console.log("Buttons updated to Google style");
