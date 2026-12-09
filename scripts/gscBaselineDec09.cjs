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

function fmt(n) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().split('T')[0];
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

  const end = fmt(0);
  const start28 = fmt(28);
  const start10 = fmt(10); // Nov 29 -> Dec 9

  console.log(`=== DEC 9 BASELINE SNAPSHOT (${start28} to ${end}) ===\n`);

  const totals28 = await q({ startDate: start28, endDate: end, dataState: 'all' });
  const totals10 = await q({ startDate: start10, endDate: end, dataState: 'all' });
  console.log('Overall Last 28d:', (totals28.rows || [])[0]);
  console.log('Since Nov 29 Deploy (Last 10d):', (totals10.rows || [])[0]);

  const targetPages = [
    'https://nasaqfitout.ae/',
    'https://nasaqfitout.ae/ar/',
    'https://nasaqfitout.ae/services/villa-fit-out/',
    'https://nasaqfitout.ae/ar/services/villa-fit-out/',
    'https://nasaqfitout.ae/projects/',
    'https://nasaqfitout.ae/ar/projects/',
    'https://nasaqfitout.ae/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
    'https://nasaqfitout.ae/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
    'https://nasaqfitout.ae/insights/saadiyat-island-72-hour-fit-out-case-study/',
    'https://nasaqfitout.ae/ar/insights/saadiyat-island-72-hour-fit-out-case-study/',
    'https://nasaqfitout.ae/insights/yas-island-noya-villa-fitout-yn7-case-study/',
    'https://nasaqfitout.ae/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/',
    'https://nasaqfitout.ae/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/',
    'https://nasaqfitout.ae/insights/khalifa-city-luxury-majlis-al-ameri-case-study/',
    'https://nasaqfitout.ae/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/',
    'https://nasaqfitout.ae/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/'
  ];

  const pageRows28 = await q({ startDate: start28, endDate: end, dimensions: ['page'], dataState: 'all', rowLimit: 200 });
  const pMap = Object.fromEntries((pageRows28.rows || []).map(r => [r.keys[0], r]));
  console.log('\n--- TARGET URL METRICS (LAST 28 DAYS) ---');
  console.table(targetPages.map(u => {
    const r = pMap[u] || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
    return {
      URL: u.replace('https://nasaqfitout.ae', ''),
      Clicks: r.clicks,
      Impressions: r.impressions,
      CTR: (r.ctr * 100).toFixed(2) + '%',
      Position: r.position ? r.position.toFixed(1) : 'Not ranked'
    };
  }));

  // Check villa / neoclassical / classical / modern / 3d queries
  const allQueries = await q({ startDate: start28, endDate: end, dimensions: ['query', 'page'], dataState: 'all', rowLimit: 500 });
  const villaMatches = (allQueries.rows || []).filter(r => /villa|neoclassic|classic|modern|saadiyat|3d|فيلا|فلل|كلاسيك|نيوكلاسيك|سعديات/i.test(r.keys[0]));
  console.log('\n--- VILLA / STYLE / SAADIYAT / 3D QUERIES IN GSC (LAST 28 DAYS) ---');
  console.table(villaMatches.map(r => ({
    Query: r.keys[0],
    Page: r.keys[1].replace('https://nasaqfitout.ae', ''),
    Clicks: r.clicks,
    Impr: r.impressions,
    Pos: r.position.toFixed(1)
  })));

  // URL Inspection on key focus URLs
  console.log('\n--- URL INSPECTION BASELINE ---');
  const inspectUrls = [
    'https://nasaqfitout.ae/',
    'https://nasaqfitout.ae/services/villa-fit-out/',
    'https://nasaqfitout.ae/ar/services/villa-fit-out/',
    'https://nasaqfitout.ae/projects/',
    'https://nasaqfitout.ae/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
    'https://nasaqfitout.ae/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/'
  ];
  for (const u of inspectUrls) {
    const res = await req('searchconsole.googleapis.com', '/v1/urlInspection/index:inspect', 'POST', {
      'Authorization': 'Bearer ' + tok,
      'Content-Type': 'application/json'
    }, JSON.stringify({ inspectionUrl: u, siteUrl: 'sc-domain:nasaqfitout.ae' }));
    const idx = res.inspectionResult && res.inspectionResult.indexStatusResult;
    console.log(u.replace('https://nasaqfitout.ae', ''), '=>', idx ? {
      verdict: idx.verdict,
      coverageState: idx.coverageState,
      lastCrawlTime: idx.lastCrawlTime,
      crawledAs: idx.crawledAs
    } : res);
  }
})();
