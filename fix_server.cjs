const fs = require('fs');
let server = fs.readFileSync('server.ts', 'utf8');
server = server.replace(
  'thinkingConfig: {\n            thinkingBudget: 4096\n          }',
  'thinkingConfig: {\n            thinkingLevel: "HIGH"\n          }'
);
fs.writeFileSync('server.ts', server);
console.log("Fixed server.ts");
