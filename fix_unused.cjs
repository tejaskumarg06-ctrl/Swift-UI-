const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(/const \[activeTab, setActiveTab\] = useState<CoreTab>\("orchestration"\);/g, '');
content = content.replace(/type CoreTab = "orchestration" \| "compute" \| "edge";/g, '');
content = content.replace(/const tabContent: Record<CoreTab, any> = {[\s\S]*?};/g, '');

fs.writeFileSync('src/App.tsx', content);
console.log("Cleaned up unused state.");
