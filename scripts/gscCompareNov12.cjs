const fs = require('fs');
const https = require('https');
const crypto = require('crypto');

const creds = JSON.parse(fs.readFileSync('gsc-key.json', 'utf8'));
const b64 = s => Buffer.from(s).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');

function getJwt() {
  const now = Math.floor(Date.now() / 1000);
  const si = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' +
    b64(JSON.stringify({
      iss: creds.client_email,
      scope: 'https://www.googleapis.com/auth/webmasters.readonly',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now
    }));
  const sig = crypto.createSign('RSA-SHA256').update(si).sign(creds.private_key, 'base64')
    .replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
  return si + '.' + sig;
}

function req(host, path, method, headers, body) {
  return new Promise((res, rej) => {
    const r = https.request({ hostname: host, path, method, headers }, resp => {
      let d = '';
      resp.on('data', c => d += c);
      resp.on('end', () => { try { res(JSON.parse(d)); } catch { res(d); } });
    });
    r.on('error', rej);
    if (body) r.write(body);
    r.end();
  });
}

(async () => {
  const { access_token: tok } = await req('oauth2.googleapis.com', '/token', 'POST', {
    'Content-Type': 'application/x-www-form-urlencoded'
  }, new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion: getJwt()
  }).toString());

  const site = encodeURIComponent('sc-domain:nasaqfitout.ae');
  const q = body => req('www.googleapis.com', `/webmasters/v3/sites/${site}/searchAnalytics/query`, 'POST', {
    'Authorization': 'Bearer ' + tok,
    'Content-Type': 'application/json'
  }, JSON.stringify(body));

  // 1. Sitemap URLs with 0 impressions
  const p90 = await q({ startDate: '2026-08-31', endDate: '2026-11-29', dimensions: ['page'], dataState: 'all', rowLimit: 250 });
  const ranked90 = new Set((p90.rows || []).map(r => r.keys[0]));
  const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const zeroImpr90 = locs.filter(u => !ranked90.has(u));
  console.log(`\n=== 1. SITEMAP URLS WITH 0 IMPRESSIONS EVER (${zeroImpr90.length}/${locs.length}) ===`);
  zeroImpr90.forEach(u => console.log(' -', u.replace('https://nasaqfitout.ae', '')));

  // 2. Compare Oct 27-Nov 12 (17 days BEFORE report) vs Nov 13-Nov 29 (17 days SINCE report)
  const before = await q({ startDate: '2026-10-27', endDate: '2026-11-12', dimensions: ['page'], dataState: 'all', rowLimit: 100 });
  const after = await q({ startDate: '2026-11-13', endDate: '2026-11-29', dimensions: ['page'], dataState: 'all', rowLimit: 100 });

  const bTotal = await q({ startDate: '2026-10-27', endDate: '2026-11-12', dataState: 'all' });
  const aTotal = await q({ startDate: '2026-11-13', endDate: '2026-11-29', dataState: 'all' });

  console.log('\n=== 2. EQUAL 17-DAY COMPARISON (Oct 27-Nov 12 vs Nov 13-Nov 29) ===');
  console.log('Before (Oct 27 - Nov 12):', bTotal.rows[0]);
  console.log('Since  (Nov 13 - Nov 29):', aTotal.rows[0]);

  const bMap = Object.fromEntries((before.rows || []).map(r => [r.keys[0], r]));
  const aMap = Object.fromEntries((after.rows || []).map(r => [r.keys[0], r]));
  const allUrls = Array.from(new Set([...Object.keys(bMap), ...Object.keys(aMap)]));

  const pageDeltas = allUrls.map(u => {
    const b = bMap[u] || { impressions: 0, clicks: 0, position: 0 };
    const a = aMap[u] || { impressions: 0, clicks: 0, position: 0 };
    return {
      Page: u.replace('https://nasaqfitout.ae', ''),
      BeforeImpr: b.impressions,
      AfterImpr: a.impressions,
      ImprDiff: a.impressions - b.impressions,
      BeforePos: b.position ? b.position.toFixed(1) : '-',
      AfterPos: a.position ? a.position.toFixed(1) : '-',
      AfterClicks: a.clicks
    };
  }).sort((x, y) => Math.max(y.BeforeImpr, y.AfterImpr) - Math.max(x.BeforeImpr, x.AfterImpr));

  console.log('\n=== 3. TOP 30 PAGES DELTA (BEFORE vs SINCE NOV 12) ===');
  console.table(pageDeltas.slice(0, 30));

  // 3. Inspect "renovation cost" / "wainscoting" / "foyer" exact URLs and countries
  const costQ = await q({
    startDate: '2026-11-01',
    endDate: '2026-11-29',
    dimensions: ['query', 'page', 'country'],
    dimensionFilterGroups: [{ filters: [{ dimension: 'query', operator: 'contains', expression: 'renovation cost' }] }],
    dataState: 'all',
    rowLimit: 25
  });
  console.log('\n=== 4. ZERO-CLICK RENOVATION COST QUERIES ===');
  console.table((costQ.rows || []).map(r => ({
    Query: r.keys[0],
    Page: r.keys[1].replace('https://nasaqfitout.ae', ''),
    Country: r.keys[2],
    Clicks: r.clicks,
    Impr: r.impressions,
    Pos: r.position.toFixed(1)
  })));
})();
