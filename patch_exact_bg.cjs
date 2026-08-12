const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetGlowStart = content.indexOf('{/* Immersive radial glowing background elements for outstanding glass-morphism contrast */}');
const targetGlowEnd = content.indexOf('{/* --- HEADER / NAVBAR --- */}');

if (targetGlowStart !== -1 && targetGlowEnd !== -1) {
  const newGlows = `{/* Immersive radial glowing background elements for outstanding glass-morphism contrast */}
      {/* Base Space */}
      <div className="absolute inset-0 bg-[#080000] pointer-events-none select-none z-0" />
      
      {/* Top Left Dark Red Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vh] bg-[radial-gradient(circle_at_center,_#2b0200_0%,_transparent_70%)] pointer-events-none select-none z-0 opacity-90" />
      
      {/* Intense Center-Right Glow behind laptops */}
      <div className="absolute top-[0%] right-[-10%] w-[80vw] h-[100vh] bg-[radial-gradient(circle_at_center,_#ff3700_0%,_#c21800_40%,_#380200_70%,_transparent_85%)] pointer-events-none select-none z-0" />

      {/* The Ground Plane container */}
      <div className="absolute bottom-0 left-0 w-full h-[45vh] pointer-events-none select-none z-0">
        <div 
          className="absolute inset-0"
          style={{
            clipPath: 'polygon(0 60%, 100% 10%, 100% 100%, 0% 100%)',
            background: 'linear-gradient(to bottom, #d62400 0%, #4a0600 40%, #080000 100%)',
          }}
        />
        {/* Glow on the horizon */}
        <div 
          className="absolute inset-0 opacity-90"
          style={{
            clipPath: 'polygon(0 60%, 100% 10%, 100% 100%, 0% 100%)',
            background: 'radial-gradient(ellipse at 75% 10%, #ff4d00 0%, transparent 60%)',
          }}
        />
        {/* Crisp horizon line edge highlight */}
        <div 
          className="absolute inset-0"
          style={{
            clipPath: 'polygon(0 60%, 100% 10%, 100% 10.3%, 0 60.3%)',
            background: 'linear-gradient(to right, rgba(255,59,0,0.0) 0%, rgba(255,150,100,0.6) 75%, rgba(255,59,0,0.1) 100%)',
            boxShadow: '0 0 10px 2px rgba(255, 100, 50, 0.5)'
          }}
        />
      </div>

      {/* Noise overlay for texture */}
      <div className="absolute inset-0 opacity-[0.25] mix-blend-overlay pointer-events-none z-0" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />
      
      `;
  content = content.slice(0, targetGlowStart) + newGlows + content.slice(targetGlowEnd);
  fs.writeFileSync('src/App.tsx', content);
  console.log("Success");
} else {
  console.log("Not found");
}
