'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const SLUG = 'al-barari-dubai-luxury-modern-villa-fitout-case-study';
const EN_PATH = `/insights/${SLUG}/`;
const AR_PATH = `/ar/insights/${SLUG}/`;
const EN_URL = `https://nasaqfitout.ae${EN_PATH}`;
const AR_URL = `https://nasaqfitout.ae${AR_PATH}`;
const IMG_BASE = '/assets/al-barari-dubai';

function read(rel) {
  return fs.readFileSync(path.join(DIST, rel), 'utf8');
}
function write(rel, content) {
  fs.writeFileSync(path.join(DIST, rel), content, 'utf8');
  console.log('Updated:', rel);
}
function mustReplace(html, target, replacement, label) {
  if (!html.includes(target)) {
    throw new Error(`Anchor not found in ${label}: ${target.slice(0, 120)}`);
  }
  const parts = html.split(target);
  if (parts.length !== 2) {
    throw new Error(`Anchor matched ${parts.length - 1} times in ${label}: ${target.slice(0, 120)}`);
  }
  return parts[0] + replacement + parts[1];
}
function updateJsonLd(html, label, mutator) {
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const m = html.match(re);
  if (!m) throw new Error(`No JSON-LD found in ${label}`);
  const obj = JSON.parse(m[1]);
  mutator(obj);
  return html.replace(re, `<script type="application/ld+json">${JSON.stringify(obj)}</script>`);
}

// 1. EN MDF/HDF Wall Cladding page
{
  const rel = 'services/mdf-hdf-wall-cladding/index.html';
  let html = read(rel);
  const newOg = `https://nasaqfitout.ae${IMG_BASE}/al-barari-double-height-fluted-wood-tv-wall.jpg`;
  html = html.split('https://nasaqfitout.ae/assets/villa.webp').join(newOg);

  if (!html.includes(EN_PATH)) {
    const galleryBlock = `  <section class="section" style="padding-top:10px;">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">Verified On-Site MDF &amp; Wood Cladding Proof · Al Barari, Dubai</p>
        <h2>Real completed fluted &amp; curved wall cladding — built on site.</h2>
      </div>
      <p>Executed by NASAQ alongside the main construction contractor in a private Al Barari, Dubai villa (100% of built interior fit-out, excluding loose furniture).</p>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:22px; margin-top:26px;">
      <div style="background: var(--paper); border: 1px solid var(--line); display: flex; flex-direction: column;">
        <img src="${IMG_BASE}/al-barari-double-height-fluted-wood-tv-wall.jpg" alt="Completed double-height fluted MDF and wood TV feature wall with curved corners and mezzanine wall panelling in Al Barari Dubai" style="width:100%; aspect-ratio:4/3; object-fit:cover; display:block; border-bottom:1px solid var(--line);" loading="lazy">
        <div style="padding:18px; display:flex; flex-direction:column; flex:1; justify-content:space-between; gap:10px;">
          <p style="font-size:13.5px; color:#454640; margin:0; line-height:1.6;"><strong>Double-Height Fluted TV Wall &amp; Mezzanine Cladding:</strong> Full-height fluted MDF/wood panelling with curved outer edges, concealed TV cabling, and shadow-jointed upper panelling.</p>
          <a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="${EN_PATH}">Inspect Al Barari Case Study →</a>
        </div>
      </div>
      <div style="background: var(--paper); border: 1px solid var(--line); display: flex; flex-direction: column;">
        <img src="${IMG_BASE}/al-barari-curved-mdf-wall-cladding-corridor-doors.jpg" alt="Curved-radius MDF wood wall cladding wrapping structural corridor corners with concealed-hinge flush doors in Al Barari Dubai" style="width:100%; aspect-ratio:4/3; object-fit:cover; display:block; border-bottom:1px solid var(--line);" loading="lazy">
        <div style="padding:18px; display:flex; flex-direction:column; flex:1; justify-content:space-between; gap:10px;">
          <p style="font-size:13.5px; color:#454640; margin:0; line-height:1.6;"><strong>Curved Corridor Cladding &amp; Concealed Flush Doors:</strong> Smooth curved-radius wood wall cladding wrapping elevator and corridor corners with flush hidden-hinge doors.</p>
          <a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="${EN_PATH}">Inspect Al Barari Case Study →</a>
        </div>
      </div>
      <div style="background: var(--paper); border: 1px solid var(--line); display: flex; flex-direction: column;">
        <img src="${IMG_BASE}/al-barari-private-lounge-stone-fluted-tv-wall.jpg" alt="Private lounge feature wall combining backlit vertical fluted wood cladding, curved dark walnut corner column, stone TV backdrop, and full-height matte panelling" style="width:100%; aspect-ratio:4/3; object-fit:cover; display:block; border-bottom:1px solid var(--line);" loading="lazy">
        <div style="padding:18px; display:flex; flex-direction:column; flex:1; justify-content:space-between; gap:10px;">
          <p style="font-size:13.5px; color:#454640; margin:0; line-height:1.6;"><strong>Backlit Fluted Wood &amp; Matte Lounge Panelling:</strong> Warm LED-washed vertical fluted wood base, curved walnut corner column, stone TV wall, and full-height matte vertical panels.</p>
          <a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="${EN_PATH}">Inspect Al Barari Case Study →</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section pale sectors-section">`;
    html = mustReplace(html, '  <section class="section pale sectors-section">', galleryBlock, rel);

    const pillTarget = '<a href="/completed-projects/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Completed Projects</a>';
    const pillRep = `<a href="${EN_PATH}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Al Barari, Dubai Fluted Cladding Case Study</a>` + pillTarget;
    html = mustReplace(html, pillTarget, pillRep, rel);
  }
  write(rel, html);
}

