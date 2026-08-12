const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStr = '{/* --- GLOBAL INFRASTRUCTURE MESH SECTION --- */}';
const insertIndex = content.indexOf(targetStr);

if (insertIndex !== -1) {
  const newSection = `
      {/* --- CREATIVE BRANDING STUDIO SECTION --- */}
      <section className="relative w-full min-h-[100vh] bg-gradient-to-br from-[#f04505] via-[#ff500b] to-[#d62400] overflow-hidden flex flex-col font-sans">
        {/* Noise overlay */}
        <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

        {/* Top Navigation */}
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-8 flex items-center justify-between relative z-10 text-white">
          {/* Left Logo & Menu Line */}
          <div className="flex items-center gap-6">
            <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-full border border-white/20">
               <Sparkles className="w-5 h-5 text-white" />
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
              <Settings className="w-4 h-4 hover:opacity-70 cursor-pointer transition-opacity" />
              <Grid3X3 className="w-4 h-4 hover:opacity-70 cursor-pointer transition-opacity" />
            </div>
            <div className="flex items-center gap-2 ml-4">
              <div className="w-8 h-8 rounded-full bg-white text-[#f04505] flex items-center justify-center text-xs font-bold cursor-pointer hover:scale-105 transition-transform shadow-sm">x</div>
              <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-xs cursor-pointer hover:bg-white/30 transition-colors backdrop-blur-sm"><Settings className="w-3.5 h-3.5" /></div>
              <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center text-xs cursor-pointer hover:bg-white/30 transition-colors backdrop-blur-sm"><Grid3X3 className="w-3.5 h-3.5" /></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 w-full max-w-[1400px] mx-auto px-6 md:px-12 py-12 flex flex-col lg:flex-row justify-between relative z-10 gap-16 lg:gap-8">
          
          {/* Left Column */}
          <div className="flex flex-col max-w-md w-full pt-8">
            <h2 className="text-[32px] md:text-[40px] font-normal text-white leading-[1.05] tracking-tight mb-8 uppercase">
              Unlock your<br/>business potential<br/>with our expert<br/>solutions.
            </h2>
            <p className="text-white/90 text-[13px] leading-relaxed max-w-[260px] mb-10">
              From innovative <span className="font-semibold text-white">marketing</span> strategies to operational excellence.
            </p>
            
            <button className="bg-[#6f110c] hover:bg-[#520a07] text-white/90 text-[11px] tracking-[0.2em] font-medium px-8 py-3.5 rounded-full w-fit mb-24 transition-colors shadow-xl">
              READ MORE
            </button>

            <div className="flex flex-wrap sm:flex-nowrap gap-4">
              {/* Card 1 */}
              <div className="bg-[#eef0f2] rounded-3xl p-6 flex flex-col justify-between w-[170px] h-[190px] relative overflow-hidden group shadow-xl">
                <div className="w-7 h-7 rounded-lg bg-black text-white flex items-center justify-center mb-4">
                  <Hexagon className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h3 className="text-[44px] font-normal text-zinc-900 tracking-tighter mb-0 leading-none">472+</h3>
                  <p className="text-[11px] text-zinc-700 font-medium mt-2">Expert solutions.</p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 flex flex-col justify-between w-[170px] h-[190px] relative overflow-hidden shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <p className="text-white text-[13px] leading-tight max-w-[90px] font-medium">Start your agency growth</p>
                  <Workflow className="w-4 h-4 text-white opacity-90 rotate-45" />
                </div>
                <div>
                  <h3 className="text-[44px] font-normal text-white tracking-tighter mb-0 leading-none">597+</h3>
                  <p className="text-[10px] text-white/80 font-medium mt-2">Enterprises to Thrive</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col max-w-xl w-full items-start lg:items-end pt-8">
            
            <div className="flex flex-col items-start lg:items-end mb-16 w-full">
              <h1 className="text-[60px] sm:text-[75px] md:text-[85px] lg:text-[100px] font-medium leading-[0.85] text-white uppercase tracking-tighter text-left lg:text-right w-full">
                Creative<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white/90 to-white/10" style={{ WebkitTextStroke: '1.5px rgba(255,255,255,0.7)'}}>Branding</span><br/>
                Studio
              </h1>
            </div>

            <p className="text-white/90 text-[13px] leading-relaxed max-w-[280px] text-left mb-16">
              From innovative <span className="font-semibold text-white">marketing</span> strategies to operational excellence, we provide expert guidance to help your business grow, scale, and thrive.
            </p>

            {/* Glass Card */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] p-7 relative overflow-hidden w-full max-w-[420px] shadow-2xl">
              <div className="flex justify-between items-start mb-10">
                <h3 className="text-white text-[22px] font-light leading-[1.1] tracking-tight">Your Partner in<br/>Business Growth</h3>
                <button className="w-10 h-10 rounded-full bg-black/80 hover:bg-black transition-colors flex items-center justify-center border border-white/10 shadow-inner">
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
              
              <div className="flex justify-between items-end gap-4">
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
        <div className="absolute -bottom-16 sm:-bottom-24 md:-bottom-32 lg:-bottom-40 inset-x-0 w-full overflow-hidden flex justify-center pointer-events-none z-0">
          <h1 className="text-[180px] sm:text-[250px] md:text-[320px] lg:text-[400px] font-bold text-white/90 leading-[0.75] tracking-tighter uppercase select-none whitespace-nowrap">
            BRANDING
          </h1>
        </div>
      </section>

`;
  
  const updatedContent = content.slice(0, insertIndex) + newSection + content.slice(insertIndex);
  fs.writeFileSync('src/App.tsx', updatedContent);
  console.log("Success");
} else {
  console.log("Not found");
}
