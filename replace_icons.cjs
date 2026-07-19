const fs = require('fs');
let content = fs.readFileSync('src/components/SecondaryTabs.tsx', 'utf8');

content = content.replace(/import \{[\s\S]*?\} from 'lucide-react';/, 
`import { 
  PlayIcon, ActivityIcon, SecuredIcon, KeyIcon, InternetIcon, DataBaseIcon, 
  DeleteIcon, SearchIcon, DownloadIcon, HelpCircleIcon, CheckIcon, StarIcon, UserIcon, RefreshIcon, LayersIcon,
  UserAddIcon, LogoutIcon, SettingIcon
} from 'tdesign-icons-react';`);

content = content.replace(/<Play/g, '<PlayIcon');
content = content.replace(/<Activity/g, '<ActivityIcon');
content = content.replace(/<ShieldAlert/g, '<SecuredIcon');
content = content.replace(/<Key/g, '<KeyIcon');
content = content.replace(/<Globe/g, '<InternetIcon');
content = content.replace(/<Database/g, '<DataBaseIcon');
content = content.replace(/<Trash2/g, '<DeleteIcon');
content = content.replace(/<Search/g, '<SearchIcon');
content = content.replace(/<Download/g, '<DownloadIcon');
content = content.replace(/<HelpCircle/g, '<HelpCircleIcon');
content = content.replace(/<Check/g, '<CheckIcon');
content = content.replace(/<Sparkles/g, '<StarIcon');
content = content.replace(/<UserPlus/g, '<UserAddIcon');
content = content.replace(/<User/g, '<UserIcon');
content = content.replace(/<RefreshCw/g, '<RefreshIcon');
content = content.replace(/<Layers/g, '<LayersIcon');
content = content.replace(/<LogOut/g, '<LogoutIcon');
content = content.replace(/<Sliders/g, '<SettingIcon');

fs.writeFileSync('src/components/SecondaryTabs.tsx', content);
