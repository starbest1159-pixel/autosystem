const fs = require('fs');
let content = fs.readFileSync('src/components/Header.tsx', 'utf8');

const regex = /<div id="user-profile-header" className="relative">[\s\S]*?<\/Tooltip>/;
const replacement = `<div id="user-profile-header" className="relative">
          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200 shadow-sm">
            <div className={\`w-7 h-7 rounded-full \${currentUser.avatarColor} flex items-center justify-center text-white font-bold text-xs shadow-sm\`}>
              {getInitials(currentUser.name)}
            </div>
            <span className="text-slate-700 text-xs font-semibold pr-1.5 hidden md:inline">
              {currentUser.name.split(' - ')[0]}
            </span>
          </div>`;

content = content.replace(regex, replacement);

fs.writeFileSync('src/components/Header.tsx', content);
console.log("Fixed Header.tsx Tooltip and button block!");
