const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('src/components/SecondaryTabs.tsx', 'utf-8');

const imports = `import React, { useState, useRef, useEffect } from 'react';
import { 
  PlayIcon, ActivityIcon, SecuredIcon, KeyIcon, InternetIcon, DataBaseIcon, 
  DeleteIcon, SearchIcon, DownloadIcon, HelpCircleIcon, CheckIcon, StarIcon, UserIcon, RefreshIcon, LayersIcon,
  UserAddIcon, LogoutIcon, SettingIcon, FileIcon
} from 'tdesign-icons-react';
import { UserProfile, EmailRecord, LogEntry, RegisterTaskConfig, ServiceType } from '../types';
import Tooltip from '../Tooltip';
`;

const components = [
  { name: 'StartTab', startStr: 'interface StartTabProps', endStr: '// ==========================================\n// 2. RUNNING TASKS TAB' },
  { name: 'RunningTasksTab', startStr: 'interface RunningTasksTabProps', endStr: '// ==========================================\n// 3. SETTINGS TAB' },
  { name: 'SettingsTab', startStr: 'interface SettingsTabProps', endStr: '// ==========================================\n// 4. EMAIL DB TAB' },
  { name: 'EmailDbTab', startStr: 'interface EmailDbTabProps', endStr: '// ==========================================\n// 5. LOGS TAB' },
  { name: 'LogsTab', startStr: 'interface LogsTabProps', endStr: '// ==========================================\n// 6. PROFILE TAB' },
  { name: 'ProfileTab', startStr: 'interface ProfileTabProps', endStr: null },
];

if (!fs.existsSync('src/components/tabs')) {
  fs.mkdirSync('src/components/tabs');
}

components.forEach((comp, i) => {
  let startIndex = content.indexOf(comp.startStr);
  let endIndex = comp.endStr ? content.indexOf(comp.endStr) : content.length;
  
  if (startIndex === -1) {
    console.error(`Could not find start for ${comp.name}`);
    return;
  }
  
  let compContent = content.substring(startIndex, endIndex);
  fs.writeFileSync(`src/components/tabs/${comp.name}.tsx`, imports + '\n' + compContent);
});

console.log("Split complete!");