// 2. AR MDF/HDF Wall Cladding page
{
  const rel = 'ar/services/mdf-hdf-wall-cladding/index.html';
  let html = read(rel);
  const newOg = `https://nasaqfitout.ae${IMG_BASE}/al-barari-double-height-fluted-wood-tv-wall.jpg`;
  html = html.split('https://nasaqfitout.ae/assets/villa.webp').join(newOg);

  if (!html.includes(AR_PATH)) {
    const galleryBlock = `  <section class="section" style="padding-top:10px;">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">أعمال تكسيات MDF وخشب منفّذة واقعياً · البراري، دبي</p>
        <h2>صور حقيقية لتكسيات جدارية مضلعة ومنحنية — من تنفيذنا في الموقع.</h2>
      </div>
      <p>نُفّذت بالتعاون مع المقاول الرئيسي في فيلا خاصة بالبراري في دبي (100% من التشطيب المعماري المبني، باستثناء الأثاث المنفصل).</p>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:22px; margin-top:26px;">
      <div style="background: var(--paper); border: 1px solid var(--line); display: flex; flex-direction: column;">
        <img src="${IMG_BASE}/al-barari-double-height-fluted-wood-tv-wall.jpg" alt="جدار تلفاز بارتفاع مزدوج بتكسية MDF وخشب مضلع وحواف منحنية مع تكسيات الميزانين في البراري دبي" style="width:100%; aspect-ratio:4/3; object-fit:cover; display:block; border-bottom:1px solid var(--line);" loading="lazy">
        <div style="padding:18px; display:flex; flex-direction:column; flex:1; justify-content:space-between; gap:10px;">
          <p style="font-size:13.5px; color:#454640; margin:0; line-height:1.6;"><strong>جدار تلفاز مضلع بارتفاع مزدوج وتكسيات الميزانين:</strong> تكسية MDF وخشب مضلع كامل الارتفاع بحواف منحنية وإخفاء تام لكابلات الشاشة وتكسيات علوية بفواصل ظل.</p>
          <a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="${AR_PATH}">استعرض دراسة حالة فيلا البراري ←</a>
        </div>
      </div>
      <div style="background: var(--paper); border: 1px solid var(--line); display: flex; flex-direction: column;">
        <img src="${IMG_BASE}/al-barari-curved-mdf-wall-cladding-corridor-doors.jpg" alt="تكسيات جدارية MDF منحنية الزوايا حول أعمدة الممر مع أبواب مخفية في البراري دبي" style="width:100%; aspect-ratio:4/3; object-fit:cover; display:block; border-bottom:1px solid var(--line);" loading="lazy">
        <div style="padding:18px; display:flex; flex-direction:column; flex:1; justify-content:space-between; gap:10px;">
          <p style="font-size:13.5px; color:#454640; margin:0; line-height:1.6;"><strong>تكسيات الممرات المنحنية والأبواب المخفية:</strong> ألواح MDF وقشرة خشبية منحنية تلتف بسلاسة حول بئر المصعد والممر مع أبواب مخفية بمفصلات غاطسة.</p>
          <a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="${AR_PATH}">استعرض دراسة حالة فيلا البراري ←</a>
        </div>
      </div>
      <div style="background: var(--paper); border: 1px solid var(--line); display: flex; flex-direction: column;">
        <img src="${IMG_BASE}/al-barari-private-lounge-stone-fluted-tv-wall.jpg" alt="صالة تلفاز خاصة بتكسية خشبية مضلعة مضاءة بإنارة LED وعمود جوزي منحني وجدار حجري وتكسيات مطفية كاملة الارتفاع" style="width:100%; aspect-ratio:4/3; object-fit:cover; display:block; border-bottom:1px solid var(--line);" loading="lazy">
        <div style="padding:18px; display:flex; flex-direction:column; flex:1; justify-content:space-between; gap:10px;">
          <p style="font-size:13.5px; color:#454640; margin:0; line-height:1.6;"><strong>خشب مضلع بإضاءة مخفية وتكسيات مطفية:</strong> شرائح خشبية مضلعة مضاءة بإنارة LED دافئة مع عمود زاوية منحني بلون الجوز وتكسيات جدارية مطفية كاملة الارتفاع.</p>
          <a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="${AR_PATH}">استعرض دراسة حالة فيلا البراري ←</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section pale sectors-section">`;
    html = mustReplace(html, '  <section class="section pale sectors-section">', galleryBlock, rel);

    const pillTarget = '<a href="/ar/completed-projects/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">المشاريع المنفذة</a>';
    const pillRep = `<a href="${AR_PATH}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">دراسة حالة تكسيات البراري، دبي</a>` + pillTarget;
    html = mustReplace(html, pillTarget, pillRep, rel);
  }
  write(rel, html);
}

