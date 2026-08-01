const fs = require('fs');
let file = fs.readFileSync('src/components/tabs/AiToolsTab.tsx', 'utf8');

file = file.replace(/\\`/g, '`');
file = file.replace(/\\\$/g, '$');

fs.writeFileSync('src/components/tabs/AiToolsTab.tsx', file);
console.log("Fixed backticks and dollar signs");
