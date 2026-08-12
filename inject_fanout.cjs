const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

if (!content.includes("import { ImageFanOut }")) {
  content = content.replace(
    `import { Terminal, Shield, Cpu, Lock, Network, Hexagon, Zap, ArrowRight, Eye, Layers, Globe, Activity, ChevronDown } from "lucide-react";`,
    `import { Terminal, Shield, Cpu, Lock, Network, Hexagon, Zap, ArrowRight, Eye, Layers, Globe, Activity, ChevronDown } from "lucide-react";\nimport { ImageFanOut } from "./components/ImageFanOut";`
  );
}

const target = `{/* Large spacing grid with great horizontal and vertical gaps */}`;
const replacement = `{/* 3-Card Fan-Out Animation Showcase */}
        <ImageFanOut 
          images={[
            "/Adobe Express - file (1).png",
            "/Adobe Express - file.png",
            "/Untitled - 28 July 2026 at 17.23.02 (1).png"
          ]} 
        />
        
        {/* Large spacing grid with great horizontal and vertical gaps */}`;

content = content.replace(target, replacement);

fs.writeFileSync('src/App.tsx', content);
console.log("Injected ImageFanOut into App.tsx");
