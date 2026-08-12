const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Remove hidden lg:flex from the right column and replace its entire content
// We need to match from `<div className="flex-1 w-full hidden lg:flex flex-col justify-center items-end relative min-h-[500px]">`
// to the end of that div (which is just before `</div>` and `</main>`)

const mainStartIndex = content.indexOf('<main className="relative z-10');
const mainEndIndex = content.indexOf('</main>');
let mainSection = content.substring(mainStartIndex, mainEndIndex);

const rightColTargetStart = mainSection.indexOf('<div className="flex-1 w-full hidden lg:flex');
if (rightColTargetStart !== -1) {
  const newRightCol = `          <div className="flex-1 w-full flex flex-col justify-center items-end relative min-h-[500px] gap-8 mt-12 lg:mt-0">
            {/* Ambient light orange glow beneath the cards for outstanding visibility and pop */}
            <div className="absolute inset-x-0 -inset-y-12 bg-gradient-to-tr from-orange-500/15 via-amber-400/10 to-transparent blur-3xl rounded-[50px] pointer-events-none select-none" />
            
            {/* Core Synthesizer Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              id="explore-core-card"
              className="relative w-full max-w-[520px] rounded-3xl bg-white/10 backdrop-blur-xl border border-white/60 p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.7)] group transition-all duration-500 hover:border-orange-500/35 z-20 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.7)]"
            >
              {/* Dynamic Animated Gradient Background - specific to selected tab */}
              <div 
                className={\`absolute inset-0 bg-gradient-to-br \${tabContent[activeTab].color} opacity-[0.03] transition-colors duration-1000\`}
              />

              {/* Decorative Tech Rings / Background details */}
              <div className="absolute -top-[120px] -right-[120px] w-[300px] h-[300px] border border-orange-500/10 rounded-full flex items-center justify-center opacity-30 group-hover:scale-105 transition-transform duration-1000 pointer-events-none select-none">
                 <div className="w-[200px] h-[200px] border border-amber-500/15 rounded-full border-dashed" />
              </div>

              {/* Header section with active tabs */}
              <div className="flex flex-col gap-5 relative z-10">
                <div className="flex items-center justify-between">
                  {/* Real-time Status Indicator */}
                  <div className="flex items-center gap-1.5 bg-orange-50/50 backdrop-blur-sm border border-orange-500/20 px-2 py-1 rounded-full w-fit">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500"></span>
                    </span>
                    <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-orange-700">Live</span>
                  </div>

                  {/* Core Synthesizer Identifier */}
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-orange-500" />
                    <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">Core Synthesizer v4.8</span>
                  </div>
                </div>

                {/* Tab Navigation Menu */}
                <div className="flex bg-zinc-100/70 backdrop-blur-sm p-1 rounded-xl w-fit border border-zinc-200/50 shadow-inner">
                  {(Object.keys(tabContent) as CoreTab[]).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={\`px-4 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all duration-300 relative \${
                        activeTab === tab 
                          ? "text-orange-700 bg-white shadow-sm" 
                          : "text-zinc-500 hover:text-zinc-700 hover:bg-zinc-200/30"
                      }\`}
                    >
                      {tab}
                      {activeTab === tab && (
                        <motion.div 
                          layoutId="activeTabIndicator" 
                          className="absolute inset-0 border border-orange-500/20 rounded-lg pointer-events-none" 
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Active Tab Content Rendering */}
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col gap-2 mt-2"
                >
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-zinc-800 tracking-tight">
                      {tabContent[activeTab].title}
                    </h3>
                    <motion.div 
                      key={\`pulse-\${activeTab}\`}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-1.5 h-1.5 rounded-full shadow-sm"
                      style={{ backgroundColor: tabContent[activeTab].accent }}
                    />
                  </div>
                  <p className="text-sm text-zinc-500 leading-relaxed max-w-[340px]">
                    {tabContent[activeTab].subtitle}
                  </p>

                  <div className="flex flex-col gap-6 mt-4">
                    {/* Performance Metric Visualizer */}
                    <div className="flex items-end justify-between bg-white/40 p-3 rounded-xl border border-zinc-200/40">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">{tabContent[activeTab].metricName}</span>
                        <span className="text-xl font-bold font-mono tracking-tight text-zinc-800">{tabContent[activeTab].metricValue}</span>
                      </div>
                      
                      {/* Abstract mini line-chart visualizer */}
                      <div className="flex items-end gap-1 h-8 opacity-60">
                        {[40, 70, 45, 90, 65, 100].map((h, i) => (
                          <motion.div 
                            key={\`bar-\${activeTab}-\${i}\`}
                            initial={{ height: "10%" }}
                            animate={{ height: \`\${h}%\` }}
                            transition={{ duration: 0.8, delay: i * 0.1, type: "spring" }}
                            className="w-1.5 rounded-t-sm"
                            style={{ backgroundColor: tabContent[activeTab].accent }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Interactive tags - rendered as beautiful glass chips with light orange glow */}
                    <div className="flex flex-wrap gap-1.5 mt-4 relative">
                      <div className="absolute inset-0 bg-orange-500/5 blur-lg pointer-events-none rounded-full" />
                      {tabContent[activeTab].tags.map((tag) => (
                        <span 
                           key={tag} 
                           className="relative z-10 text-[10px] font-mono px-2.5 py-1 rounded-full bg-orange-500/[0.05] backdrop-blur-md border border-orange-500/25 text-orange-700 font-semibold tracking-wider hover:bg-orange-500/12 hover:border-orange-500/40 hover:shadow-[0_2px_10px_rgba(234,88,12,0.15)] transition-all duration-300 shadow-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Space Login Card (restored based on state hooks) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              id="space-login-card"
              className="relative w-full max-w-[400px] lg:mr-12 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/60 p-6 md:p-8 flex flex-col justify-between overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.7)] group transition-all duration-500 hover:border-orange-500/35 z-10 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.7)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center shadow-inner shadow-white/10">
                  <Lock className="w-5 h-5 text-zinc-100" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-zinc-900 tracking-tight">SPACE Access</h3>
                  <p className="text-xs text-zinc-500 font-medium">Secure authentication layer</p>
                </div>
              </div>

              {loginSuccessMessage ? (
                <div className="bg-emerald-50/50 backdrop-blur-sm border border-emerald-500/20 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center mb-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  </div>
                  <p className="text-sm font-semibold text-emerald-800">{loginSuccessMessage}</p>
                </div>
              ) : (
                <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4 relative z-10">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider pl-1">Identifier</label>
                    <input 
                      type="text" 
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-zinc-200/80 bg-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all font-mono" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider pl-1">Passkey</label>
                    <input 
                      type="password" 
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full text-sm px-4 py-3 rounded-xl border border-zinc-200/80 bg-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all font-mono" 
                    />
                  </div>
                  <div className="flex items-center justify-between mt-1 px-1">
                    <button type="button" onClick={() => setIsSignUpMode(!isSignUpMode)} className="text-[11px] font-medium text-orange-600 hover:text-orange-700 transition-colors">
                      {isSignUpMode ? "Have an account?" : "Request access"}
                    </button>
                    <button type="button" onClick={handleForgetPassword} className="text-[11px] font-medium text-zinc-500 hover:text-zinc-800 transition-colors">
                      Forgot passkey?
                    </button>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isLoggingIn}
                    className="w-full mt-2 bg-gradient-to-r from-zinc-800 to-zinc-950 text-white text-sm font-semibold py-3.5 rounded-xl hover:brightness-110 active:scale-[0.98] transition-all duration-300 shadow-md relative overflow-hidden flex justify-center items-center h-[52px]"
                  >
                    {isLoggingIn ? (
                      <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      isSignUpMode ? "Initialize Sequence" : "Authenticate"
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Our Partners */}
            <div className="flex flex-col items-end mt-4 z-30 opacity-70">
              <span className="text-zinc-600 font-sans text-[11px] uppercase tracking-widest mb-3 font-semibold">Verified Nodes</span>
              <div className="flex flex-wrap justify-end items-center gap-x-6 gap-y-3">
                <div className="flex items-center gap-1.5"><Layers className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-semibold text-sm">BookStore</span></div>
                <div className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-bold text-sm">zantic</span></div>
                <div className="flex items-center gap-1.5"><Globe className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-medium text-sm">Crona</span></div>
                <div className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-bold text-sm">Wager</span></div>
              </div>
            </div>
          </div>
        </div>`;

  const newMainSection = mainSection.substring(0, rightColTargetStart) + newRightCol;
  content = content.replace(mainSection, newMainSection);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Successfully replaced right column with original Core Synthesizer and Space Login");
} else {
  console.log("Target right column not found");
}

