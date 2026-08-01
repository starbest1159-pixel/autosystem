const fs = require('fs');
let app = fs.readFileSync('src/App.tsx', 'utf8');

app = app.replace(
  "import { \n  StartTab, RunningTasksTab, SettingsTab, EmailDbTab, LogsTab, ProfileTab \n} from './components/SecondaryTabs';",
  "import { \n  StartTab, RunningTasksTab, SettingsTab, EmailDbTab, LogsTab, ProfileTab \n} from './components/SecondaryTabs';\nimport AiToolsTab from './components/tabs/AiToolsTab';"
);

const oldCode = `          {activeTab === 'profile' && (
            <ProfileTab 
              currentUser={currentUser}
              onUpdateProfile={handleUpdateProfile}
              onAddProfile={handleAddProfile}
              onRemoveProfile={handleRemoveProfile}
              onShowTour={handleShowTourManual}
            />
          )}

          {activeTab === 'manual' && (`;

const newCode = `          {activeTab === 'profile' && (
            <ProfileTab 
              currentUser={currentUser}
              onUpdateProfile={handleUpdateProfile}
              onAddProfile={handleAddProfile}
              onRemoveProfile={handleRemoveProfile}
              onShowTour={handleShowTourManual}
            />
          )}
          
          {activeTab === 'aitools' && (
            <AiToolsTab />
          )}

          {activeTab === 'manual' && (`;

app = app.replace(oldCode, newCode);

fs.writeFileSync('src/App.tsx', app);
console.log("Updated App.tsx to include AiToolsTab");