// 3. EN False Ceilings page (add Al Barari sculpted oval ceiling proof card + pill; protect Title/H1)
{
  const rel = 'services/false-ceilings/index.html';
  let html = read(rel);
  if (!html.includes(EN_PATH)) {
    const cardAnchor = `<a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/">Inspect Al Bateen Villa →</a>
        </div>
      </div>`;
    const newCard = `${cardAnchor}
      <div style="background: var(--paper); border: 1px solid var(--line); display: flex; flex-direction: column;">
        <img src="${IMG_BASE}/al-barari-oval-recessed-gypsum-ceiling-chandelier.jpg" alt="Sculpted oval curved gypsum ceiling recess with dark mirror inset and continuous black shadow gap in Al Barari Dubai" style="width:100%; aspect-ratio:16/10; object-fit:cover; display:block; border-bottom:1px solid var(--line);" loading="lazy">
        <div style="padding:18px; display:flex; flex-direction:column; flex:1; justify-content:space-between; gap:10px;">
          <p style="font-size:13.5px; color:#454640; margin:0; line-height:1.6;">Al Barari, Dubai — Sculpted oval curved gypsum recess with dark-mirror cavity, chandelier bracing &amp; continuous black shadow gaps.</p>
          <a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="${EN_PATH}">Inspect Al Barari Ceilings →</a>
        </div>
      </div>`;
    html = mustReplace(html, cardAnchor, newCard, rel);

    const pillEnd = '<a href="/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Hand-Carved Cornices, Arches &amp; Ceiling Roses</a>';
    html = mustReplace(html, pillEnd, pillEnd + `<a href="${EN_PATH}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Al Barari, Dubai Curved Gypsum Ceilings</a>`, rel);
  }
  write(rel, html);
}

// 4. AR False Ceilings page
{
  const rel = 'ar/services/false-ceilings/index.html';
  let html = read(rel);
  if (!html.includes(AR_PATH)) {
    const cardAnchor = `<a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/">شاهد فيلا البطين ←</a>
        </div>
      </div>`;
    const newCard = `${cardAnchor}
      <div style="background: var(--paper); border: 1px solid var(--line); display: flex; flex-direction: column;">
        <img src="${IMG_BASE}/al-barari-oval-recessed-gypsum-ceiling-chandelier.jpg" alt="تجويف سقف جبسي بيضاوي منحني بمرآة داكنة وقناة ظل سوداء في فيلا البراري بدبي" style="width:100%; aspect-ratio:16/10; object-fit:cover; display:block; border-bottom:1px solid var(--line);" loading="lazy">
        <div style="padding:18px; display:flex; flex-direction:column; flex:1; justify-content:space-between; gap:10px;">
          <p style="font-size:13.5px; color:#454640; margin:0; line-height:1.6;">البراري، دبي — تجويف سقف جبسي بيضاوي منحني بمرآة داكنة وتدعيم للثريا وقنوات ظل سوداء متصلة.</p>
          <a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="${AR_PATH}">شاهد أسقف فيلا البراري ←</a>
        </div>
      </div>`;
    html = mustReplace(html, cardAnchor, newCard, rel);

    const pillEnd = '<a href="/ar/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">الكرانيش والأقواس وصرر الأسقف اليدوية</a>';
    html = mustReplace(html, pillEnd, pillEnd + `<a href="${AR_PATH}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">أسقف فيلا البراري المنحنية (دبي)</a>`, rel);
  }
  write(rel, html);
}

