const fs = require('fs');
const file = 'src/components/tabs/ProfileTab.tsx';
let content = fs.readFileSync(file, 'utf8');

// Edit 1: imports
content = content.replace(
  `import { \n  SecuredIcon, SettingIcon, HelpCircleIcon, UserIcon, ActivityIcon, FileIcon\n} from 'tdesign-icons-react';`,
  `import { \n  SecuredIcon, SettingIcon, HelpCircleIcon, UserIcon, ActivityIcon, FileIcon, DownloadIcon\n} from 'tdesign-icons-react';`
);

// Edit 2: handleDownloadReport
const newFunc = `    onUpdateProfile(updated);
    setSaveStatus('บันทึกสำเร็จ');
    setTimeout(() => setSaveStatus(''), 2500);
  };

  const handleDownloadReport = () => {
    const report = {
      generatedAt: new Date().toISOString(),
      profile: currentUser,
      settings: {
        dbEngine,
        dbHost,
        passwordEncryption,
        maskPassword,
        webhookUrl,
        exportSchema
      }
    };
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", \`account_report_\${currentUser.id}.json\`);
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (`;

content = content.replace(
  `    onUpdateProfile(updated);\n    setSaveStatus('บันทึกสำเร็จ');\n    setTimeout(() => setSaveStatus(''), 2500);\n  };\n\n  return (`,
  newFunc
);

// Edit 3: button
const newButton = `          <button
            onClick={onShowTour}
            className="w-full mt-5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs py-2 rounded transition-all cursor-pointer border border-slate-700 text-center shadow-sm flex items-center justify-center gap-2"
          >
            <HelpCircleIcon size={14} /> เปิดคำแนะนำสอนใช้งานระบบ
          </button>
          
          <button
            onClick={handleDownloadReport}
            className="w-full mt-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2 rounded transition-all cursor-pointer border border-indigo-700 text-center shadow-sm flex items-center justify-center gap-2"
          >
            <DownloadIcon size={14} /> Export Account Report
          </button>
        </div>`;

content = content.replace(
  `          <button\n            onClick={onShowTour}\n            className="w-full mt-5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs py-2 rounded transition-all cursor-pointer border border-slate-700 text-center shadow-sm flex items-center justify-center gap-2"\n          >\n            <HelpCircleIcon size={14} /> เปิดคำแนะนำสอนใช้งานระบบ\n          </button>\n        </div>`,
  newButton
);

fs.writeFileSync(file, content);
console.log("Updated ProfileTab.tsx successfully!");
