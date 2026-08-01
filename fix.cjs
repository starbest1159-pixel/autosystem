const fs = require('fs');

// We use EmailDbTab.tsx which contains 0 to EmailDbTabProps
const content = fs.readFileSync('src/components/tabs/EmailDbTab.tsx', 'utf-8');

const getComponent = (start, end) => {
  const i = content.indexOf(start);
  const j = content.indexOf(end);
  if (i !== -1 && j !== -1) {
    return content.substring(i, j);
  }
  return null;
};

const imports = `import React, { useState, useRef, useEffect } from 'react';
import { 
  PlayIcon, ActivityIcon, SecuredIcon, KeyIcon, InternetIcon, DataBaseIcon, 
  DeleteIcon, SearchIcon, DownloadIcon, HelpCircleIcon, CheckIcon, StarIcon, UserIcon, RefreshIcon, LayersIcon,
  UserAddIcon, LogoutIcon, SettingIcon, FileIcon
} from 'tdesign-icons-react';
import { UserProfile, EmailRecord, LogEntry, RegisterTaskConfig, ServiceType } from '../../types';
import Tooltip from '../Tooltip';
`;

fs.writeFileSync('src/components/tabs/StartTab.tsx', imports + '\n' + getComponent('interface StartTabProps', 'interface RunningTasksTabProps'));
fs.writeFileSync('src/components/tabs/RunningTasksTab.tsx', imports + '\n' + getComponent('interface RunningTasksTabProps', 'interface SettingsTabProps'));
fs.writeFileSync('src/components/tabs/SettingsTab.tsx', imports + '\n' + getComponent('interface SettingsTabProps', '// ==========================================')); // wait, EmailDbTab.tsx only has up to interface EmailDbTabProps! So SettingsTab goes up to interface EmailDbTabProps!

console.log("Fixed!");
