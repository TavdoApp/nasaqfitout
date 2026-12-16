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

function apiReq(host, path, method, headers, body) {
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

function fetchUrl(urlStr, ua) {
  return new Promise((res, rej) => {
    const u = new URL(urlStr);
    const r = https.request({
      hostname: u.hostname,
      port: 443,
      path: u.pathname + u.search,
      method: 'GET',
      headers: { 'User-Agent': ua, 'Accept': 'text/html,application/xhtml+xml' }
    }, resp => {
      const chunks = [];
      resp.on('data', c => chunks.push(c));
      resp.on('end', () => res({
        status: resp.statusCode,
        headers: resp.headers,
        body: Buffer.concat(chunks).toString('utf8')
      }));
    });
    r.on('error', rej);
    r.end();
  });
}

function fmt(n) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().split('T')[0];
}

(async () => {
  const { access_token: tok } = await apiReq('oauth2.googleapis.com', '/token', 'POST', {
    'Content-Type': 'application/x-www-form-urlencoded'
  }, new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion: getJwt()
  }).toString());

  const site = encodeURIComponent('sc-domain:nasaqfitout.ae');
  const q = body => apiReq('www.googleapis.com', `/webmasters/v3/sites/${site}/searchAnalytics/query`, 'POST', {
    'Authorization': 'Bearer ' + tok,
    'Content-Type': 'application/json'
  }, JSON.stringify(body));

  // 1. Sitemap status in GSC
  const sitemaps = await apiReq('www.googleapis.com', `/webmasters/v3/sites/${site}/sitemaps`, 'GET', {
    'Authorization': 'Bearer ' + tok
  });
  console.log('=== 1. GSC SITEMAP STATUS ===');
  for (const s of (sitemaps.sitemap || [])) {
    console.log({ path: s.path, lastDownloaded: s.lastDownloaded, warnings: s.warnings, errors: s.errors, contents: s.contents });
  }

  // 2. GSC URL Inspection
  const inspectUrls = [
    'https://nasaqfitout.ae/',
    'https://nasaqfitout.ae/services/villa-fit-out/',
    'https://nasaqfitout.ae/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
    'https://nasaqfitout.ae/completed-projects/',
    'https://nasaqfitout.ae/ar/',
    'https://nasaqfitout.ae/ar/services/villa-fit-out/',
    'https://nasaqfitout.ae/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
    'https://nasaqfitout.ae/ar/completed-projects/'
  ];
  console.log('\n=== 2. GSC URL INSPECTION (INDEXED SNAPSHOT) ===');
  for (const u of inspectUrls) {
    const res = await apiReq('searchconsole.googleapis.com', '/v1/urlInspection/index:inspect', 'POST', {
      'Authorization': 'Bearer ' + tok,
      'Content-Type': 'application/json'
    }, JSON.stringify({ inspectionUrl: u, siteUrl: 'sc-domain:nasaqfitout.ae' }));
    const idx = res.inspectionResult && res.inspectionResult.indexStatusResult;
    console.log(u.replace('https://nasaqfitout.ae', ''), '=>', idx ? {
      verdict: idx.verdict,
      coverageState: idx.coverageState,
      robotsTxtState: idx.robotsTxtState,
      indexingState: idx.indexingState,
      pageFetchState: idx.pageFetchState,
      googleCanonical: idx.googleCanonical,
      userCanonical: idx.userCanonical,
      lastCrawlTime: idx.lastCrawlTime,
      crawledAs: idx.crawledAs
    } : res);
  }

  // 3. Live Googlebot Smartphone Fetch Check (content & links visibility + blockers)
  const MOBILE_GOOGLEBOT = 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';
  console.log('\n=== 3. LIVE GOOGLEBOT SMARTPHONE FETCH CHECK ===');
  const liveUrls = [
    'https://nasaqfitout.ae/',
    'https://nasaqfitout.ae/services/villa-fit-out/',
    'https://nasaqfitout.ae/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
    'https://nasaqfitout.ae/completed-projects/'
  ];
  for (const u of liveUrls) {
    const r = await fetchUrl(u, MOBILE_GOOGLEBOT);
    const title = (r.body.match(/<title>([^<]+)<\/title>/) || [])[1] || 'MISSING';
    const h1 = ((r.body.match(/<h1>([\s\S]*?)<\/h1>/) || [])[1] || 'MISSING').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const canonical = (r.body.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || 'MISSING';
    const metaRobots = (r.body.match(/<meta name="robots" content="([^"]+)"/i) || [])[1] || 'none (indexable)';
    const hasCompletedNav = r.body.includes('href="/completed-projects/"');
    const hasSaadiyatLink = r.body.includes('/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/');
    const hasQuoteCta = /Request an itemized quotation/i.test(r.body);
    const has3dCopy = /approved 3D design/i.test(r.body);
    console.log({
      url: u.replace('https://nasaqfitout.ae', ''),
      status: r.status,
      cfMitigated: r.headers['cf-mitigated'] || 'none',
      xRobotsTag: r.headers['x-robots-tag'] || 'none',
      metaRobots,
      canonicalMatch: canonical === u,
      title,
      h1,
      hasCompletedProjectsLink: hasCompletedNav,
      hasSaadiyatCaseStudyLink: hasSaadiyatLink,
      hasApproved3DCopy: has3dCopy,
      hasItemizedQuoteCta: hasQuoteCta
    });
  }

  // 4. Last 28 Days Search Analytics (Non-branded relevant queries)
  const end = fmt(0);
  const start28 = fmt(28);
  console.log(`\n=== 4. GSC LAST 28 DAYS (${start28} to ${end}) ===`);
  const totals = await q({ startDate: start28, endDate: end, dataState: 'all' });
  console.log('Sitewide Totals (28d):', (totals.rows || [])[0]);

  const queryRows = await q({ startDate: start28, endDate: end, dimensions: ['query'], dataState: 'all', rowLimit: 500 });
  const rows = queryRows.rows || [];
  const isBranded = s => /nasaq|نسق/i.test(s);
  const nonBranded = rows.filter(r => !isBranded(r.keys[0]));

  const exactChecks = [
    'luxury villa fit-out abu dhabi',
    'luxury villa fit out abu dhabi',
    'neoclassical villa fit-out abu dhabi',
    'neoclassical villa fit out abu dhabi'
  ];
  console.log('\nExact target phrase matches in 28d:');
  for (const phrase of exactChecks) {
    const found = rows.find(r => r.keys[0].toLowerCase() === phrase);
    console.log(`  "${phrase}":`, found ? { clicks: found.clicks, impressions: found.impressions, pos: found.position.toFixed(1) } : '0 impressions / 0 clicks');
  }

  const relevantVillaOrFitout = nonBranded.filter(r =>
    /villa|neoclassic|classic|modern|saadiyat|yas|bateen|khalifa|abu dhabi|fit.?out|interior|gypsum|decor|فيلا|فلل|كلاسيك|نيوكلاسيك|سعديات|ابوظبي|أبوظبي|ديكور|تصميم|تشطيب/i.test(r.keys[0])
  );
  const nbClicks = relevantVillaOrFitout.reduce((a, r) => a + r.clicks, 0);
  const nbImpr = relevantVillaOrFitout.reduce((a, r) => a + r.impressions, 0);
  console.log(`\nRelevant Non-Branded Queries (${relevantVillaOrFitout.length} queries): ${nbClicks} clicks, ${nbImpr} impressions`);
  console.table(relevantVillaOrFitout
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 30)
    .map(r => ({
      Query: r.keys[0],
      Clicks: r.clicks,
      Impr: r.impressions,
      CTR: (r.ctr * 100).toFixed(1) + '%',
      Pos: r.position.toFixed(1)
    }))
  );

  // Also show specifically villa/neoclassical/saadiyat/3d non-branded subset
  const villaFocused = nonBranded.filter(r =>
    /villa|majlis|neoclassic|classic|saadiyat|yas|bateen|khalifa|3d|فيلا|فلل|مجلس|كلاسيك|نيوكلاسيك|سعديات/i.test(r.keys[0])
  );
  console.log(`\nVilla / Majlis / Saadiyat / Style Non-Branded Subset (${villaFocused.length} queries):`);
  console.table(villaFocused.sort((a, b) => b.impressions - a.impressions).map(r => ({
    Query: r.keys[0],
    Clicks: r.clicks,
    Impr: r.impressions,
    CTR: (r.ctr * 100).toFixed(1) + '%',
    Pos: r.position.toFixed(1)
  })));
})();
