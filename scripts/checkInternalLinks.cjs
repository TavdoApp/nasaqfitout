const fs = require('fs');
const path = require('path');

function walk(dir) {
  let res = [];
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) res = res.concat(walk(p));
    else if (f.endsWith('.html')) res.push(p);
  }
  return res;
}

const files = walk('dist');
const broken = [];

for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  const matches = [...html.matchAll(/(?:href|src)="(\/[^"#?]+)(?:[#?][^"]*)?"/g)];
  for (const m of matches) {
    const target = m[1];
    const clean = target.replace(/^\/+/, '');
    const asFile = path.join('dist', clean);
    const asIndex = path.join('dist', clean, 'index.html');
    if (!fs.existsSync(asFile) && !fs.existsSync(asIndex)) {
      broken.push({
        source: path.relative('dist', f).replace(/\\/g, '/'),
        brokenTarget: target
      });
    }
  }
}

console.log(`Checked ${files.length} HTML files.`);
console.log(`Total broken internal links/assets: ${broken.length}`);
if (broken.length) console.table(broken);