// 5. EN Completed Projects Hub (insert Al Barari card at #2 right after Saadiyat SDE3 + bump ItemList 7 -> 8 + remove old authority permitting wording)
{
  const rel = 'completed-projects/index.html';
  let html = read(rel);
  if (!html.includes(EN_PATH)) {
    html = updateJsonLd(html, rel, (obj) => {
      const list = obj['@graph'].find((n) => n['@type'] === 'ItemList');
      if (!list) throw new Error('ItemList not found in EN completed-projects');
      list.itemListElement.splice(1, 0, {
        '@type': 'ListItem',
        position: 2,
        name: 'Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai (Full Built Execution)',
        url: EN_URL
      });
      list.itemListElement.forEach((item, idx) => { item.position = idx + 1; });
      list.numberOfItems = list.itemListElement.length;
    });

    const cardAnchor = `      <div class="article-card-body">
        <span class="article-badge">Saadiyat Island (SDE3), Abu Dhabi · Neoclassical</span>
        <h3><a href="/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/">Neoclassical Villa Fit-Out on Saadiyat Island (SDE3), Abu Dhabi</a></h3>
        <p style="font-size:13px;color:#764d20;font-weight:700;margin-bottom:10px;flex:0;">Status: Completed & Handed Over · 100-Year Lifespan Spec</p>
        <p>100% on-site hand-shaped solid Moroccan fibrous gypsum cornices (dentil & modillion), full fluted Roman columns on structural steel cores, sculpted Corinthian capitals, grand chandelier rosettes, double-height French wall boiserie & Jotun Fenomastic Level-5 matte paint.</p>
        <div class="article-card-meta" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <a href="/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/" style="color:#764d20;font-weight:700;">View Full Case Study →</a>
          <a href="/contact/" style="color:#181918;font-weight:600;border-bottom:1px solid #c39a68;">Request itemized quote</a>
        </div>
      </div>
    </article>`;

    const alBarariCard = `${cardAnchor}

    <article class="article-card">
      <a href="${EN_PATH}" style="display:block;">
        <img class="article-card-img" src="${IMG_BASE}/al-barari-double-height-living-elevator-cladding.jpg" alt="Completed double-height modern luxury living room in Al Barari Dubai with curved fluted wood wall cladding and sculpted gypsum ceilings" width="800" height="450" loading="lazy">
      </a>
      <div class="article-card-body">
        <span class="article-badge">Al Barari, Dubai · Ultra-Luxury Modern</span>
        <h3><a href="${EN_PATH}">Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai (Private Residence)</a></h3>
        <p style="font-size:13px;color:#764d20;font-weight:700;margin-bottom:10px;flex:0;">Status: Completed &amp; Handed Over · Full Built Execution Alongside Main Contractor</p>
        <p>100% of built architectural interior fit-out (excluding loose furniture): double-height fluted &amp; curved MDF/wood wall cladding, elevator-core panelling with concealed flush doors, sculpted oval dark-mirror gypsum ceilings, continuous black shadow gaps, poolside bar &amp; backlit stone TV lounge.</p>
        <div class="article-card-meta" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <a href="${EN_PATH}" style="color:#764d20;font-weight:700;">View Full Case Study →</a>
          <a href="/contact/" style="color:#181918;font-weight:600;border-bottom:1px solid #c39a68;">Request itemized quote</a>
        </div>
      </div>
    </article>`;
    html = mustReplace(html, cardAnchor, alBarariCard, rel);
  }
  if (html.includes('MEP coordination, and authority permitting across Abu Dhabi.')) {
    html = mustReplace(
      html,
      'MEP coordination, and authority permitting across Abu Dhabi.',
      'and complete architectural finishing across Abu Dhabi and Dubai.',
      rel
    );
  }
  write(rel, html);
}

