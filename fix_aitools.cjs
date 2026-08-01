const fs = require('fs');
let file = fs.readFileSync('src/components/tabs/AiToolsTab.tsx', 'utf8');

file = file.replace(/LightingIcon/g, 'LightbulbIcon');
file = file.replace(/PhotoIcon/g, 'ImageIcon');

fs.writeFileSync('src/components/tabs/AiToolsTab.tsx', file);
console.log("Fixed AiToolsTab icons!");
