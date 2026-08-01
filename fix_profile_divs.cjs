const fs = require('fs');
const file = 'src/components/tabs/ProfileTab.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  "          </button>\n        </div>\n\n        </div>\n      </div>\n\n      {/* RIGHT COLUMN: Profile settings & Database tenant policy */}",
  "          </button>\n        </div>\n      </div>\n\n      {/* RIGHT COLUMN: Profile settings & Database tenant policy */}"
);

fs.writeFileSync(file, content);
console.log("Fixed extra divs in ProfileTab.tsx");