// 6. AR Completed Projects Hub
{
  const rel = 'ar/completed-projects/index.html';
  let html = read(rel);
  if (!html.includes(AR_PATH)) {
    html = updateJsonLd(html, rel, (obj) => {
      const list = obj['@graph'].find((n) => n['@type'] === 'ItemList');
      if (!list) throw new Error('ItemList not found in AR completed-projects');
      list.itemListElement.splice(1, 0, {
        '@type': 'ListItem',
        position: 2,
        name: 'تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي (تشطيب معماري متكامل)',
        url: AR_URL
      });
      list.itemListElement.forEach((item, idx) => { item.position = idx + 1; });
      list.numberOfItems = list.itemListElement.length;
    });

    const cardAnchor = `      <div class="article-card-body">
        <span class="article-badge">جزيرة السعديات (SDE3)، أبوظبي · Neoclassical</span>
        <h3><a href="/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/">تشطيب فيلا نيوكلاسيك في جزيرة السعديات (SDE3)، أبوظبي</a></h3>
        <p style="font-size:13px;color:#764d20;font-weight:700;margin-bottom:10px;flex:0;">الحالة: مكتمل ومسلم بالكامل · عمر افتراضي +100 عام</p>
        <p>صب ونحت يدوي 100% في الموقع بالجبس المغربي البلدي المصمت، أعمدة رومانية مخددة بهيكل حديدي مخفي، تيجان كورنثية، كرانيش مسننة، صرر أسقف للثريات، بانوهات مزدوجة الارتفاع ودهان جوتن Level-5.</p>
        <div class="article-card-meta" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <a href="/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/" style="color:#764d20;font-weight:700;">استعرض دراسة الحالة كاملة ←</a>
          <a href="/ar/contact/" style="color:#181918;font-weight:600;border-bottom:1px solid #c39a68;">طلب تسعير</a>
        </div>
      </div>
    </article>`;

    const alBarariCard = `${cardAnchor}

    <article class="article-card">
      <a href="${AR_PATH}" style="display:block;">
        <img class="article-card-img" src="${IMG_BASE}/al-barari-double-height-living-elevator-cladding.jpg" alt="صورة حقيقية لصالة معيشة مودرن فاخرة مزدوجة الارتفاع في البراري بدبي بتكسيات خشبية مضلعة ومنحنية وأسقف جبسية منحنية" width="800" height="450" loading="lazy">
      </a>
      <div class="article-card-body">
        <span class="article-badge">البراري، دبي · مودرن فائق الفخامة</span>
        <h3><a href="${AR_PATH}">تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي (مسكن خاص)</a></h3>
        <p style="font-size:13px;color:#764d20;font-weight:700;margin-bottom:10px;flex:0;">الحالة: مكتمل ومسلّم · تنفيذ معماري كامل بالتعاون مع المقاول الرئيسي</p>
        <p>100% من التشطيب المعماري المبني (باستثناء الأثاث المنفصل): تكسيات MDF وخشب مضلع ومنحني بارتفاع مزدوج لبئر المصعد وجدار التلفاز مع أبواب مخفية، أسقف جبسية منحنية وتجاويف بيضاوية بمرايا داكنة، قنوات ظل سوداء، بار المسبح وصالة تلفاز حجرية مضاءة.</p>
        <div class="article-card-meta" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <a href="${AR_PATH}" style="color:#764d20;font-weight:700;">استعرض دراسة الحالة كاملة ←</a>
          <a href="/ar/contact/" style="color:#181918;font-weight:600;border-bottom:1px solid #c39a68;">طلب تسعير</a>
        </div>
      </div>
    </article>`;
    html = mustReplace(html, cardAnchor, alBarariCard, rel);
  }
  if (html.includes('وأعمال الفيت آوت الكاملة مع التراخيص في أبوظبي.')) {
    html = mustReplace(
      html,
      'وأعمال الفيت آوت الكاملة مع التراخيص في أبوظبي.',
      'وأعمال الفيت آوت والتشطيبات المعمارية المتكاملة في أبوظبي ودبي.',
      rel
    );
  }
  write(rel, html);
}

