const Icons = require("tdesign-icons-react");
const names = Object.keys(Icons);
console.log("Chevron:", names.filter(n => n.includes("Chevron")));
console.log("Close/X:", names.filter(n => n.includes("Close") || n.includes("Clear")));
