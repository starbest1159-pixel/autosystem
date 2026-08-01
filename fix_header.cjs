const fs = require('fs');
const file = 'src/components/Header.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace the Profile dropdown toggle block
const btnStr = `          <Tooltip content="สลับบัญชีผู้ใช้ (Switch User)">
            <button
              onClick={() => {
                setShowProfileDropdown(!showProfileDropdown);
                setShowNotifDropdown(false);
              }}
              className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 p-1.5 rounded-lg border border-slate-200 transition-all cursor-pointer shadow-sm"
            >
              <div className={\`w-7 h-7 rounded-full \${currentUser.avatarColor} flex items-center justify-center text-white font-bold text-xs shadow-sm\`}>
                {getInitials(currentUser.name)}
              </div>
              <span className="text-slate-700 text-xs font-semibold pr-1.5 hidden md:inline">
                {currentUser.name.split(' - ')[0]}
              </span>
            </button>
          </Tooltip>`;

const newBtnStr = `          <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200 shadow-sm">
            <div className={\`w-7 h-7 rounded-full \${currentUser.avatarColor} flex items-center justify-center text-white font-bold text-xs shadow-sm\`}>
              {getInitials(currentUser.name)}
            </div>
            <span className="text-slate-700 text-xs font-semibold pr-1.5 hidden md:inline">
              {currentUser.name.split(' - ')[0]}
            </span>
          </div>`;

content = content.replace(btnStr, newBtnStr);

// Remove the dropdown UI
const dropdownStart = '{showProfileDropdown && (';
const dropdownStartIdx = content.indexOf(dropdownStart);
if (dropdownStartIdx !== -1) {
  // It's the last dropdown in the file, we can just find the end of it
  const endIdx = content.indexOf('</div>\n      </div>\n    </div>', dropdownStartIdx);
  if (endIdx !== -1) {
    content = content.substring(0, dropdownStartIdx) + content.substring(endIdx);
  }
}

fs.writeFileSync(file, content);
console.log("Updated Header.tsx successfully!");
