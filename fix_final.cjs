const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const target = `                  <button 
                      onClick={() => {
                        if (isConsoleExecuting) return;
                        setIsConsoleExecuting(true);
                        setLogCounter(3);
                        // Simulate sequential output
                        let execDuration = 0;
                        setTimeout(() => {
                          setConsoleLogs([
                            { id: 1, text: \`INIT Xcode Developer Tools v15.2 [PID \${Math.floor(Math.random() * 90000)}]\`, timestamp: "00:00.00", type: "info" }
                          ]);
                        }, 300);
                        setTimeout(() => {
                          setConsoleLogs(prev => [...prev, { id: 2, text: \`Connecting to \${xcodeCommands[selectedCommand].endpoint}...\`, timestamp: "00:00.84", type: "info" }]);
                        }, 900);
                        setTimeout(() => {
                          setConsoleLogs(prev => [...prev, { id: 3, text: "Authenticating developer signature... VALID", timestamp: "00:01.21", type: "success" }]);
                        }, 1800);
                        
                        setTimeout(() => {
                          const requestBody = JSON.stringify(
                            xcodeCommands[selectedCommand].requestBody(synapticDensity, isGridSync),
                            null,
                            2
                          );
                          setConsoleLogs(prev => [...prev, 
                            { id: 4, text: "Sending build instructions:", timestamp: "00:02.05", type: "info" },
                            { id: 5, text: requestBody, timestamp: "00:02.10", type: "code" }
                          ]);
                        }, 2700);

                        setTimeout(() => {
                          setConsoleLogs(prev => [...prev, { id: 6, text: "Compiling Swift/Objective-C frameworks...", timestamp: "00:03.55", type: "warning" }]);
                        }, 4000);

                        setTimeout(() => {
                          const responseBody = JSON.stringify(
                            xcodeCommands[selectedCommand].response(latencyMs, synapticDensity, isGridSync, activeTab),
                            null,
                            2
                          );
                          setConsoleLogs(prev => [...prev, 
                            { id: 7, text: "SUCCESS: Environment ready.", timestamp: "00:05.12", type: "success" },
                            { id: 8, text: responseBody, timestamp: "00:05.15", type: "code" }
                          ]);
                          setIsConsoleExecuting(false);
                        }, 6000);

                        execDuration = 6000;
                        
                        // Fake rolling logs
                        const interval = setInterval(() => {
                          setConsoleLogs(prev => {
                            if (!isConsoleExecuting || prev.length > 25) {
                              clearInterval(interval);
                              return prev;
                            }
                            return [...prev, {
                              id: Math.random(),
                              text: \`Tracing runtime memory block 0x\${Math.floor(Math.random()*16777215).toString(16).toUpperCase()}...\`,
                              timestamp: \`00:0\${Math.floor(Math.random()*6)}.\${Math.floor(Math.random()*99)}\`,
                              type: "info"
                            }];
                          });
                        }, 400);

                        setTimeout(() => {
                          clearInterval(interval);
                        }, execDuration);
                      }}
                    disabled={isConsoleExecuting}
                    className="bg-blue-600 text-white font-medium py-2.5 px-6 rounded-full transition-all duration-200 text-[13px] tracking-wide shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)] hover:shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
                  >
                    {isConsoleExecuting ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-600" />
                        <span className="text-blue-700">Resolving Shards...</span>
                      </>
                    ) : (
                      <>
                        <Terminal className="w-3.5 h-3.5 text-white" />
                        <span>Execute \`{selectedCommand}\`</span>
                      </>
                    )}
                    </motion.button>`;

// wait, the actual text in the file has `<button` not `<button ` maybe?
// I will just replace from `<button \n                      onClick={() => {` to `</motion.button>` 
// using regex that finds the execute block.
