const fs = require('fs');
let header = fs.readFileSync('src/components/Header.tsx', 'utf8');

const startStr = '{showProfileDropdown && (';
const startIdx = header.indexOf(startStr);
if (startIdx !== -1) {
  const endIdx = header.lastIndexOf('</div>');
  const prevEndIdx = header.lastIndexOf('</div>', endIdx - 1);
  const prevPrevEndIdx = header.lastIndexOf('</div>', prevEndIdx - 1);
  // Just chop everything from startStr to the end, then add back the closing tags.
  // Actually, wait, Header returns:
  // return (
  //   <div className="bg-white border-b border-slate-200 py-3 px-6 flex items-center justify-between shrink-0 z-10 shadow-sm relative">
  // ...
  //       <div className="relative">
  //         <Tooltip content="...">...
  header = header.substring(0, startIdx) + '        </div>\n      </div>\n    </div>\n  );\n}';
  fs.writeFileSync('src/components/Header.tsx', header);
  console.log("Fixed Header.tsx completely!");
}
