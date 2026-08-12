const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const startStr = '{/* --- CREATIVE BRANDING STUDIO SECTION --- */}';
const endStr = '{/* --- GLOBAL INFRASTRUCTURE MESH SECTION --- */}';

const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);

if (startIndex !== -1 && endIndex !== -1) {
  const newSection = `{/* --- CREATIVE BRANDING STUDIO SECTION --- */}
      <section className="relative w-full min-h-[100vh] bg-gradient-to-br from-[#eb4706] to-[#b32900] overflow-hidden flex flex-col font-sans">
        {/* Top Navigation */}
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-8 flex items-center justify-between relative z-30 text-white">
          {/* Left Logo & Menu Line */}
          <div className="flex items-center gap-6">
            <div className="w-10 h-10 flex items-center justify-center text-white">
               {/* 8-pointed star logo in the screenshot */}
               <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M12 0l1.5 8.5L22 7l-6 6 8.5 1.5L17 22l-5-6-5 6-7.5-7.5L8 13l-6-6 8.5-1.5L12 0z"/></svg>
            </div>
            <div className="flex flex-col gap-2 w-10">
              <span className="w-full h-[1.5px] bg-white rounded-full"></span>
              <span className="w-full h-[1.5px] bg-white rounded-full"></span>
            </div>
          </div>
          {/* Center Nav */}
          <div className="hidden lg:flex items-center gap-8 text-[11px] tracking-widest uppercase font-medium">
            <a href="#" className="hover:opacity-70 transition-opacity">01/ Works</a>
            <a href="#" className="hover:opacity-70 transition-opacity">02/ Services</a>
            <a href="#" className="hover:opacity-70 transition-opacity">03/ About</a>
            <a href="#" className="hover:opacity-70 transition-opacity">04/ Contact</a>
          </div>
          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 hover:opacity-70 cursor-pointer transition-opacity" />
              <Grid3X3 className="w-5 h-5 hover:opacity-70 cursor-pointer transition-opacity" />
            </div>
            <div className="flex items-center gap-2 ml-4">
              <div className="w-8 h-8 rounded-full bg-white text-[#f04505] flex items-center justify-center text-xs font-bold cursor-pointer hover:scale-105 transition-transform shadow-sm">X</div>
              <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-xs cursor-pointer hover:bg-white/30 transition-colors backdrop-blur-sm"><Settings className="w-3.5 h-3.5" /></div>
              <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-xs cursor-pointer hover:bg-white/30 transition-colors backdrop-blur-sm"><Grid3X3 className="w-3.5 h-3.5" /></div>
            </div>
          </div>
        </div>

        {/* 3D CSS iPhone */}
        <div className="absolute left-[52%] top-1/2 -translate-x-1/2 -translate-y-[45%] z-20 pointer-events-none hidden lg:block rotate-[10deg] scale-[0.7] xl:scale-[0.8] drop-shadow-[0_40px_80px_rgba(100,10,0,0.8)]">
          <div className="w-[330px] h-[670px] rounded-[56px] bg-[#d34714] p-[4px] shadow-[inset_0_0_20px_rgba(255,255,255,0.4),inset_5px_5px_15px_rgba(255,255,255,0.3),-15px_0_30px_rgba(0,0,0,0.4)] relative">
            <div className="w-full h-full rounded-[52px] bg-gradient-to-br from-[#f86524] via-[#ee5915] to-[#c63700] relative overflow-hidden shadow-[inset_-5px_-5px_20px_rgba(0,0,0,0.3)] border border-[#ff854e]/50">
              <div className="absolute bottom-[12px] left-[12px] right-[12px] h-[450px] bg-gradient-to-br from-[#c03500] to-[#8f1f00] rounded-[42px] shadow-[inset_0_2px_15px_rgba(0,0,0,0.3)] border border-[#ff6a27]/20 flex items-center justify-center">
                 <svg className="w-16 h-16 text-[#ff6a27] opacity-60" viewBox="0 0 384 512" fill="currentColor">
                   <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
                 </svg>
              </div>
              <div className="absolute top-[25px] left-[25px] w-[145px] h-[145px] bg-gradient-to-br from-[#ff9b63] to-[#e64700] rounded-[40px] shadow-[0_15px_30px_rgba(0,0,0,0.3),inset_0_2px_8px_rgba(255,255,255,0.7)] border border-[#ffaf85] p-[10px]">
                 <div className="absolute top-[14px] left-[14px] w-[48px] h-[48px] rounded-full bg-gradient-to-br from-[#222] to-[#000] border-[2.5px] border-[#ffaf85]/60 shadow-[0_4px_10px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(255,255,255,0.2)] flex items-center justify-center">
                    <div className="w-[22px] h-[22px] rounded-full bg-[#111] border-[1.5px] border-[#333] flex items-center justify-center shadow-inner">
                       <div className="w-[8px] h-[8px] rounded-full bg-blue-900/50 shadow-[inset_1px_1px_3px_rgba(255,255,255,0.4)]"></div>
                    </div>
                 </div>
                 <div className="absolute bottom-[14px] left-[14px] w-[48px] h-[48px] rounded-full bg-gradient-to-br from-[#222] to-[#000] border-[2.5px] border-[#ffaf85]/60 shadow-[0_4px_10px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(255,255,255,0.2)] flex items-center justify-center">
                    <div className="w-[22px] h-[22px] rounded-full bg-[#111] border-[1.5px] border-[#333] flex items-center justify-center shadow-inner">
                       <div className="w-[8px] h-[8px] rounded-full bg-blue-900/50 shadow-[inset_1px_1px_3px_rgba(255,255,255,0.4)]"></div>
                    </div>
                 </div>
                 <div className="absolute top-[50%] -translate-y-1/2 right-[14px] w-[48px] h-[48px] rounded-full bg-gradient-to-br from-[#222] to-[#000] border-[2.5px] border-[#ffaf85]/60 shadow-[0_4px_10px_rgba(0,0,0,0.6),inset_0_2px_4px_rgba(255,255,255,0.2)] flex items-center justify-center">
                    <div className="w-[22px] h-[22px] rounded-full bg-[#111] border-[1.5px] border-[#333] flex items-center justify-center shadow-inner">
                       <div className="w-[8px] h-[8px] rounded-full bg-blue-900/50 shadow-[inset_1px_1px_3px_rgba(255,255,255,0.4)]"></div>
                    </div>
                 </div>
                 <div className="absolute top-[22px] right-[26px] w-[16px] h-[16px] rounded-full bg-gradient-to-b from-[#fff7d6] to-[#ffd700] border-[1.5px] border-[#b83100] shadow-[inset_0_0_4px_rgba(0,0,0,0.4),0_0_8px_rgba(255,255,255,0.8)]"></div>
                 <div className="absolute bottom-[28px] right-[28px] w-[12px] h-[12px] rounded-full bg-[#111] shadow-[inset_0_2px_4px_rgba(0,0,0,0.8)] border border-[#333]"></div>
              </div>
            </div>
          </div>
          {/* Buttons on the sides */}
          <div className="absolute top-[200px] -right-[5px] w-[5px] h-[80px] bg-gradient-to-r from-[#d34714] to-[#8f1f00] rounded-r-[4px] border-y border-r border-[#ff854e]/50 shadow-[2px_0_5px_rgba(0,0,0,0.4)]"></div>
          <div className="absolute top-[180px] -left-[5px] w-[5px] h-[60px] bg-gradient-to-l from-[#d34714] to-[#8f1f00] rounded-l-[4px] border-y border-l border-[#ff854e]/50 shadow-[-2px_0_5px_rgba(0,0,0,0.4)]"></div>
          <div className="absolute top-[260px] -left-[5px] w-[5px] h-[60px] bg-gradient-to-l from-[#d34714] to-[#8f1f00] rounded-l-[4px] border-y border-l border-[#ff854e]/50 shadow-[-2px_0_5px_rgba(0,0,0,0.4)]"></div>
          <div className="absolute top-[120px] -left-[5px] w-[5px] h-[30px] bg-gradient-to-l from-[#d34714] to-[#8f1f00] rounded-l-[4px] border-y border-l border-[#ff854e]/50 shadow-[-2px_0_5px_rgba(0,0,0,0.4)]"></div>
        </div>

        {/* Main Content */}
        <div className="flex-1 w-full max-w-[1400px] mx-auto px-6 md:px-12 py-4 flex flex-col lg:flex-row justify-between relative z-30">
          
          {/* Left Column */}
          <div className="flex flex-col max-w-md w-full pt-16">
            <h2 className="text-[32px] md:text-[38px] font-normal text-white leading-[1.05] tracking-tight mb-6 uppercase">
              Unlock your<br/>business potential<br/>with our expert<br/>solutions.
            </h2>
            <p className="text-white/90 text-[13px] leading-relaxed max-w-[240px] mb-8">
              From innovative <span className="font-semibold text-white">marketing</span> strategies to operational excellence.
            </p>
            
            <button className="relative overflow-hidden bg-[#590e09] text-white text-[11px] tracking-[0.2em] font-medium px-8 py-3.5 rounded-full w-fit mb-24 shadow-xl hover:bg-[#400806] transition-colors">
              READ MORE
            </button>

            <div className="flex gap-4">
              {/* Card 1 */}
              <div className="bg-[#f2f4f5] rounded-[32px] p-6 flex flex-col justify-between w-[165px] h-[190px] shadow-xl">
                <div className="w-8 h-8 rounded-full bg-[#111] text-white flex items-center justify-center mb-4 border-[4px] border-[#f2f4f5] outline outline-1 outline-zinc-300">
                  <div className="w-3 h-3 border-2 border-white rounded-[2px]" style={{ transform: "rotate(45deg)"}}></div>
                </div>
                <div>
                  <h3 className="text-[44px] font-normal text-zinc-900 tracking-tighter mb-0 leading-none">472+</h3>
                  <p className="text-[11px] text-zinc-600 font-medium mt-2">Expert solutions.</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/30 rounded-[32px] p-6 flex flex-col justify-between w-[165px] h-[190px] shadow-xl relative overflow-hidden">
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <p className="text-white text-[13px] leading-tight max-w-[90px] font-medium">Start your<br/>agency growth</p>
                  <Workflow className="w-4 h-4 text-white opacity-90" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-[44px] font-normal text-white tracking-tighter mb-0 leading-none">597+</h3>
                  <p className="text-[10px] text-white/80 font-medium mt-2">Enterprises to Thrive</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col max-w-xl w-full items-start lg:items-end pt-12 text-left lg:text-right">
            
            <h1 className="text-[60px] sm:text-[75px] md:text-[85px] lg:text-[100px] font-normal leading-[0.85] text-white uppercase tracking-tighter mb-16">
              Creative<br/>
              <span className="text-transparent" style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.7)'}}>Branding</span><br/>
              Studio
            </h1>
            
            <p className="text-white/90 text-[13px] leading-relaxed max-w-[280px] mb-16">
              From innovative <span className="font-semibold text-white">marketing</span> strategies to operational excellence, we provide expert guidance to help your business grow, scale, and thrive.
            </p>

            {/* Glass Card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/30 rounded-[2.5rem] p-8 relative overflow-hidden w-full max-w-[420px] shadow-2xl">
              <div className="flex justify-between items-start mb-10 text-left">
                <h3 className="text-white text-[24px] font-light leading-[1.1] tracking-tight">Your Partner in<br/>Business Growth</h3>
                <button className="w-10 h-10 rounded-full bg-black/80 hover:bg-black transition-colors flex items-center justify-center border border-white/20 shadow-inner">
                  <ArrowRight className="w-4 h-4 text-white -rotate-45" />
                </button>
              </div>
              
              <div className="flex justify-between items-end gap-4 text-left">
                <p className="text-white/70 text-[10px] leading-relaxed max-w-[190px]">
                  / From innovative marketing strategies to operational excellence, we provide expert /
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <img src="https://i.pravatar.cc/100?img=32" alt="Avatar" className="w-8 h-8 rounded-full border-[1.5px] border-[#f04505] object-cover" />
                    <img src="https://i.pravatar.cc/100?img=12" alt="Avatar" className="w-8 h-8 rounded-full border-[1.5px] border-[#f04505] object-cover" />
                    <img src="https://i.pravatar.cc/100?img=33" alt="Avatar" className="w-8 h-8 rounded-full border-[1.5px] border-[#f04505] object-cover" />
                  </div>
                  <span className="text-white text-[10px] font-semibold tracking-wider">1000K+</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Large Cut-off Text */}
        <div className="absolute bottom-[-100px] md:bottom-[-120px] lg:bottom-[-180px] inset-x-0 w-full overflow-hidden flex justify-center pointer-events-none z-10">
          <h1 className="text-[250px] sm:text-[350px] md:text-[500px] font-normal text-white/90 leading-[0.75] tracking-tighter uppercase select-none whitespace-nowrap">
            BRANDING
          </h1>
        </div>
      </section>
      `;

  content = content.slice(0, startIndex) + newSection + content.slice(endIndex);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Success");
}
