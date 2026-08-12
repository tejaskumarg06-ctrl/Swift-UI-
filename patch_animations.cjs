const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = '{/* --- CREATIVE BRANDING STUDIO SECTION --- */}';
const targetIndex = content.indexOf(targetStr);

if (targetIndex !== -1) {
  // Find the end of this section
  const meshStr = '{/* --- GLOBAL INFRASTRUCTURE MESH SECTION --- */}';
  const meshIndex = content.indexOf(meshStr);
  
  if (meshIndex !== -1) {
    let section = content.substring(targetIndex, meshIndex);
    
    // Replace the button
    // <button className="bg-[#6f110c] hover:bg-[#520a07] text-white/90 text-[11px] tracking-[0.2em] font-medium px-8 py-3.5 rounded-full w-fit mb-24 transition-colors shadow-xl">
    //          READ MORE
    // </button>
    section = section.replace(
      /<button className="bg-\[#6f110c\] hover:bg-\[#520a07\] text-white\/90 text-\[11px\] tracking-\[0\.2em\] font-medium px-8 py-3\.5 rounded-full w-fit mb-24 transition-colors shadow-xl">\s*READ MORE\s*<\/button>/g,
      `<motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative overflow-hidden bg-[#6f110c] text-white text-[11px] tracking-[0.2em] font-medium px-8 py-3.5 rounded-full w-fit mb-24 shadow-xl group"
            >
              <span className="relative z-10">READ MORE</span>
              <span className="absolute inset-0 bg-[#520a07] rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ease-out origin-center"></span>
            </motion.button>`
    );

    // Card 1
    // <div className="bg-[#eef0f2] rounded-3xl p-6 flex flex-col justify-between w-[170px] h-[190px] relative overflow-hidden group shadow-xl">
    section = section.replace(
      /<div className="bg-\[#eef0f2\] rounded-3xl p-6 flex flex-col justify-between w-\[170px\] h-\[190px\] relative overflow-hidden group shadow-xl">/g,
      `<motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-[#eef0f2] rounded-3xl p-6 flex flex-col justify-between w-[170px] h-[190px] relative overflow-hidden group shadow-xl"
              >`
    );
    // Needs closing </motion.div> for Card 1
    section = section.replace(
      /<\/div>\s*\{\/\* Card 2 \*\/\}/g,
      `</motion.div>\n\n              {/* Card 2 */}`
    );

    // Card 2
    // <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col justify-between w-[170px] h-[190px] relative overflow-hidden shadow-xl">
    section = section.replace(
      /<div className="bg-white\/10 backdrop-blur-md border border-white\/20 rounded-3xl p-6 flex flex-col justify-between w-\[170px\] h-\[190px\] relative overflow-hidden shadow-xl">/g,
      `<motion.div 
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: 0.1, type: "spring", bounce: 0.4 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col justify-between w-[170px] h-[190px] relative overflow-hidden shadow-xl group"
              >`
    );
    // Needs closing </motion.div> for Card 2
    section = section.replace(
      /Enterprises to Thrive<\/p>\s*<\/div>\s*<\/div>\s*<\/div>\s*\{\/\* Right Column \*\/\}/g,
      `Enterprises to Thrive</p>\n                </div>\n              </motion.div>\n            </div>\n          </div>\n\n          {/* Right Column */}`
    );

    // Card 3 (Glass Card)
    // <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] p-7 relative overflow-hidden w-full max-w-[420px] shadow-2xl">
    section = section.replace(
      /<div className="bg-white\/10 backdrop-blur-md border border-white\/20 rounded-\[2rem\] p-7 relative overflow-hidden w-full max-w-\[420px\] shadow-2xl">/g,
      `<motion.div 
              initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
              whileHover={{ y: -5, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)" }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] p-7 relative overflow-hidden w-full max-w-[420px] shadow-2xl group"
            >`
    );
    // Needs closing </motion.div> for Card 3
    section = section.replace(
      /<span className="text-white text-\[10px\] font-semibold tracking-wider">1000K\+<\/span>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/g,
      `<span className="text-white text-[10px] font-semibold tracking-wider">1000K+</span>\n                </div>\n              </div>\n            </motion.div>\n\n          </div>\n        </div>`
    );

    const newContent = content.substring(0, targetIndex) + section + content.substring(meshIndex);
    fs.writeFileSync('src/App.tsx', newContent);
    console.log("Success");
  } else {
    console.log("Mesh section not found");
  }
} else {
  console.log("Not found");
}