// 7. EN Insights Hub
{
  const rel = 'insights/index.html';
  let html = read(rel);
  if (!html.includes(EN_PATH)) {
    html = updateJsonLd(html, rel, (obj) => {
      const col = obj['@graph'].find((n) => n['@type'] === 'CollectionPage');
      if (!col || !Array.isArray(col.hasPart)) throw new Error('CollectionPage.hasPart missing in EN insights');
      col.hasPart.push({
        '@type': 'Article',
        name: 'Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai: Full Built Architectural Execution',
        url: EN_URL
      });
    });

    const gridAnchor = '<section class="section"><div class="insights-grid">';
    const newCard = `${gridAnchor}
          <a class="article-card" href="${EN_PATH}">
            <img class="article-card-img" src="${IMG_BASE}/al-barari-double-height-living-elevator-cladding.jpg" alt="Ultra-Luxury Modern Villa Fit-Out in Al Barari Dubai: Full Built Architectural Execution" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">Al Barari, Dubai · Ultra-Luxury Modern Villa</span>
              <h3>Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai: Full Built Architectural Execution</h3>
              <p>Private Al Barari residence executed alongside the main construction contractor (100% of built interior fit-out, excluding loose furniture): double-height fluted &amp; curved MDF/wood cladding, sculpted oval dark-mirror gypsum ceilings, black shadow gaps, poolside bar &amp; backlit stone TV lounge.</p>
              <div class="article-card-meta">
                <span>8 min read</span> • <span>Read Case Study →</span>
              </div>
            </div>
          </a>`;
    html = mustReplace(html, gridAnchor, newCard, rel);
  }
  write(rel, html);
}

// 8. AR Insights Hub
{
  const rel = 'ar/insights/index.html';
  let html = read(rel);
  if (!html.includes(AR_PATH)) {
    html = updateJsonLd(html, rel, (obj) => {
      const col = obj['@graph'].find((n) => n['@type'] === 'CollectionPage');
      if (!col || !Array.isArray(col.hasPart)) throw new Error('CollectionPage.hasPart missing in AR insights');
      col.hasPart.push({
        '@type': 'Article',
        name: 'تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي: تشطيب معماري متكامل',
        url: AR_URL
      });
    });

    const gridAnchor = '<section class="section"><div class="insights-grid">';
    const newCard = `${gridAnchor}
          <a class="article-card" href="${AR_PATH}">
            <img class="article-card-img" src="${IMG_BASE}/al-barari-double-height-living-elevator-cladding.jpg" alt="تنفيذ فيت آوت فيلا مودرن فاخرة في البراري دبي: تشطيب معماري متكامل" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">البراري، دبي · فيلا مودرن فاخرة</span>
              <h3>تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي: تشطيب معماري متكامل</h3>
              <p>فيلا خاصة في البراري بدبي نُفّذت بالتعاون مع المقاول الرئيسي (100% من التشطيب المعماري المبني باستثناء الأثاث المنفصل): تكسيات MDF وخشب مضلع ومنحني بارتفاع مزدوج، أسقف جبسية بيضاوية ومنحنية بفواصل ظل، بار المسبح وصالة تلفاز حجرية مضاءة.</p>
              <div class="article-card-meta">
                <span>قراءة 8 دقائق</span> • <span>اقرأ دراسة الحالة ←</span>
              </div>
            </div>
          </a>`;
    html = mustReplace(html, gridAnchor, newCard, rel);
  }
  write(rel, html);
}

// 9. Cross-link pills on interior-fit-out & villa-fit-out (EN + AR)
for (const cfg of [
  {
    rel: 'services/interior-fit-out/index.html',
    anchor: '<a href="/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Moroccan Decor, Hand Carving &amp; GRG/GRC</a>',
    add: `<a href="${EN_PATH}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Al Barari, Dubai Modern Villa Case Study</a>`,
    check: EN_PATH
  },
  {
    rel: 'ar/services/interior-fit-out/index.html',
    anchor: '<a href="/ar/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">الديكور المغربي والنقش اليدوي وأعمال GRG/GRC</a>',
    add: `<a href="${AR_PATH}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">فيلا البراري المودرن الفاخرة (دبي)</a>`,
    check: AR_PATH
  },
  {
    rel: 'services/villa-fit-out/index.html',
    anchor: '<a href="/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Calcium Silicate Board Works</a>',
    add: `<a href="${EN_PATH}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Al Barari, Dubai Modern Villa Case Study</a>`,
    check: EN_PATH
  },
  {
    rel: 'ar/services/villa-fit-out/index.html',
    anchor: '<a href="/ar/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">أعمال ألواح السيليكات الكلسية</a>',
    add: `<a href="${AR_PATH}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">فيلا البراري المودرن الفاخرة (دبي)</a>`,
    check: AR_PATH
  }
]) {
  let html = read(cfg.rel);
  if (!html.includes(cfg.check)) {
    html = mustReplace(html, cfg.anchor, cfg.anchor + cfg.add, cfg.rel);
    write(cfg.rel, html);
  }
}

