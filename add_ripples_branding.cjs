const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  /<button className="bg-\[#6f110c\] hover:bg-\[#520a07\] text-white\/90 text-\[11px\] tracking-\[0\.2em\] font-medium px-8 py-3\.5 rounded-full w-fit mb-24 transition-colors shadow-xl">/,
  '<button className="relative overflow-hidden bg-[#6f110c] hover:bg-[#520a07] text-white/90 text-[11px] tracking-[0.2em] font-medium px-8 py-3.5 rounded-full w-fit mb-24 transition-colors shadow-xl">\n              <Ripple color="rgba(255, 255, 255, 0.3)" />'
);

content = content.replace(
  /{\/\* Card 1 \*\/}\s*<div className="bg-\[#eef0f2\] rounded-3xl p-6 flex flex-col justify-between w-\[170px\] h-\[190px\] relative overflow-hidden group shadow-xl">/,
  '{/* Card 1 */}\n              <div className="bg-[#eef0f2] rounded-3xl p-6 flex flex-col justify-between w-[170px] h-[190px] relative overflow-hidden group shadow-xl cursor-pointer">\n                <Ripple color="rgba(0, 0, 0, 0.1)" />'
);

content = content.replace(
  /{\/\* Card 2 \*\/}\s*<div className="bg-white\/10 backdrop-blur-md border border-white\/20 rounded-3xl p-6 flex flex-col justify-between w-\[170px\] h-\[190px\] relative overflow-hidden shadow-xl">/,
  '{/* Card 2 */}\n              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col justify-between w-[170px] h-[190px] relative overflow-hidden shadow-xl cursor-pointer">\n                <Ripple color="rgba(255, 255, 255, 0.2)" />'
);

fs.writeFileSync('src/App.tsx', content);
console.log("Ripples added");
