const fs = require('fs');
const file = 'src/App.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Add Login import
content = content.replace(
  "import { \n  StartTab, RunningTasksTab, SettingsTab, EmailDbTab, LogsTab, ProfileTab \n} from './components/SecondaryTabs';",
  "import { \n  StartTab, RunningTasksTab, SettingsTab, EmailDbTab, LogsTab, ProfileTab \n} from './components/SecondaryTabs';\nimport Login from './components/Login';"
);

// 2. Add isAuthenticated state
content = content.replace(
  "export default function App() {\n  // Current active tab state\n  const [activeTab, setActiveTab] = useState<string>('dashboard');",
  "export default function App() {\n  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);\n  \n  // Current active tab state\n  const [activeTab, setActiveTab] = useState<string>('dashboard');"
);

// 3. Remove switch user functionality logic? Wait, the user still needs `handleSwitchUser` passed into Header although it won't be used by ProfileTab anymore since we will modify it. Let's just pass it for now or modify Header later.
// 4. Update the return block
const newReturn = `
  const handleLogin = (password: string) => {
    setIsAuthenticated(true);
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex bg-slate-100 text-slate-800 min-h-screen font-sans">
      
      {/* 1. Left Sidebar component */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentUser={currentUser}
        onLogout={handleLogout}
        onShowTour={handleShowTourManual}
      />`;

content = content.replace(
  "  return (\n    <div className=\"flex bg-slate-100 text-slate-800 min-h-screen font-sans\">\n      \n      {/* 1. Left Sidebar component */}\n      <Sidebar \n        activeTab={activeTab} \n        setActiveTab={setActiveTab} \n        currentUser={currentUser}\n        onLogout={() => alert('ออกจากระบบจำลองเรียบร้อยแล้ว')}\n        onShowTour={handleShowTourManual}\n      />",
  newReturn
);

fs.writeFileSync(file, content);
console.log("Updated App.tsx successfully!");
