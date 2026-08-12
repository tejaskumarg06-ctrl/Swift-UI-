const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Replace sandboxCommands
const oldSandboxCommandsRegex = /const sandboxCommands = \{[\s\S]*?SYNC_LEDGER[\s\S]*?\}\s*\};/g;

const xcodeCommands = `const xcodeCommands = {
  SIMULATOR_DEBUG: {
    endpoint: "XCODE /run/simulator",
    description: "Launch iOS/macOS simulators for real-time application testing and debugging.",
    requestBody: (density) => ({
      device: "iPhone 15 Pro",
      os_version: "iOS 17.2",
      debug_mode: true,
      performance_profile: \`\${density}%\`
    }),
    response: (lat, den, sync, tab) => ({
      status: "running",
      device_booted: true,
      simulator_pid: 89432,
      memory_usage: \`\${den}MB\`,
      boot_time_ms: Math.round(lat * 0.8),
      interface_mode: "light",
      debugger_attached: true
    })
  },
  INTERFACE_BUILDER: {
    endpoint: "XCODE /build/interface",
    description: "Compile and render storyboard/SwiftUI interfaces dynamically.",
    requestBody: (density, sync) => ({
      framework: sync ? "SwiftUI" : "UIKit",
      live_preview: true,
      auto_layout: true
    }),
    response: (lat) => ({
      status: "compiled",
      view_hierarchy: "optimized",
      render_time_ms: lat,
      warnings: 0,
      constraints_satisfied: true
    })
  },
  LLDB_DEBUGGER: {
    endpoint: "XCODE /debug/lldb",
    description: "Advanced LLDB debugging to step through execution loops and inspect memory.",
    requestBody: () => ({
      attach_process: true,
      break_points: ["AppMain.swift:42", "View+Extensions.swift:18"],
      watch_variables: true
    }),
    response: (lat) => ({
      status: "attached",
      session_id: "lldb_sess_9x",
      active_threads: 4,
      connection_latency_ms: Math.round(lat * 0.4),
      memory_safe: true
    })
  },
  CORE_DATA_SYNC: {
    endpoint: "XCODE /coredata/sync",
    description: "Seamless state management and local database synchronization.",
    requestBody: () => ({
      schema_version: "v4",
      persistent_store: "sqlite",
      cloudkit_enabled: true
    }),
    response: (lat, den) => ({
      status: "synchronized",
      records_fetched: den * 12,
      store_integrity: "verified",
      sync_latency_ms: lat,
      cloudkit_status: "active"
    })
  }
};`;

// Note: I have to find the exact sandboxCommands definition in the file to replace it safely.
// Let's just find the start of sandboxCommands and the end of it.
const sandboxStart = content.indexOf('const sandboxCommands = {');
let sandboxEnd = content.indexOf('};', sandboxStart);
// Actually, '};' might match inside the object. Let's find the specific end.
// We know the last command is EXECUTE_SWEEP and ends with `})` then `  }` then `};`
sandboxEnd = content.indexOf('  }\n};', sandboxStart);
if (sandboxEnd !== -1) {
    content = content.substring(0, sandboxStart) + xcodeCommands + content.substring(sandboxEnd + 6);
}

// Replace references to sandboxCommands with xcodeCommands
content = content.replace(/sandboxCommands/g, 'xcodeCommands');
// Replace "INIT_SYNAPSE" | "SYNC_LEDGER" ... with the new ones
content = content.replace(/"INIT_SYNAPSE" \| "SYNC_LEDGER" \| "FETCH_METRICS" \| "EXECUTE_SWEEP"/g, '"SIMULATOR_DEBUG" | "INTERFACE_BUILDER" | "LLDB_DEBUGGER" | "CORE_DATA_SYNC"');
content = content.replace(/setSelectedCommand\("INIT_SYNAPSE"\)/g, 'setSelectedCommand("SIMULATOR_DEBUG")');
// I also need to change the default state
content = content.replace(/useState<"INIT_SYNAPSE"[^>]+>\("INIT_SYNAPSE"\)/g, 'useState<"SIMULATOR_DEBUG" | "INTERFACE_BUILDER" | "LLDB_DEBUGGER" | "CORE_DATA_SYNC">("SIMULATOR_DEBUG")');

// Replace Sovereign Developer Sandbox text
content = content.replace(/Sovereign Developer Sandbox/g, 'Xcode Developer');
content = content.replace(/SOVEREIGN DEVELOPER SANDBOX SECTION/g, 'XCODE DEVELOPER SECTION');
content = content.replace(/developer-sandbox-section/g, 'xcode-developer-section');
content = content.replace(/API Playground/g, 'Development Tools');
content = content.replace(/Test and interface with our decentralized node protocols directly from this live terminal/g, 'Test and interface with advanced IDE capabilities directly from this live terminal');

fs.writeFileSync('src/App.tsx', content);
console.log("Xcode section replaced.");
