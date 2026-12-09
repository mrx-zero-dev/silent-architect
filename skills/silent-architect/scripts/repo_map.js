const fs = require('fs');
const path = require('path');

const IGNORE = new Set(['node_modules', '.git', 'dist', 'build', '.next', '.claude', 'coverage']);

function scanDir(dir, prefix = '') {
  let output = '';
  const items = fs.readdirSync(dir, { withFileTypes: true })
    .filter(item => !IGNORE.has(item.name) && !item.name.startsWith('.'));

  for (const item of items) {
    const fullPath = path.join(dir, item.name);
    if (item.isDirectory()) {
      output += `${prefix}📁 ${item.name}/\n` + scanDir(fullPath, prefix + '  ');
    } else if (/\.(js|jsx|ts|tsx|py|html|css|json)$/i.test(item.name)) {
      const content = fs.readFileSync(fullPath, 'utf8');
      const lines = content.split('\n').length;
      const defs = content.match(/(?:function|class|const|def|export\s+(?:default\s+)?(?:function|const|class))\s+([a-zA-Z0-9_]+)/g) || [];
      const summary = defs.slice(0, 6).map(d => d.replace(/export\s+(default\s+)?/, '')).join(', ');
      output += `${prefix}📄 ${item.name} (${lines}L)${summary ? ` -> [${summary}]` : ''}\n`;
    }
  }
  return output;
}

console.log('=== COMPRESSED REPO MAP ===\n' + scanDir(process.cwd()));
