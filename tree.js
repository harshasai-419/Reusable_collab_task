const fs = require("fs");
const path = require("path");

const ignore = [
  "node_modules",
  "package.json",
  "package-lock.json",
  "yarn.lock",
  "dist",
  "build",
  ".git",
  "treee.js",
  "tree.js"

];

function printTree(dir, prefix = "") {
  const files = fs.readdirSync(dir);

  files.forEach((file, index) => {
    if (ignore.includes(file)) return;

    const fullPath = path.join(dir, file);
    const isLast = index === files.length - 1;

    console.log(prefix + (isLast ? "└── " : "├── ") + file);

    if (fs.statSync(fullPath).isDirectory()) {
      printTree(fullPath, prefix + (isLast ? "    " : "│   "));
    }
  });
}

printTree(".");