const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Add Leaflet imports
if (!content.includes('react-leaflet')) {
  content = content.replace(
    'import { ArrowRight',
    "import 'leaflet/dist/leaflet.css';\nimport { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';\nimport L from 'leaflet';\nimport { ArrowRight"
  );
}

// Update GlobalNode interface
content = content.replace(
  'locationCoords: { x: number; y: number };',
  'locationCoords: { x: number; y: number };\n  lat: number;\n  lng: number;'
);

// Update globalNodesList
const newNodes = `const globalNodesList: GlobalNode[] = [
  { id: "us", name: "United States", region: "North America", basePing: 42, capacity: "85%", status: "Active", locationCoords: { x: 45, y: 70 }, lat: 37.0902, lng: -95.7129 },
  { id: "canada", name: "Canada", region: "North America", basePing: 35, capacity: "45%", status: "Active", locationCoords: { x: 42, y: 45 }, lat: 56.1304, lng: -106.3468 },
  { id: "uk", name: "United Kingdom", region: "Europe", basePing: 12, capacity: "65%", status: "Active", locationCoords: { x: 95, y: 50 }, lat: 55.3781, lng: -3.4360 },
  { id: "germany", name: "Germany", region: "Europe", basePing: 15, capacity: "92%", status: "Active", locationCoords: { x: 105, y: 55 }, lat: 51.1657, lng: 10.4515 },
  { id: "india", name: "India", region: "Asia (South)", basePing: 65, capacity: "78%", status: "Optimized", locationCoords: { x: 145, y: 85 }, lat: 20.5937, lng: 78.9629 },
  { id: "china", name: "China", region: "Asia (East)", basePing: 72, capacity: "95%", status: "Active", locationCoords: { x: 165, y: 70 }, lat: 35.8617, lng: 104.1954 },
  { id: "japan", name: "Japan", region: "Asia (East)", basePing: 85, capacity: "32%", status: "Active", locationCoords: { x: 190, y: 65 }, lat: 36.2048, lng: 138.2529 },
  { id: "singapore", name: "Singapore", region: "Asia (Southeast)", basePing: 50, capacity: "99%", status: "Synchronizing", locationCoords: { x: 160, y: 110 }, lat: 1.3521, lng: 103.8198 }
];`;

content = content.replace(/const globalNodesList: GlobalNode\[\] = \[\s*\{ id: "us"[\s\S]*?\];/, newNodes);

fs.writeFileSync('src/App.tsx', content);
console.log("Done updating imports and data");
