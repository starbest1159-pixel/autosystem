const fs = require('fs');
let sidebar = fs.readFileSync('src/components/Sidebar.tsx', 'utf8');

sidebar = sidebar.replace(
  "  DataBaseIcon, DownloadIcon, FileIcon, UserIcon, LogoutIcon, MailIcon, HelpCircleIcon\n} from 'tdesign-icons-react';",
  "  DataBaseIcon, DownloadIcon, FileIcon, UserIcon, LogoutIcon, MailIcon, HelpCircleIcon, ChatIcon\n} from 'tdesign-icons-react';"
);

fs.writeFileSync('src/components/Sidebar.tsx', sidebar);
