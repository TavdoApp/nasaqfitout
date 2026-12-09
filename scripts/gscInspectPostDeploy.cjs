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
  const sitemapsRes = await req('www.googleapis.com', `/webmasters/v3/sites/${site}/sitemaps`, 'GET', {
    'Authorization': 'Bearer ' + tok
  });
  console.log('=== GSC REGISTERED SITEMAPS ===');
  console.log(JSON.stringify(sitemapsRes, null, 2));

  const inspectUrls = [
    'https://nasaqfitout.ae/',
    'https://nasaqfitout.ae/ar/',
    'https://nasaqfitout.ae/completed-projects/',
    'https://nasaqfitout.ae/ar/completed-projects/',
    'https://nasaqfitout.ae/projects/',
    'https://nasaqfitout.ae/services/villa-fit-out/',
    'https://nasaqfitout.ae/ar/services/villa-fit-out/',
    'https://nasaqfitout.ae/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
    'https://nasaqfitout.ae/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/'
  ];

  console.log('\n=== GSC URL INSPECTION POST-DEPLOY ===');
  for (const u of inspectUrls) {
    const res = await req('searchconsole.googleapis.com', '/v1/urlInspection/index:inspect', 'POST', {
      'Authorization': 'Bearer ' + tok,
      'Content-Type': 'application/json'
    }, JSON.stringify({ inspectionUrl: u, siteUrl: 'sc-domain:nasaqfitout.ae' }));
    const idx = res.inspectionResult && res.inspectionResult.indexStatusResult;
    const mob = res.inspectionResult && res.inspectionResult.mobileUsabilityResult;
    console.log(u.replace('https://nasaqfitout.ae', ''), '=>', idx ? {
      verdict: idx.verdict,
      coverageState: idx.coverageState,
      robotsTxtState: idx.robotsTxtState,
      indexingState: idx.indexingState,
      pageFetchState: idx.pageFetchState,
      googleCanonical: idx.googleCanonical,
      lastCrawlTime: idx.lastCrawlTime,
      crawledAs: idx.crawledAs,
      mobileVerdict: mob && mob.verdict
    } : res);
  }
})();