// 10. Update sitemap.xml (replace villa.webp on mdf-hdf EN/AR + append Al Barari EN/AR -> 78 URLs)
{
  const rel = 'sitemap.xml';
  let xml = read(rel);

  const enMdfOld = `  <url>
    <loc>https://nasaqfitout.ae/services/mdf-hdf-wall-cladding/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="https://nasaqfitout.ae/services/mdf-hdf-wall-cladding/"/>
    <xhtml:link rel="alternate" hreflang="ar" href="https://nasaqfitout.ae/ar/services/mdf-hdf-wall-cladding/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://nasaqfitout.ae/services/mdf-hdf-wall-cladding/"/>
    <lastmod>2026-12-18</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/villa.webp</image:loc>`;
  const enMdfNew = enMdfOld
    .replace('<lastmod>2026-12-18</lastmod>', '<lastmod>2026-12-19</lastmod>')
    .replace('https://nasaqfitout.ae/assets/villa.webp', `https://nasaqfitout.ae${IMG_BASE}/al-barari-double-height-fluted-wood-tv-wall.jpg`);
  if (xml.includes(enMdfOld)) xml = mustReplace(xml, enMdfOld, enMdfNew, rel);

  const arMdfOld = `  <url>
    <loc>https://nasaqfitout.ae/ar/services/mdf-hdf-wall-cladding/</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="https://nasaqfitout.ae/ar/services/mdf-hdf-wall-cladding/"/>
    <xhtml:link rel="alternate" hreflang="en" href="https://nasaqfitout.ae/services/mdf-hdf-wall-cladding/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://nasaqfitout.ae/services/mdf-hdf-wall-cladding/"/>
    <lastmod>2026-12-18</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/villa.webp</image:loc>`;
  const arMdfNew = arMdfOld
    .replace('<lastmod>2026-12-18</lastmod>', '<lastmod>2026-12-19</lastmod>')
    .replace('https://nasaqfitout.ae/assets/villa.webp', `https://nasaqfitout.ae${IMG_BASE}/al-barari-double-height-fluted-wood-tv-wall.jpg`);
  if (xml.includes(arMdfOld)) xml = mustReplace(xml, arMdfOld, arMdfNew, rel);

  if (!xml.includes(EN_URL)) {
    const newEntries = `  <url>
    <loc>${EN_URL}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${EN_URL}"/>
    <xhtml:link rel="alternate" hreflang="ar" href="${AR_URL}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${EN_URL}"/>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.90</priority>
    <image:image>
      <image:loc>https://nasaqfitout.ae${IMG_BASE}/al-barari-double-height-living-elevator-cladding.jpg</image:loc>
      <image:title>Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai — Double-Height Fluted Wood Cladding &amp; Ceilings</image:title>
    </image:image>
    <image:image>
      <image:loc>https://nasaqfitout.ae${IMG_BASE}/al-barari-oval-recessed-gypsum-ceiling-chandelier.jpg</image:loc>
      <image:title>Sculpted Oval Dark-Mirror Gypsum Ceiling &amp; Black Shadow Gap in Al Barari, Dubai</image:title>
    </image:image>
    <image:image>
      <image:loc>https://nasaqfitout.ae${IMG_BASE}/al-barari-poolside-bar-backlit-marble-fluted-counter.jpg</image:loc>
      <image:title>Poolside Bar with Backlit Marble Arch &amp; Fluted Curved Counter in Al Barari, Dubai</image:title>
    </image:image>
  </url>
  <url>
    <loc>${AR_URL}</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="${AR_URL}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${EN_URL}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${EN_URL}"/>
    <lastmod>2026-12-19</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.90</priority>
    <image:image>
      <image:loc>https://nasaqfitout.ae${IMG_BASE}/al-barari-double-height-living-elevator-cladding.jpg</image:loc>
      <image:title>تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي — تكسيات خشبية وMDF مضلعة مزدوجة الارتفاع</image:title>
    </image:image>
    <image:image>
      <image:loc>https://nasaqfitout.ae${IMG_BASE}/al-barari-oval-recessed-gypsum-ceiling-chandelier.jpg</image:loc>
      <image:title>تجويف سقف جبسي بيضاوي بمرآة داكنة وقنوات ظل سوداء في البراري، دبي</image:title>
    </image:image>
  </url>
</urlset>`;
    xml = mustReplace(xml, '</urlset>', newEntries, rel);
  }
  write(rel, xml);
}

