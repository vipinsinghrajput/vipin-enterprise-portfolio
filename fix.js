const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes("import { CommonModule } from '@angular/core';")) {
        content = content.replace("import { CommonModule } from '@angular/core';", "import { CommonModule } from '@angular/common';");
        fs.writeFileSync(fullPath, content);
      }
    }
  }
}

replaceInDir('./src/app');
console.log('Fixed CommonModule imports.');
