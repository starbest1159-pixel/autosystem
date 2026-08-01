const fs = require('fs');
let content = fs.readFileSync('src/components/Header.tsx', 'utf8');

// Replace the very last </div> with </header>
const lastDiv = content.lastIndexOf('</div>');
content = content.substring(0, lastDiv) + '</header>' + content.substring(lastDiv + 6);

fs.writeFileSync('src/components/Header.tsx', content);
