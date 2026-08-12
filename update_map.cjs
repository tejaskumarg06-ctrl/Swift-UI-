const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetStart = content.indexOf('{/* --- GLOBAL INFRASTRUCTURE MESH SECTION --- */}');
const targetEnd = content.indexOf('{/* --- SMART SECURE CARDS SECTION --- */}');

if (targetStart !== -1 && targetEnd !== -1) {
    const oldSection = content.substring(targetStart, targetEnd);
    
    const newSection = `      {/* --- GLOBAL INFRASTRUCTURE MESH SECTION --- */}
      <section id="global-mesh-section" className="relative w-full min-h-[100vh] border-y border-zinc-200/60 flex flex-col justify-start overflow-hidden bg-zinc-50 z-0">
        
        {/* Full Screen Map acting as background for this entire section */}
        <div className="absolute inset-0 z-0 h-full w-full pointer-events-auto">
          <MapContainer 
             center={[35, 10]} 
             zoom={3.5} 
             scrollWheelZoom={false} 
             style={{ height: '100%', width: '100%', zIndex: 0 }}
             zoomControl={false}
          >
            <TileLayer
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}"
              attribution='&copy; <a href="https://www.esri.com/">Esri</a>'
            />
            
            {/* Connection Lines */}
            {globalNodesList.map((node, i) => {
              const nextNode = globalNodesList[(i + 1) % globalNodesList.length];
              const isStandard = mapViewMode === "standard";
              
              let pathColor = isStandard
                ? (selectedNode === node.id || selectedNode === nextNode.id ? "#ea580c" : "#64748b")
                : getHeatmapColor(node.capacity);

              return (
                <Polyline 
                  key={\`poly-\${node.id}\`}
                  positions={[[node.lat, node.lng], [nextNode.lat, nextNode.lng]]}
                  color={pathColor}
                  weight={selectedNode === node.id || selectedNode === nextNode.id ? 2.5 : 1.5}
                  opacity={isStandard ? 0.7 : 0.9}
                  dashArray={syncEnabled ? "none" : "5, 5"}
                />
              );
            })}

            {/* Nodes / Training Centers */}
            {globalNodesList.map((node) => {
              const isSelected = selectedNode === node.id;
              const isStandard = mapViewMode === "standard";
              
              return (
                <Marker 
                  key={node.id} 
                  position={[node.lat, node.lng]}
                  icon={customAppleIcon}
                  eventHandlers={{
                    click: () => setSelectedNode(node.id),
                  }}
                >
                  <Popup className="rounded-xl overflow-hidden font-sans border-0 shadow-lg">
                    <div className="p-1">
                      <p className="font-semibold text-zinc-900 mb-1">{node.name} Training Center</p>
                      <p className="text-xs text-zinc-600 mb-2">{node.region}</p>
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-zinc-500">Capacity</span>
                        <span className={\`font-medium \${isStandard ? 'text-zinc-900' : 'text-orange-600'}\`}>{node.capacity}</span>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>

        {/* Ambient fade layer to make text readable at the top */}
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-white via-white/80 to-transparent pointer-events-none z-10" />
        {/* Ambient fade layer to make text readable at the bottom */}
        <div className="absolute bottom-0 inset-x-0 h-[400px] bg-gradient-to-t from-white/95 via-white/70 to-transparent pointer-events-none z-10" />

        {/* Floating Content Layer */}
        <div className="relative z-20 w-full h-full min-h-[100vh] flex flex-col pointer-events-none">
          
          {/* Top: Section Header */}
          <div className="w-full pt-20 pb-10 flex flex-col items-center pointer-events-auto">
            <div className="text-center max-w-3xl px-8 py-10 bg-white/60 backdrop-blur-xl rounded-[3rem] border border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,1)]">
              <span className="font-mono text-[11px] text-orange-600 uppercase tracking-widest font-bold block mb-3 drop-shadow-sm">
                Distributed Telemetry
              </span>
              <h2 className="text-zinc-900 font-sans text-3xl sm:text-4xl md:text-[45px] font-light tracking-tight leading-tight">
                Global Infrastructure Mesh
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xl mx-auto">
                Monitor state synchronization, transaction latencies, and threat-mapping protocols across our secure node coordinates.
              </p>
            </div>
          </div>

          {/* Spacer to push controls down */}
          <div className="flex-grow" />

          {/* Bottom Overlay Controls & Telemetry */}
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 pb-12 flex flex-col lg:flex-row gap-8 items-end justify-between pointer-events-auto">
            
            {/* Left: Intercontinental Links & Node Selectors */}
            <div className="flex flex-col gap-4 w-full max-w-lg">
              <div className="flex items-center justify-between bg-white/70 backdrop-blur-xl border border-white/80 px-6 py-4 rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] transition-all hover:bg-white/80">
                <span className="text-xs font-mono text-zinc-800 uppercase tracking-wider flex items-center gap-2 font-bold">
                  <Globe className="w-4 h-4 text-orange-500 animate-spin-slow" />
                  Intercontinental Links
                </span>
                <button 
                  onClick={() => setMapViewMode(prev => prev === "standard" ? "heatmap" : "standard")}
                  className="flex items-center gap-2 bg-white hover:bg-zinc-50 transition-colors px-3 py-1.5 rounded-full border border-zinc-200 shadow-sm"
                >
                  <div className={\`w-2 h-2 rounded-full \${mapViewMode === 'heatmap' ? 'bg-orange-500' : 'bg-zinc-300'}\`} />
                  <span className="text-[10px] font-mono text-zinc-600 uppercase font-semibold">Load Density</span>
                </button>
              </div>

              {/* Node Selectors */}
              <div className="bg-white/70 backdrop-blur-xl p-6 rounded-[2.5rem] border border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,1)] w-full">
                <span className="text-[10px] font-mono text-zinc-500 uppercase block mb-4 px-2 font-semibold">Active Nodes: {globalNodesList.length}</span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {globalNodesList.map((node) => {
                    const isSelected = selectedNode === node.id;
                    return (
                      <div key={node.id} className="relative group/chip">
                        <div className={\`absolute inset-0 bg-gradient-to-tr from-orange-500/25 via-amber-400/20 to-transparent blur-md rounded-xl pointer-events-none transition-opacity duration-300 \${isSelected ? "opacity-100" : "opacity-0 group-hover/chip:opacity-80"}\`} />
                        <button
                          onClick={() => setSelectedNode(node.id)}
                          className={\`relative z-10 w-full py-3 px-1 rounded-2xl font-mono text-[10px] text-center border transition-all duration-300 font-semibold cursor-pointer \${
                            isSelected 
                              ? "bg-zinc-900 border-orange-500/50 text-white shadow-md shadow-orange-500/10" 
                              : "bg-white/60 border-zinc-200/60 text-zinc-600 hover:bg-white hover:text-zinc-900 hover:border-zinc-300"
                          }\`}
                        >
                          {node.name.split(" ")[0]}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Telemetry Panel */}
            <div className="w-full max-w-[420px] relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-amber-500/20 blur-3xl rounded-full opacity-60 pointer-events-none" />
              {globalNodesList.filter(n => n.id === selectedNode).map((node) => {
                const currentPing = node.basePing + Math.round(latency * 0.4);
                const isOptimizing = nodeOptimizing === node.id;
                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full rounded-[2.5rem] bg-white/80 backdrop-blur-2xl border border-white/80 p-8 flex flex-col justify-between overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.08),inset_0_1px_1px_rgba(255,255,255,1)] relative z-10"
                  >
                    {/* Dynamic glow corner */}
                    <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-orange-500/10 blur-[35px]" />
                    
                    <div>
                      {/* Header */}
                      <div className="flex items-center justify-between border-b border-zinc-200/60 pb-5">
                        <div>
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest block font-bold">
                            Active Telemetry Node
                          </span>
                          <h4 className="font-sans text-2xl font-bold text-zinc-900 mt-1 tracking-tight">
                            {node.name}
                          </h4>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white border border-zinc-200 px-3 py-1.5 rounded-full shadow-sm">
                          <span className={\`w-2 h-2 rounded-full \${isOptimizing ? "bg-amber-400 animate-spin" : "bg-emerald-500 animate-pulse"}\`} />
                          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-700 font-semibold">
                            {isOptimizing ? "Syncing" : "Active"}
                          </span>
                        </div>
                      </div>

                      {/* Stats List */}
                      <div className="mt-6 flex flex-col gap-5">
                        
                        {/* Metric: Region */}
                        <div className="flex justify-between items-center border-b border-zinc-100 pb-3">
                          <span className="text-sm font-mono text-zinc-500">Region Scope</span>
                          <span className="text-sm text-zinc-900 font-semibold">{node.region}</span>
                        </div>

                        {/* Metric: Responsive Ping Delay */}
                        <div className="flex justify-between items-center border-b border-zinc-100 pb-3">
                          <span className="text-sm font-mono text-zinc-500 flex items-center gap-1.5">
                            <Network className="w-4 h-4 text-zinc-400" />
                            Dynamic Ping Delay
                          </span>
                          <span className="text-sm text-emerald-600 font-mono font-bold">
                            {currentPing} ms
                          </span>
                        </div>

                        {/* Metric: Hash Verification */}
                        <div className="flex justify-between items-center border-b border-zinc-100 pb-3">
                          <span className="text-sm font-mono text-zinc-500">Node Load</span>
                          <span className="text-sm text-zinc-900 font-mono font-bold">{node.capacity}</span>
                        </div>

                        {/* Metric: Security Ledger Key */}
                        <div className="flex flex-col gap-2 pt-2">
                          <span className="text-sm font-mono text-zinc-500">Dynamic SHA-256 Signature</span>
                          <span className="text-xs text-zinc-600 font-mono break-all bg-zinc-100/80 p-3 rounded-2xl border border-zinc-200/80 select-all">
                            {node.hash}
                            {latency % 2 === 0 ? "a4f" : "b7c"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-8 flex gap-3">
                      <button 
                        onClick={() => triggerNodeOptimization(node.id)}
                        disabled={isOptimizing}
                        className={\`flex-1 py-3.5 rounded-2xl font-sans font-medium text-sm transition-all duration-300 shadow-sm flex justify-center items-center \${
                          isOptimizing 
                            ? "bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200/60" 
                            : "bg-white border border-zinc-200 text-zinc-800 hover:bg-zinc-50 hover:border-zinc-300 hover:-translate-y-0.5"
                        }\`}
                      >
                        {isOptimizing ? "Re-routing..." : "Optimize Path"}
                      </button>
                      <button className="px-4 rounded-2xl bg-gradient-to-br from-zinc-800 to-zinc-950 text-white hover:brightness-110 transition-all duration-300 shadow-md hover:-translate-y-0.5 active:scale-95 flex items-center justify-center">
                        <Terminal className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
`;

    const newContent = content.substring(0, targetStart) + newSection + content.substring(targetEnd);
    fs.writeFileSync('src/App.tsx', newContent);
    console.log("Success");
} else {
    console.log("Could not find boundaries");
}
