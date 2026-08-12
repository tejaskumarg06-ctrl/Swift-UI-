const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Rename 'Core Synthesizer' to 'Neural Fusion Core' in state and strings
content = content.replace(/Core Synthesizer/g, 'Neural Fusion Core');

// Replace the right column completely and move the two cards out of it.
const rightColStart = content.indexOf('<div className="flex-1 w-full flex flex-col justify-center items-end relative min-h-[500px]');
const mainEnd = content.indexOf('</main>');

if (rightColStart !== -1 && mainEnd !== -1) {
    
    // We will replace the whole right col with just the partners part
    const newRightCol = `          <div className="flex-1 w-full flex flex-col justify-center items-end relative min-h-[500px] gap-8 mt-12 lg:mt-0">
            {/* Ambient light orange glow */}
            <div className="absolute inset-x-0 -inset-y-12 bg-gradient-to-tr from-orange-500/15 via-amber-400/10 to-transparent blur-3xl rounded-[50px] pointer-events-none select-none" />

            {/* Our Partners */}
            <div className="flex flex-col items-end mt-auto z-30 opacity-70">
              <span className="text-zinc-600 font-sans text-[11px] uppercase tracking-widest mb-3 font-semibold">Verified Nodes</span>
              <div className="flex flex-wrap justify-end items-center gap-x-6 gap-y-3">
                <div className="flex items-center gap-1.5"><Layers className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-semibold text-sm">BookStore</span></div>
                <div className="flex items-center gap-1.5"><Zap className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-bold text-sm">zantic</span></div>
                <div className="flex items-center gap-1.5"><Globe className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-medium text-sm">Crona</span></div>
                <div className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-zinc-800" /><span className="text-zinc-800 font-bold text-sm">Wager</span></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* --- EXTRACTED EXPANDED CARDS --- */}
      <section className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 py-12 flex flex-col items-center gap-16">
        
        {/* Neural Fusion Core Card (Expanded) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          id="explore-core-card"
          className="relative w-full max-w-4xl rounded-[2.5rem] bg-white/10 backdrop-blur-xl border border-white/60 p-8 md:p-12 flex flex-col overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.7)] group transition-all duration-500 hover:border-orange-500/35 z-20 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.7)]"
        >
          {/* Dynamic Animated Gradient Background - specific to selected tab */}
          <div 
            className={\`absolute inset-0 bg-gradient-to-br \${tabContent[activeTab].color} opacity-[0.03] transition-colors duration-1000\`}
          />

          {/* Decorative Tech Rings / Background details */}
          <div className="absolute -top-[120px] -right-[120px] w-[400px] h-[400px] border border-orange-500/10 rounded-full flex items-center justify-center opacity-30 group-hover:scale-105 transition-transform duration-1000 pointer-events-none select-none">
             <div className="w-[300px] h-[300px] border border-amber-500/15 rounded-full border-dashed" />
          </div>

          {/* Header section with active tabs */}
          <div className="flex flex-col gap-8 relative z-10">
            <div className="flex items-center justify-between">
              {/* Real-time Status Indicator */}
              <div className="flex items-center gap-2 bg-orange-50/50 backdrop-blur-sm border border-orange-500/20 px-3 py-1.5 rounded-full w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
                <span className="text-[11px] uppercase font-mono tracking-wider font-semibold text-orange-700">Live Orchestration</span>
              </div>

              {/* Core Synthesizer Identifier */}
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-orange-500" />
                <span className="font-mono text-sm uppercase tracking-widest text-zinc-500">Neural Fusion Core v4.8</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-10 items-start md:items-center justify-between">
              {/* Tab Navigation Menu */}
              <div className="flex bg-zinc-100/70 backdrop-blur-sm p-1.5 rounded-2xl w-fit border border-zinc-200/50 shadow-inner">
                {(Object.keys(tabContent) as CoreTab[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={\`px-6 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all duration-300 relative \${
                      activeTab === tab 
                        ? "text-orange-700 bg-white shadow-sm" 
                        : "text-zinc-500 hover:text-zinc-700 hover:bg-zinc-200/30"
                    }\`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div 
                        layoutId="activeTabIndicator" 
                        className="absolute inset-0 border border-orange-500/20 rounded-xl pointer-events-none" 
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
                className="flex flex-col gap-3 flex-1"
              >
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl sm:text-3xl font-bold text-zinc-800 tracking-tight">
                    {tabContent[activeTab].title}
                  </h3>
                  <motion.div 
                    key={\`pulse-\${activeTab}\`}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-2 h-2 rounded-full shadow-sm"
                    style={{ backgroundColor: tabContent[activeTab].accent }}
                  />
                </div>
                <p className="text-base text-zinc-500 leading-relaxed max-w-lg">
                  {tabContent[activeTab].subtitle}
                </p>
              </motion.div>
            </div>

            <div className="flex flex-col md:flex-row gap-6 mt-4 w-full">
              {/* Performance Metric Visualizer */}
              <div className="flex items-end justify-between bg-white/40 p-5 rounded-2xl border border-zinc-200/40 flex-1">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-500">{tabContent[activeTab].metricName}</span>
                  <span className="text-3xl font-bold font-mono tracking-tight text-zinc-800">{tabContent[activeTab].metricValue}</span>
                </div>
                
                {/* Abstract mini line-chart visualizer */}
                <div className="flex items-end gap-1.5 h-12 opacity-60">
                  {[40, 70, 45, 90, 65, 100].map((h, i) => (
                    <motion.div 
                      key={\`bar-\${activeTab}-\${i}\`}
                      initial={{ height: "10%" }}
                      animate={{ height: \`\${h}%\` }}
                      transition={{ duration: 0.8, delay: i * 0.1, type: "spring" }}
                      className="w-2 rounded-t-sm"
                      style={{ backgroundColor: tabContent[activeTab].accent }}
                    />
                  ))}
                </div>
              </div>

              {/* Interactive tags */}
              <div className="flex flex-wrap gap-2 relative items-center justify-center bg-white/30 p-5 rounded-2xl border border-zinc-200/40 flex-1">
                <div className="absolute inset-0 bg-orange-500/5 blur-lg pointer-events-none rounded-full" />
                {tabContent[activeTab].tags.map((tag) => (
                  <span 
                     key={tag} 
                     className="relative z-10 text-xs font-mono px-4 py-2 rounded-full bg-orange-500/[0.05] backdrop-blur-md border border-orange-500/25 text-orange-700 font-semibold tracking-wider hover:bg-orange-500/12 hover:border-orange-500/40 hover:shadow-[0_2px_10px_rgba(234,88,12,0.15)] transition-all duration-300 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Space Login Card (Expanded) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          id="space-login-card"
          className="relative w-full max-w-4xl rounded-[2.5rem] bg-white/10 backdrop-blur-xl border border-white/60 p-8 md:p-12 flex flex-col overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.7)] group transition-all duration-500 hover:border-orange-500/35 z-10 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,0.7)]"
        >
          <div className="flex flex-col md:flex-row gap-12 items-center w-full">
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center shadow-inner shadow-white/10">
                  <Lock className="w-7 h-7 text-zinc-100" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-zinc-900 tracking-tight">SPACE Access</h3>
                  <p className="text-sm text-zinc-500 font-medium mt-1">Secure authentication layer via neural network</p>
                </div>
              </div>
              <p className="text-zinc-600 leading-relaxed text-sm max-w-md hidden md:block">
                Enter your secure identifier and passkey to connect to the SPACE network. This establishes a highly encrypted, zero-trust tunnel directly to the nearest orchestration node.
              </p>
            </div>

            <div className="flex-1 w-full max-w-md">
              {loginSuccessMessage ? (
                <div className="bg-emerald-50/50 backdrop-blur-sm border border-emerald-500/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4 h-full">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center mb-2">
                    <span className="w-4 h-4 rounded-full bg-emerald-500 animate-pulse"></span>
                  </div>
                  <p className="text-lg font-semibold text-emerald-800">{loginSuccessMessage}</p>
                </div>
              ) : (
                <form onSubmit={handleLoginSubmit} className="flex flex-col gap-5 relative z-10">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-600 uppercase tracking-wider pl-1">Identifier</label>
                    <input 
                      type="text" 
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full text-base px-5 py-4 rounded-2xl border border-zinc-200/80 bg-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all font-mono" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-zinc-600 uppercase tracking-wider pl-1">Passkey</label>
                    <input 
                      type="password" 
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full text-base px-5 py-4 rounded-2xl border border-zinc-200/80 bg-white/60 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 transition-all font-mono" 
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2 px-2">
                    <button type="button" onClick={() => setIsSignUpMode(!isSignUpMode)} className="text-xs font-medium text-orange-600 hover:text-orange-700 transition-colors">
                      {isSignUpMode ? "Have an account?" : "Request access"}
                    </button>
                    <button type="button" onClick={handleForgetPassword} className="text-xs font-medium text-zinc-500 hover:text-zinc-800 transition-colors">
                      Forgot passkey?
                    </button>
                  </div>
                  <button 
                    type="submit" 
                    disabled={isLoggingIn}
                    className="w-full mt-4 bg-gradient-to-r from-zinc-800 to-zinc-950 text-white text-base font-semibold py-4 rounded-2xl hover:brightness-110 active:scale-[0.98] transition-all duration-300 shadow-lg relative overflow-hidden flex justify-center items-center h-[60px]"
                  >
                    {isLoggingIn ? (
                      <span className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></span>
                    ) : (
                      isSignUpMode ? "Initialize Sequence" : "Authenticate"
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </section>`;

    const newContent = content.substring(0, rightColStart) + newRightCol + content.substring(mainEnd + 7);
    fs.writeFileSync('src/App.tsx', newContent);
    console.log("Success");
} else {
    console.log("Could not find boundaries");
}
