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
console.log(`=== SITE AUDIT ACROSS ${files.length} HTML FILES ===\n`);

const caseStudies = files.filter(f => f.includes('case-study'));
console.log('--- CASE STUDIES AUDIT ---');
caseStudies.forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  const rel = path.relative('dist', f).replace(/\\/g, '/');
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '';
  const hasAppJs = html.includes('app.js');
  const hasPaleWhiteBug = html.includes('section pale') && html.includes('margin-bottom:24px;color:#fff');
  const hasQuoteCta = /request an itemized quotation|طلب عرض أسعار|طلب تسعير/i.test(html);
  const phones = [...new Set([...html.matchAll(/\+971[\s\d-]+/g)].map(m => m[0].trim()))];
  console.log({ rel, hasAppJs, hasPaleWhiteBug, hasQuoteCta, phones, title: title.slice(0, 65), h1: h1.slice(0, 55) });
});

console.log('\n--- NAV & NAP CONSISTENCY CHECK ---');
const navVariants = new Set();
const phoneVariants = new Set();
files.forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  const nav = (html.match(/<nav[^>]*>[\s\S]*?<\/nav>/) || [])[0];
  if (nav) navVariants.add(nav);
  const tels = [...html.matchAll(/tel:([^"']+)/g)].map(m => m[1]);
  tels.forEach(t => phoneVariants.add(t));
});
console.log('Distinct <nav> markups found:', navVariants.size);
[...navVariants].forEach((n, i) => console.log(`Nav [${i}]:`, n));
console.log('Distinct tel: links found:', [...phoneVariants]);
