const https = require('https');

function req(urlStr, opts = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(urlStr);
    const options = {
      hostname: u.hostname,
      port: 443,
      path: u.pathname + u.search,
      method: opts.method || 'GET',
      headers: Object.assign({
        'Accept': '*/*'
      }, opts.headers || {})
    };
    const r = https.request(options, (res) => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        resolve({
          url: urlStr,
          status: res.statusCode,
          headers: res.headers,
          body: Buffer.concat(chunks).toString('utf8')
        });
      });
    });
    r.on('error', reject);
    if (opts.body) r.write(opts.body);
    r.end();
  });
}

(async () => {
  const URLS = [
    '/', '/ar/',
    '/completed-projects/', '/ar/completed-projects/',
    '/projects/', '/ar/projects/',
    '/services/villa-fit-out/', '/ar/services/villa-fit-out/',
    '/contact/', '/ar/contact/',
    '/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
    '/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
    '/insights/saadiyat-island-72-hour-fit-out-case-study/',
    '/ar/insights/saadiyat-island-72-hour-fit-out-case-study/',
    '/insights/yas-island-noya-villa-fitout-yn7-case-study/',
    '/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/',
    '/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/',
    '/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/',
    '/insights/khalifa-city-luxury-majlis-al-ameri-case-study/',
    '/ar/insights/khalifa-city-luxury-majlis-al-ameri-case-study/',
    '/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/',
    '/ar/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/',
    '/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/',
    '/ar/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/',
    '/robots.txt', '/sitemap.xml', '/llms.txt', '/ai-catalog.json', '/.well-known/ai-catalog.json', '/agent-card.json'
  ];

  console.log('=== 1. LIVE URL HTTP & CANONICAL CHECK ===');
  let failures = 0;
  for (const p of URLS) {
    const full = 'https://nasaqfitout.ae' + p;
    const res = await req(full, { headers: { 'User-Agent': 'Mozilla/5.0 NASAQ-Verifier' } });
    let canonicalOk = true;
    let title = '';
    if (p.endsWith('/') || p.endsWith('.html')) {
      const m = res.body.match(/<link rel="canonical" href="([^"]+)"/);
      const can = m ? m[1] : 'MISSING';
      canonicalOk = (can === full);
      const t = res.body.match(/<title>([^<]+)<\/title>/);
      title = t ? t[1].slice(0, 65) : 'NO TITLE';
      if (!canonicalOk) failures++;
    }
    if (res.status !== 200) failures++;
    console.log(`${res.status} | canonOk=${canonicalOk} | ${p} | ${title}`);
    if (p === '/robots.txt') {
      console.log('  robots.txt OAI-SearchBot Allow:', res.body.includes('OAI-SearchBot'));
    }
    if (p === '/sitemap.xml') {
      console.log('  sitemap.xml /completed-projects/ present:', res.body.includes('https://nasaqfitout.ae/completed-projects/'));
      console.log('  sitemap.xml /ar/completed-projects/ present:', res.body.includes('https://nasaqfitout.ae/ar/completed-projects/'));
    }
  }

  console.log('\n=== 2. CRAWLER USER-AGENT ACCESS TEST (Googlebot, Bingbot, OAI-SearchBot) ===');
  const BOTS = [
    ['Googlebot', 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'],
    ['Bingbot', 'Mozilla/5.0 (compatible; Bingbot/2.0; +http://www.bing.com/bingbot.htm)'],
    ['OAI-SearchBot', 'Mozilla/5.0 (compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot)']
  ];
  const BOT_PATHS = ['/', '/completed-projects/', '/services/villa-fit-out/', '/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/', '/robots.txt', '/sitemap.xml'];
  for (const [name, ua] of BOTS) {
    for (const bp of BOT_PATHS) {
      const res = await req('https://nasaqfitout.ae' + bp, { headers: { 'User-Agent': ua } });
      const cfMitigated = res.headers['cf-mitigated'] || 'none';
      const hasBody = res.body.length > 200;
      if (res.status !== 200 || cfMitigated !== 'none' || !hasBody) failures++;
      console.log(`${name.padEnd(14)} | ${res.status} | cf-mitigated=${cfMitigated} | len=${res.body.length} | ${bp}`);
    }
  }

  console.log('\n=== 3. WWW -> APEX 301 & /api/track POST BEACON TEST ===');
  const wwwRes = await req('https://www.nasaqfitout.ae/', { headers: { 'User-Agent': 'Mozilla/5.0' } });
  console.log(`www redirect: status=${wwwRes.status} location=${wwwRes.headers.location}`);
  if (wwwRes.status !== 301 || wwwRes.headers.location !== 'https://nasaqfitout.ae/') failures++;

  const trackRes = await req('https://nasaqfitout.ae/api/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event: 'project_page_click', page: '/', target: '/completed-projects/', lang: 'en', ts: new Date().toISOString() })
  });
  console.log(`POST /api/track: status=${trackRes.status}`);
  if (trackRes.status !== 204) failures++;

  console.log(`\nLIVE VERIFICATION FAILURES: ${failures}`);
  process.exit(failures > 0 ? 1 : 0);
})();
