const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const startIndex = content.indexOf('{/* Interactive Vector Topology Map */}');
const endString = 'MESH_ID: 0xFX-889 • GRID STATUS: {syncEnabled ? "LOCKED" : "FLOATING"}\n              </div>\n            </div>';
const endIndex = content.indexOf(endString, startIndex);

if (startIndex !== -1 && endIndex !== -1) {
  const newMapContainer = `{/* Interactive Hyper Realistic Satellite Map */}
            <div className="relative w-full h-[350px] md:h-[450px] border border-zinc-200/60 rounded-2xl bg-zinc-50 flex items-center justify-center overflow-hidden shadow-inner z-10">
              <MapContainer 
                center={[35, 10]} 
                zoom={2.5} 
                scrollWheelZoom={true} 
                style={{ height: '100%', width: '100%', zIndex: 10 }}
                zoomControl={true}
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
            </div>`;
            
  content = content.substring(0, startIndex) + newMapContainer + content.substring(endIndex + endString.length);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Map replaced successfully");
} else {
  console.log("Could not find boundaries", startIndex, endIndex);
}
