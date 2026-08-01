const fs = require('fs');
const file = 'src/components/tabs/ProfileTab.tsx';
let content = fs.readFileSync(file, 'utf8');

// Remove the Multi-Account Switching block
const startIdx = content.indexOf('{/* Multi-Account Switching and Management */}');
if (startIdx !== -1) {
  // find the end of this block
  const endMarker = '</div>\n      </div>\n\n      {/* RIGHT COLUMN: Profile settings & Database tenant policy */}';
  const endIdx = content.indexOf(endMarker, startIdx);
  if (endIdx !== -1) {
    content = content.substring(0, startIdx) + content.substring(endIdx);
  }
}

fs.writeFileSync(file, content);
console.log("Updated ProfileTab.tsx successfully!");