// 11. Update llms.txt
{
  const rel = 'llms.txt';
  let txt = read(rel);
  if (!txt.includes(EN_URL)) {
    const enAnchor = '## Featured Real-World Project Handover: Saadiyat Island (72-Hour Delivery)';
    const enBlock = `## Featured Ultra-Luxury Modern Villa Fit-Out: Al Barari, Dubai (Full Built Execution Alongside Main Contractor)
- **Project**: Private Ultra-Luxury Modern Villa, Al Barari, Dubai (Completed & Handed Over — Homeowner & Main Contractor Confidential)
- **Contract Role**: Specialist interior fit-out execution partner working alongside the main construction contractor
- **Exact Built Scope**: 100% of the built architectural interior fit-out visible on site (excluding loose furniture) — double-height fluted and curved-radius MDF/wood wall cladding (TV feature wall, two-level elevator core, upper mezzanine panelling, concealed-hinge flush corridor doors), sculpted curved gypsum ceilings with elliptical dark-mirror recesses, continuous curved-corner black shadow-gap channels, structural chandelier bracing, poolside bar/pantry architectural build (curved backlit marble & wood arch, fluted curved bar island), private backlit stone-and-fluted-wood TV lounge, and Level-5 painting.
- **Case Study URL (English)**: [Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai](${EN_URL})
- **Case Study URL (Arabic)**: [تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي](${AR_URL})

${enAnchor}`;
    txt = mustReplace(txt, enAnchor, enBlock, rel);

    const arAnchor = '## دراسات الحالة والمشاريع المنفذة واقعياً (بالعربية)';
    const arBlock = `${arAnchor}
- [دراسة حالة فيلا مودرن فاخرة في البراري، دبي (تنفيذ معماري متكامل بالتعاون مع المقاول الرئيسي)](${AR_URL}): تنفيذ 100% من الفيت آوت المعماري المبني (باستثناء الأثاث المنفصل) — تكسيات MDF وخشب مضلع ومنحني بارتفاع مزدوج، أبواب مخفية، أسقف جبسية منحنية وتجاويف بيضاوية بمرايا داكنة، قنوات ظل سوداء، بار المسبح وصالة التلفاز الحجرية المضاءة.`;
    txt = mustReplace(txt, arAnchor, arBlock, rel);
    write(rel, txt);
  }
}

// 12. Update ai-catalog.json and copy to .well-known/ai-catalog.json
{
  const rel = 'ai-catalog.json';
  const catalog = JSON.parse(read(rel));
  const entry = catalog.entries.find((e) => e.identifier === 'urn:air:nasaqfitout.ae:knowledge:llms-txt');
  if (!entry) throw new Error('llms-txt entry not found in ai-catalog.json');

  const addUnique = (arr, items) => {
    for (const item of items) {
      if (!arr.includes(item)) arr.push(item);
    }
  };
  addUnique(entry.capabilities, [
    'AlBarariDubaiVillaFitOut',
    'UltraLuxuryModernVillaFitOut',
    'DoubleHeightFlutedMdfCladding',
    'CurvedGypsumCeilingsShadowGap',
    'MainContractorFitOutSubcontracting'
  ]);
  addUnique(entry.tags, [
    'al-barari-dubai',
    'ultra-luxury-modern-villa',
    'curved-gypsum-ceilings',
    'shadow-gap-ceilings',
    'main-contractor-partner'
  ]);
  addUnique(entry.representativeQueries, [
    'Luxury modern villa fit out contractor Al Barari Dubai',
    'Double height fluted MDF wood wall cladding contractor Dubai Abu Dhabi',
    'Curved gypsum ceiling oval recess shadow gap contractor UAE',
    'Interior fit out subcontractor for main construction contractors Dubai Abu Dhabi',
    'شركة تنفيذ فيت آوت فيلا مودرن فاخرة في البراري دبي',
    'مقاول تكسيات خشب وMDF مضلعة بارتفاع مزدوج في دبي وأبوظبي'
  ]);

  const serialized = JSON.stringify(catalog, null, 2) + '\n';
  write(rel, serialized);
  write('.well-known/ai-catalog.json', serialized);
}

console.log('All Al Barari integrations completed cleanly!');
