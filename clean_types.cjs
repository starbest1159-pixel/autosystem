const fs = require('fs');

// Clean Header.tsx
let header = fs.readFileSync('src/components/Header.tsx', 'utf8');
header = header.replace(/  userProfiles: UserProfile\[\];\n  onSwitchUser: \(userId: string\) => void;\n/, '');
header = header.replace(/  userProfiles,\n  onSwitchUser,\n/, '');
fs.writeFileSync('src/components/Header.tsx', header);

// Clean App.tsx
let app = fs.readFileSync('src/App.tsx', 'utf8');
app = app.replace(/          userProfiles=\{userProfiles\}\n          onSwitchUser=\{handleSwitchUser\}\n/g, '');
fs.writeFileSync('src/App.tsx', app);

// Clean ProfileTab.tsx
let profile = fs.readFileSync('src/components/tabs/ProfileTab.tsx', 'utf8');
profile = profile.replace(/  userProfiles: UserProfile\[\];\n  onSwitchUser: \(userId: string\) => void;\n/, '');
profile = profile.replace(/  userProfiles, \n  onSwitchUser, \n/, '');
fs.writeFileSync('src/components/tabs/ProfileTab.tsx', profile);

console.log("Types cleaned up successfully!");
