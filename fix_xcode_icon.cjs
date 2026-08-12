const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const target = `<div className="relative z-10 flex items-center gap-2 mb-1.5">
                      <Terminal className={\`w-3.5 h-3.5 \${isSelected ? "text-blue-600" : "text-zinc-400"}\`} />
                      <span className={\`font-mono text-xs font-semibold tracking-wider transition-colors duration-300 \${isSelected ? "text-blue-600" : "text-zinc-600"}\`}>{cmdKey}</span>
                    </div>`;

const replacement = `<div className="relative z-10 flex items-center gap-3 mb-2">
                      <div className={\`relative w-9 h-9 rounded-full border flex items-center justify-center shadow-sm overflow-hidden transition-colors duration-300 \${isSelected ? "bg-blue-50 border-blue-200" : "bg-zinc-50 border-zinc-200 group-hover/btn:border-blue-100"}\`}>
                        {/* SVG Color Fill Animation inside the sign/icon */}
                        <div className={\`absolute inset-0 z-0 flex items-center justify-center transition-opacity duration-300 \${isSelected ? "opacity-100" : "opacity-0 group-hover/btn:opacity-100"}\`}>
                          <svg className={\`absolute w-[200%] h-[200%] text-blue-100/80 transition-transform duration-500 ease-out \${isSelected ? "scale-100" : "scale-0 group-hover/btn:scale-100"}\`} viewBox="0 0 100 100" fill="currentColor">
                            <path d="M43.8,-53.4C56.6,-45.5,66.8,-32.1,70.5,-16.9C74.3,-1.7,71.5,15.2,62.8,28.8C54.1,42.4,39.6,52.6,24.1,58.3C8.6,64.1,-8,65.3,-23.4,60.8C-38.9,56.2,-53.2,45.8,-62.1,31.7C-71,17.6,-74.6,0,-70.2,-15.5C-65.7,-31,-53.3,-44.3,-39.3,-51.9C-25.2,-59.5,-12.6,-61.4,1.8,-63.7C16.3,-65.9,31.1,-61.3,43.8,-53.4Z" transform="translate(50 50)" />
                          </svg>
                          <svg className={\`absolute w-full h-full text-blue-200/60 transition-transform duration-700 ease-out delay-75 \${isSelected ? "scale-110" : "scale-0 group-hover/btn:scale-110"}\`} viewBox="0 0 100 100" fill="currentColor">
                            <path d="M37,-44C47.8,-35.1,56.4,-23.2,59,-10.1C61.6,3,58.2,17.2,50.4,28.3C42.7,39.4,30.5,47.4,17.1,51.8C3.7,56.2,-10.8,57.1,-24.1,52.5C-37.4,47.9,-49.4,37.8,-55.5,24.5C-61.6,11.2,-61.7,-5.3,-55.4,-18.9C-49,-32.6,-36.2,-43.3,-22.8,-49.4C-9.4,-55.4,4.5,-56.9,17.3,-53.3C30.2,-49.8,42,-41.3,37,-44Z" transform="translate(50 50)" />
                          </svg>
                        </div>
                        <Terminal className={\`relative z-10 w-4 h-4 transition-colors duration-500 \${isSelected ? "text-blue-700" : "text-zinc-500 group-hover/btn:text-blue-600"}\`} strokeWidth={1.8} />
                      </div>
                      <span className={\`font-mono text-xs font-semibold tracking-wider transition-colors duration-300 \${isSelected ? "text-blue-700" : "text-zinc-600 group-hover/btn:text-blue-700"}\`}>{cmdKey}</span>
                    </div>`;

if (content.includes(target)) {
  content = content.replace(target, replacement);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Success");
} else {
  console.log("Target not found");
}
