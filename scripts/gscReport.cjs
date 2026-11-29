const fs = require('fs');
const https = require('https');
const crypto = require('crypto');

const keyPath = 'gsc-key.json';
if (!fs.existsSync(keyPath)) {
  console.error('❌ gsc-key.json not found!');
  process.exit(1);
}
const creds = JSON.parse(fs.readFileSync(keyPath, 'utf8'));

function base64Url(str) {
  return Buffer.from(str)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

function getJwtToken() {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'RS256', typ: 'JWT' };
  const claim = {
    iss: creds.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now
  };
  const signInput = `${base64Url(JSON.stringify(header))}.${base64Url(JSON.stringify(claim))}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signInput);
  signer.end();
  const signature = signer.sign(creds.private_key, 'base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
  return `${signInput}.${signature}`;
}

function fetchAccessToken(jwt) {
  return new Promise((resolve, reject) => {
    const postData = new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt
    }).toString();

    const req = https.request({
      hostname: 'oauth2.googleapis.com',
      path: '/token',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    }, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        const parsed = JSON.parse(body);
        if (parsed.access_token) resolve(parsed.access_token);
        else reject(new Error(`Failed to get access token: ${body}`));
      });
    });
    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

function apiRequest(hostname, path, accessToken, method = 'GET', body = null) {
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname,
      path,
      method,
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(data) });
        } catch {
          resolve({ status: res.statusCode, data });
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

function fmtDate(d) {
  return d.toISOString().split('T')[0];
}

function daysAgo(n) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - n);
  return fmtDate(d);
}

async function run() {
  const token = await fetchAccessToken(getJwtToken());
  const siteUrl = 'sc-domain:nasaqfitout.ae';
  const encodedSite = encodeURIComponent(siteUrl);

  const queryGsc = (payload) =>
    apiRequest('www.googleapis.com', `/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`, token, 'POST', payload);

  const today = daysAgo(0);
  const d28 = daysAgo(28);
  const d7 = daysAgo(7);
  const d14 = daysAgo(14);
  const d8 = daysAgo(8);
  const d15 = daysAgo(15);
  const d90 = daysAgo(90);

  console.log(`=== GSC LIVE AUDIT (${today}) ===\n`);

  // 1. Sitemaps
  const sitemapsRes = await apiRequest('www.googleapis.com', `/webmasters/v3/sites/${encodedSite}/sitemaps`, token, 'GET');
  console.log('--- 1. SITEMAPS STATUS ---');
  console.log(JSON.stringify(sitemapsRes.data, null, 2));

  // 2. Daily trend (Last 30 days including fresh dataState: 'all')
  const dailyRes = await queryGsc({
    startDate: daysAgo(30),
    endDate: today,
    dimensions: ['date'],
    dataState: 'all',
    rowLimit: 50
  });
  console.log('\n--- 2. DAILY TREND (LAST 30 DAYS, dataState: all) ---');
  if (dailyRes.data.rows) {
    dailyRes.data.rows.sort((a, b) => a.keys[0].localeCompare(b.keys[0]));
    console.table(dailyRes.data.rows.map(r => ({
      Date: r.keys[0],
      Clicks: r.clicks,
      Impressions: r.impressions,
      CTR: (r.ctr * 100).toFixed(2) + '%',
      Position: r.position.toFixed(1)
    })));
  } else {
    console.log(dailyRes.data);
  }

  // 3. Period comparisons (7d vs prev 7d, 14d vs prev 14d, 28d, 90d)
  async function getTotals(startDate, endDate, label) {
    const r = await queryGsc({ startDate, endDate, dataState: 'all' });
    const row = (r.data.rows && r.data.rows[0]) || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
    return {
      Period: `${label} (${startDate} to ${endDate})`,
      Clicks: row.clicks,
      Impressions: row.impressions,
      CTR: (row.ctr * 100).toFixed(2) + '%',
      Position: row.position ? row.position.toFixed(1) : 'N/A'
    };
  }

  const periods = await Promise.all([
    getTotals(daysAgo(2), daysAgo(1), 'Last 2 Days / Yesterday'),
    getTotals(daysAgo(7), daysAgo(1), 'Last 7 Days'),
    getTotals(daysAgo(14), daysAgo(8), 'Prev 7 Days'),
    getTotals(daysAgo(14), daysAgo(1), 'Last 14 Days'),
    getTotals(daysAgo(28), daysAgo(15), 'Prev 14 Days'),
    getTotals(d28, today, 'Last 28 Days'),
    getTotals(d90, today, 'Last 90 Days')
  ]);
  console.log('\n--- 3. PERIOD OVER PERIOD COMPARISON ---');
  console.table(periods);

  // 4. Top Pages (Last 28 days)
  const pagesRes = await queryGsc({
    startDate: d28,
    endDate: today,
    dimensions: ['page'],
    dataState: 'all',
    rowLimit: 100
  });
  console.log('\n--- 4. ALL RANKING PAGES (LAST 28 DAYS, SORTED BY IMPRESSIONS) ---');
  if (pagesRes.data.rows) {
    const rows = pagesRes.data.rows.sort((a, b) => b.impressions - a.impressions);
    console.table(rows.map(r => ({
      Page: r.keys[0].replace('https://nasaqfitout.ae', ''),
      Clicks: r.clicks,
      Impressions: r.impressions,
      CTR: (r.ctr * 100).toFixed(2) + '%',
      Position: r.position.toFixed(1)
    })));
  }

  // 5. Top Queries (Last 28 days) - top 100 by impressions
  const queriesRes = await queryGsc({
    startDate: d28,
    endDate: today,
    dimensions: ['query'],
    dataState: 'all',
    rowLimit: 250
  });
  console.log('\n--- 5. TOP QUERIES BY IMPRESSIONS (LAST 28 DAYS) ---');
  if (queriesRes.data.rows) {
    const rows = queriesRes.data.rows.sort((a, b) => b.impressions - a.impressions);
    console.log(`Total distinct queries in last 28d: ${rows.length}`);
    console.table(rows.slice(0, 80).map(r => ({
      Query: r.keys[0],
      Clicks: r.clicks,
      Impressions: r.impressions,
      CTR: (r.ctr * 100).toFixed(2) + '%',
      Position: r.position.toFixed(1)
    })));

    // 6. Striking Distance Queries (Pos 4 - 25 with >= 5 impressions)
    const striking = rows.filter(r => r.position >= 4 && r.position <= 25 && r.impressions >= 3);
    console.log('\n--- 6. STRIKING DISTANCE QUERIES (POS 4-25, >=3 IMPR) ---');
    console.table(striking.slice(0, 40).map(r => ({
      Query: r.keys[0],
      Clicks: r.clicks,
      Impressions: r.impressions,
      CTR: (r.ctr * 100).toFixed(2) + '%',
      Position: r.position.toFixed(1)
    })));
  }

  // 7. Query + Page pairs for top cannibalization or high-impression terms
  const qpRes = await queryGsc({
    startDate: d28,
    endDate: today,
    dimensions: ['query', 'page'],
    dataState: 'all',
    rowLimit: 250
  });
  if (qpRes.data.rows) {
    const map = {};
    for (const r of qpRes.data.rows) {
      const q = r.keys[0];
      if (!map[q]) map[q] = [];
      map[q].push({
        page: r.keys[1].replace('https://nasaqfitout.ae', ''),
        clicks: r.clicks,
        impressions: r.impressions,
        pos: r.position
      });
    }
    const multi = Object.entries(map)
      .filter(([, pages]) => pages.length > 1)
      .sort((a, b) => {
        const sumA = a[1].reduce((s, p) => s + p.impressions, 0);
        const sumB = b[1].reduce((s, p) => s + p.impressions, 0);
        return sumB - sumA;
      });
    console.log('\n--- 7. KEYWORD CANNIBALIZATION (QUERIES HITTING MULTIPLE PAGES) ---');
    multi.slice(0, 20).forEach(([q, pages]) => {
      console.log(`Query: "${q}"`);
      pages.forEach(p => console.log(`   - ${p.page} | impr: ${p.impressions} | clicks: ${p.clicks} | pos: ${p.pos.toFixed(1)}`));
    });
  }

  // 8. Countries & Devices (Last 28 days)
  const countriesRes = await queryGsc({
    startDate: d28,
    endDate: today,
    dimensions: ['country'],
    dataState: 'all',
    rowLimit: 15
  });
  console.log('\n--- 8. COUNTRIES (LAST 28 DAYS) ---');
  if (countriesRes.data.rows) {
    console.table(countriesRes.data.rows.sort((a, b) => b.impressions - a.impressions).map(r => ({
      Country: r.keys[0],
      Clicks: r.clicks,
      Impressions: r.impressions,
      CTR: (r.ctr * 100).toFixed(2) + '%',
      Position: r.position.toFixed(1)
    })));
  }

  const devicesRes = await queryGsc({
    startDate: d28,
    endDate: today,
    dimensions: ['device'],
    dataState: 'all'
  });
  console.log('\n--- 9. DEVICES (LAST 28 DAYS) ---');
  if (devicesRes.data.rows) {
    console.table(devicesRes.data.rows.map(r => ({
      Device: r.keys[0],
      Clicks: r.clicks,
      Impressions: r.impressions,
      CTR: (r.ctr * 100).toFixed(2) + '%',
      Position: r.position.toFixed(1)
    })));
  }

  // 10. Yesterday / Latest Day Breakdown (Queries & Pages for last 3 days)
  const latestDay = dailyRes.data.rows && dailyRes.data.rows.length
    ? dailyRes.data.rows[dailyRes.data.rows.length - 1].keys[0]
    : daysAgo(1);
  const prevDay = dailyRes.data.rows && dailyRes.data.rows.length > 1
    ? dailyRes.data.rows[dailyRes.data.rows.length - 2].keys[0]
    : daysAgo(2);

  console.log(`\n--- 10. LATEST AVAILABLE DAYS BREAKDOWN (${prevDay} & ${latestDay}) ---`);
  const recentQueries = await queryGsc({
    startDate: prevDay,
    endDate: latestDay,
    dimensions: ['date', 'query', 'page'],
    dataState: 'all',
    rowLimit: 50
  });
  if (recentQueries.data.rows) {
    console.table(recentQueries.data.rows.map(r => ({
      Date: r.keys[0],
      Query: r.keys[1],
      Page: r.keys[2].replace('https://nasaqfitout.ae', ''),
      Clicks: r.clicks,
      Impressions: r.impressions,
      Position: r.position.toFixed(1)
    })));
  }
}

run().catch(console.error);
