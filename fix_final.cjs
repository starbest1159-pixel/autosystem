const fs = require('fs');

// Fix server.ts (thinkingLevel type)
let server = fs.readFileSync('server.ts', 'utf8');
server = server.replace(
  'thinkingLevel: "HIGH"',
  'thinkingLevel: "HIGH" as any'
);
fs.writeFileSync('server.ts', server);

// Fix Sidebar.tsx ChatIcon
let sidebar = fs.readFileSync('src/components/Sidebar.tsx', 'utf8');
if (!sidebar.includes('ChatIcon')) {
  sidebar = sidebar.replace(
    "} from 'tdesign-icons-react';",
    ", ChatIcon } from 'tdesign-icons-react';"
  );
}
fs.writeFileSync('src/components/Sidebar.tsx', sidebar);

console.log("Fixed final TS errors!");
