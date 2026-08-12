const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// The opening tag is `<button \n                      onClick={() => {`
content = content.replace(/<button \n                      onClick=\{\(\) => \{/g, 
`<motion.button 
                      whileHover={{ scale: 1.02 }} 
                      whileTap={{ scale: 0.95 }}
                      className="relative overflow-hidden bg-blue-600 text-white font-medium py-2.5 px-6 rounded-full transition-colors duration-200 text-[13px] tracking-wide shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] hover:shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
                      onClick={() => {`);

// Now remove the old className attribute that was lower down
content = content.replace(/className="bg-blue-600 text-white font-medium py-2\.5 px-6 rounded-full transition-all duration-200 text-\[13px\] tracking-wide shadow-\[0_1px_3px_rgba\(0,0,0,0\.12\),0_1px_2px_rgba\(0,0,0,0\.24\)\] hover:shadow-\[0_3px_6px_rgba\(0,0,0,0\.16\),0_3px_6px_rgba\(0,0,0,0\.23\)\] active:scale-\[0\.98\] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"/g, '');

// Also add Ripple right before the `{isConsoleExecuting ? (`
content = content.replace(/>\n                    \{isConsoleExecuting \? \(/g, `>\n                    <Ripple color="rgba(255, 255, 255, 0.3)" />\n                    {isConsoleExecuting ? (`);

fs.writeFileSync('src/App.tsx', content);
