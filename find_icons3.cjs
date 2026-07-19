const Icons = require("tdesign-icons-react");
const names = Object.keys(Icons);
console.log("Check:", names.filter(n => n.includes("Check") && !n.includes("Circle")));
console.log("Sparkles/Star:", names.filter(n => n.includes("Star") || n.includes("Sparkle") || n.includes("Magic")));
console.log("Layers/Stack:", names.filter(n => n.includes("Layer") || n.includes("Stack")));
