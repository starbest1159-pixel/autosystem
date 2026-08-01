const fs = require('fs');
let sidebar = fs.readFileSync('src/components/Sidebar.tsx', 'utf8');

// Add import 
sidebar = sidebar.replace(
  "import { \n  DashboardIcon, PlayIcon, ActivityIcon, FileIcon, SettingIcon, KeyIcon, InternetIcon, SecuredIcon, DataBaseIcon, DownloadIcon, UserIcon, UserAddIcon, LogoutIcon, UserCircleIcon\n} from 'tdesign-icons-react';",
  "import { \n  DashboardIcon, PlayIcon, ActivityIcon, FileIcon, SettingIcon, KeyIcon, InternetIcon, SecuredIcon, DataBaseIcon, DownloadIcon, UserIcon, UserAddIcon, LogoutIcon, UserCircleIcon, ChatIcon\n} from 'tdesign-icons-react';"
);

// Add mainNav item
sidebar = sidebar.replace(
  "    { id: 'running', label: 'งานที่กำลังทำ', icon: ActivityIcon },\n  ];",
  "    { id: 'running', label: 'งานที่กำลังทำ', icon: ActivityIcon },\n    { id: 'aitools', label: 'ผู้ช่วย AI (Gemini)', icon: ChatIcon },\n  ];"
);

fs.writeFileSync('src/components/Sidebar.tsx', sidebar);
console.log("Updated Sidebar.tsx");
