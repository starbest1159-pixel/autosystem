const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const targetHandler = `  const handleDeleteRecord = (id: string) => {
    setRecords(prev => {
      const updated = prev.filter(r => r.id !== id);
      localStorage.setItem(\`automail_records_\${currentUserId}\`, JSON.stringify(updated));
      return updated;
    });
  };`;

const newHandler = `  const handleDeleteRecord = (id: string) => {
    setRecords(prev => {
      const updated = prev.filter(r => r.id !== id);
      localStorage.setItem(\`automail_records_\${currentUserId}\`, JSON.stringify(updated));
      return updated;
    });
  };

  const handleImportAccountsFromAi = (newRecords: EmailRecord[]) => {
    setRecords(prev => {
      const updated = [...newRecords, ...prev];
      localStorage.setItem(\`automail_records_\${currentUserId}\`, JSON.stringify(updated));
      return updated;
    });
    setLogs(prev => [
      {
        id: \`log_ai_\${Date.now()}\`,
        timestamp: new Date().toLocaleTimeString(),
        message: \`[Gemini AI] นำเข้าชุดข้อมูลบัญชีสร้างใหม่จำนวน \${newRecords.length} รายการเข้าสู่ฐานข้อมูลเรียบร้อย\`,
        type: 'success',
        userId: currentUserId
      },
      ...prev
    ]);
  };`;

content = content.replace(targetHandler, newHandler);

const targetRender = `{activeTab === 'aitools' && (
            <AiToolsTab />
          )}`;

const newRender = `{activeTab === 'aitools' && (
            <AiToolsTab 
              logs={logs} 
              onImportAccounts={handleImportAccountsFromAi} 
            />
          )}`;

content = content.replace(targetRender, newRender);

fs.writeFileSync('src/App.tsx', content);
console.log('App.tsx updated successfully');
