const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

// Import Ripple
if (!content.includes('import { Ripple }')) {
  content = content.replace('import { motion, AnimatePresence } from "motion/react";', 'import { motion, AnimatePresence } from "motion/react";\nimport { Ripple } from "./components/Ripple";');
}

// Add <Ripple /> to the endpoint selector buttons
// It is inside the motion.button at line ~1822
const cmdBtnRegex = /<motion\.button([\s\S]*?)>\s*\{\/\* Subtle delicate hover glow \*\/\}/g;
content = content.replace(cmdBtnRegex, '<motion.button$1>\n                    <Ripple color="rgba(0, 0, 0, 0.05)" />\n                    {/* Subtle delicate hover glow */}');

// Add <Ripple color="rgba(255, 255, 255, 0.3)" /> to the execute button
const execBtnRegex = /<button([^>]*?)disabled=\{isConsoleExecuting\}([^>]*?)>([\s\S]*?)<\/button>/g;
content = content.replace(execBtnRegex, '<motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}$1disabled={isConsoleExecuting}$2>\n                      <Ripple color="rgba(255, 255, 255, 0.3)" />$3</motion.button>');

fs.writeFileSync('src/App.tsx', content);
