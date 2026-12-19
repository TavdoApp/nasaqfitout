/**
 * NASAQ Safe Visibility & Accuracy Update Script — 19 Dec 2026
 * Implements Tasks 1–6 while STRICTLY protecting all existing ranking URLs, Titles, and H1s.
 */

const fs = require('fs');
const path = require('path');

const DIST = path.join(__dirname, '..', 'dist');

const FACT_BLOCK_EN = `NASAQ Interior Design Implementation Works L.L.C – S.P.C (نسق) — Abu Dhabi interior fit-out and decoration execution contractor. Full fit-out execution — specialists in classical and art works: gypsum board, false and acoustic ceilings, interior, glass and acoustic partitions, MDF/HDF internal wall cladding and wall decorations (ديكورات جدارية), classical/neoclassical mouldings and boiserie, arches, cornices, ceiling roses and pillars, GRG/GRC decorative works, decorative painting, Moroccan zellige and ceramic tiles, hand carving and bespoke mould making, custom woodwork, painting, finishing, wallpaper and flooring, villa/office/commercial fit-out from approved drawings and BOQ to handover. NASAQ team — 11 years experience under Ossama Tbili's lead. Registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229). Abu Dhabi, UAE · +971 50 533 4861 · info@nasaqfitout.ae · nasaqfitout.ae · Instagram @nasaq.fitout`;

const FACT_BLOCK_AR = `شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م (نسق) — مقاول تنفيذ فيت آوت وديكور داخلي في أبوظبي. تنفيذ فيت آوت متكامل — متخصصون في الأعمال الكلاسيكية والفنية: ألواح الجبس بورد، الأسقف المستعارة والصوتية، القواطع الداخلية والزجاجية والصوتية، التكسيات الجدارية الداخلية MDF وHDF والديكورات الجدارية، البانوهات والبوازيري الكلاسيكية والنيوكلاسيك، الأقواس والكرانيش وصرر الأسقف والأعمدة، أعمال GRG وGRC الديكورية، الدهانات الديكورية، الزليج المغربي وبلاط السيراميك، النقش والنحت اليدوي وصناعة قوالب السيليكون المخصصة، النجارة المخصصة، الدهانات والتشطيب، ورق الجدران والأرضيات، وفيت آوت الفلل والمكاتب والمساحات التجارية من المخططات المعتمدة وجداول الكميات حتى التسليم. فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي. مورّد مسجّل لدى حكومة أبوظبي (رقم المورّد في منصة ADGPG: 208229). أبوظبي، الإمارات · +971 50 533 4861 · info@nasaqfitout.ae · nasaqfitout.ae · إنستغرام @nasaq.fitout`;

const WARRANTY_EN = `Moroccan-style decorative work warranted for over 50 years. Gypsum board work warranted 5–15 years depending on material quality selected (standard 5–10 years, premium 10–15 years). Exact warranty terms confirmed in writing per project.`;
const WARRANTY_AR = `الأعمال الديكورية بالطراز المغربي مكفولة لأكثر من 50 عاماً. أعمال الجبس بورد مكفولة لمدة 5 إلى 15 عاماً حسب جودة المواد المختارة (القياسية 5–10 أعوام، الممتازة 10–15 عاماً). تُؤكَّد شروط الضمان الدقيقة كتابياً لكل مشروع.`;

const changedFiles = [];

function readDist(rel) {
  return fs.readFileSync(path.join(DIST, rel), 'utf8');
}

function writeDist(rel, content) {
  fs.writeFileSync(path.join(DIST, rel), content, 'utf8');
  changedFiles.push('dist/' + rel);
}

function mustReplace(str, target, replacement, label) {
  if (!str.includes(target)) {
    throw new Error(`Anchor NOT FOUND in [${label}]: ${target.slice(0, 140)}`);
  }
  return str.split(target).join(replacement);
}

function replaceIfPresent(str, target, replacement) {
  return str.includes(target) ? str.split(target).join(replacement) : str;
}

// Helper to clean Arabic JSON-LD business node (remove unconfirmed hours, 1,000s, align team wording)
function cleanArSchemaBlock(html) {
  let out = html;
  out = replaceIfPresent(
    out,
    '"@type":"HomeAndConstructionBusiness","@id":"https://nasaqfitout.ae/#business"',
    '"@type":["HomeAndConstructionBusiness","GeneralContractor"],"@id":"https://nasaqfitout.ae/#business"'
  );
  out = replaceIfPresent(
    out,
    '"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"08:00","closes":"18:00"}],',
    ''
  );
  out = replaceIfPresent(
    out,
    '"فريق عمل بخبرة تفوق 11 عاماً في الإمارات","آلاف المشاريع المنفذة عبر الإمارات السبع"',
    '"فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي","مورّد مسجّل لدى حكومة أبوظبي (ADGPG: 208229)","تكسيات جدارية MDF وHDF","ديكور مغربي ونقش ونحت يدوي","أعمال GRG وGRC","زليج مغربي","قواطع زجاجية وصوتية"'
  );
  return out;
}

// =========================================================================
// 1. ALIGN YESTERDAY'S 2 NEW SERVICES (MDF/HDF & CALCIUM SILICATE, EN + AR)
// =========================================================================
{
  // MDF/HDF EN
  let s = readDist('services/mdf-hdf-wall-cladding/index.html');
  s = mustReplace(s,
    'MDF &amp; HDF Wall Cladding &amp; Feature Walls Abu Dhabi | NASAQ',
    'MDF &amp; HDF Wall Cladding Abu Dhabi | ديكورات جدارية | NASAQ',
    'mdf EN title'
  );
  s = mustReplace(s,
    'Our in-house craftsmen — combining 14 years of craft experience (including 11+ continuous years on UAE sites) — coordinate MDF/HDF wall cladding alongside gypsum ceilings, partitions, classical mouldings, electrical conduits, and Level-5 painting under one accountable team.',
    'In-house Moroccan craftsmen — NASAQ team with 11 years experience under Ossama Tbili&#39;s lead — coordinate MDF/HDF wall cladding, decorative wall panels, and TV wall cladding alongside gypsum ceilings, partitions, classical mouldings, electrical conduits, and Level-5 painting under one accountable team.',
    'mdf EN team'
  );
  s = mustReplace(s,
    '<a href="/services/wall-mouldings-boiserie/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Wall Mouldings &amp; Boiserie</a>',
    '<a href="/services/wall-mouldings-boiserie/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Wall Mouldings &amp; Boiserie</a><a href="/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Moroccan Decor, Hand Carving &amp; GRG/GRC</a>',
    'mdf EN crosslink'
  );
  writeDist('services/mdf-hdf-wall-cladding/index.html', s);

  // MDF/HDF AR
  s = readDist('ar/services/mdf-hdf-wall-cladding/index.html');
  s = mustReplace(s,
    'تكسيات جدارية MDF وHDF وديكورات جدارية في أبوظبي | نسق',
    'تكسيات جدارية MDF وHDF في أبوظبي | ديكورات جدارية | نسق',
    'mdf AR title'
  );
  s = mustReplace(s,
    'فريق حرفي متكامل يجمع خبرة 14 عاماً منها أكثر من 11 عاماً متواصلة في مواقع الإمارات، ينفّذ تكسيات MDF/HDF بالتنسيق المباشر مع الجبس بورد والأسقف والقواطع والكهرباء والدهانات تحت إدارة واحدة.',
    'حرفيون مغاربة داخل الشركة — فريق نسق بخبرة 11 عاماً بقيادة أسامة التبيلي — ينفّذون كسوة جدران MDF وHDF والديكورات الجدارية بالتنسيق المباشر مع الجبس بورد والأسقف والقواطع والكهرباء والدهانات تحت إدارة واحدة.',
    'mdf AR team'
  );
  s = mustReplace(s,
    '<a href="/ar/services/wall-mouldings-boiserie/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">بانوهات وبوازيري الجدران</a>',
    '<a href="/ar/services/wall-mouldings-boiserie/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">بانوهات وبوازيري الجدران</a><a href="/ar/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">الديكور المغربي والنقش اليدوي وأعمال GRG/GRC</a>',
    'mdf AR crosslink'
  );
  writeDist('ar/services/mdf-hdf-wall-cladding/index.html', s);

  // Calcium Silicate EN
  s = readDist('services/calcium-silicate-board-works/index.html');
  s = mustReplace(s,
    'Our in-house craftsmen — backed by 14 years of craft experience (including 11+ continuous years on UAE sites) — execute calcium silicate ceilings and partitions alongside gypsum board works, MDF/HDF cladding, tiling prep, and painting.',
    'NASAQ team — 11 years experience under Ossama Tbili&#39;s lead — executing calcium silicate ceilings and partitions alongside gypsum board works, MDF/HDF wall cladding, tiling prep, and painting under one coordinated team.',
    'calcium EN team'
  );
  s = mustReplace(s,
    '<a href="/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">MDF &amp; HDF Wall Cladding</a>',
    '<a href="/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">MDF &amp; HDF Wall Cladding</a><a href="/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Moroccan Decor &amp; GRG/GRC</a>',
    'calcium EN crosslink'
  );
  writeDist('services/calcium-silicate-board-works/index.html', s);

  // Calcium Silicate AR
  s = readDist('ar/services/calcium-silicate-board-works/index.html');
  s = mustReplace(s,
    'فريق حرفي بخبرة 14 عاماً منها أكثر من 11 عاماً متواصلة في مواقع الإمارات، ينفّذ أعمال السيليكات الكلسية بالتكامل مع الجبس بورد والأسقف المعلقة وتكسيات MDF/HDF وتجهيز الأسطح والدهانات.',
    'فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي — ينفّذ أعمال السيليكات الكلسية بالتكامل مع الجبس بورد والأسقف المعلقة وتكسيات MDF/HDF وتجهيز الأسطح والدهانات.',
    'calcium AR team'
  );
  s = mustReplace(s,
    '<a href="/ar/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">تكسيات جدارية MDF وHDF</a>',
    '<a href="/ar/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">تكسيات جدارية MDF وHDF</a><a href="/ar/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">الديكور المغربي وأعمال GRG/GRC</a>',
    'calcium AR crosslink'
  );
  writeDist('ar/services/calcium-silicate-board-works/index.html', s);
}

// =========================================================================
// 2. HOMEPAGE (EN + AR) — PROTECT URL, TITLE, H1, HERO & CASE STUDIES!
// =========================================================================
{
  // EN Homepage
  let s = readDist('index.html');
  // JSON-LD: GeneralContractor + remove unverified rating & unconfirmed openingHours + clean team & NOC claims
  s = mustReplace(s,
    '"@type":"HomeAndConstructionBusiness","@id":"https://nasaqfitout.ae/#business"',
    '"@type":["HomeAndConstructionBusiness","GeneralContractor"],"@id":"https://nasaqfitout.ae/#business"',
    'home EN type'
  );
  s = mustReplace(s,
    '"description":"NASAQ is an Abu Dhabi-based contractor specializing in complete interior fit-out and decoration execution, delivering decorative ceilings, custom woodwork, feature walls, mouldings, interior partitions, and turnkey finishing for villas and commercial spaces across the UAE."',
    '"description":"Full fit-out execution — specialists in classical and art works: gypsum board, false and acoustic ceilings, interior, glass and acoustic partitions, MDF/HDF internal wall cladding and wall decorations, classical/neoclassical mouldings and boiserie, arches, cornices, ceiling roses and pillars, GRG/GRC decorative works, decorative painting, Moroccan zellige and ceramic tiles, hand carving and bespoke mould making, custom woodwork, wallpaper and flooring. NASAQ team — 11 years experience under Ossama Tbili\'s lead. Registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229)."',
    'home EN desc'
  );
  s = mustReplace(s,
    '"openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],"opens":"08:00","closes":"18:00"}],',
    '',
    'home EN hours'
  );
  s = mustReplace(s,
    '"aggregateRating":{"@type":"AggregateRating","ratingValue":"4.7","reviewCount":"3","bestRating":"5"},',
    '',
    'home EN rating'
  );
  s = mustReplace(s,
    '"11+ years UAE interior fit-out team execution","1000s of completed projects across UAE"',
    '"NASAQ team — 11 years experience under Ossama Tbili\'s lead","Registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229)","MDF & HDF internal wall cladding","Moroccan decor & hand carving","Bespoke silicone mould making","Arches, cornices, ceiling roses and pillars","GRG/GRC decorative works","Moroccan zellige and ceramic tiles","Glass and acoustic partitions","Acoustic ceilings","Decorative painting, wallpaper and flooring"',
    'home EN knowsAbout'
  );
  s = mustReplace(s,
    'NASAQ Interior Design Implementation Works – L.L.C – S.P.C is recognized as a premier certified interior contractor in Abu Dhabi. Licensed by ADDED, registered on the TAMM platform for municipal execution permits, and fully compliant with Abu Dhabi Civil Defence (ADCD) codes, NASAQ brings 11+ continuous years of hands-on UAE site experience executing luxury villas and corporate offices without subcontracting dilution.',
    'NASAQ Interior Design Implementation Works L.L.C – S.P.C is an Abu Dhabi interior fit-out and decoration execution contractor offering full fit-out execution — specialists in classical and art works — backed by NASAQ team (11 years experience under Ossama Tbili\'s lead) and registered as an Abu Dhabi Government supplier (ADGPG Supplier No. 208229).',
    'home EN faq6 jsonld'
  );
  s = mustReplace(s,
    'helping evaluate project feasibility and municipal compliance before construction.',
    'helping evaluate project feasibility, material specifications, and scope before site execution.',
    'home EN faq7 jsonld'
  );
  s = mustReplace(s,
    'Extremely low-cost fit-out bids usually cut corners on fire-rated drywall materials, lack TAMM municipal approvals, omit Civil Defence compliance, and lead to costly ceiling cracking and project handover delays.',
    'Extremely low-cost fit-out bids usually cut corners on framing thickness, board grade in humid areas, and Level-5 joint finishing, leading to ceiling sagging, cracking, and costly rework.',
    'home EN faq8 jsonld'
  );
  // Visible approach copy: remove authority approval claim + strengthen positioning
  s = mustReplace(s,
    'and coordinate MEP &amp; authority approvals through final handover.</p>',
    'and execute complete residential and commercial fit-outs from approved drawings, BOQ, or reference photos through final handover. NASAQ team — 11 years experience under Ossama Tbili\'s lead. Registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229).</p>',
    'home EN approach'
  );
  // Expand homepage .services grid from 9 to 12 (symmetrical 4x3) including Task 2 MDF/HDF + Moroccan Decor!
  s = mustReplace(s,
    '<a href="/services/residential-fit-out/"><span class="number">09</span><h3>Residential fit-out</h3><p>Spaces built around the way you live, for apartments, penthouses and townhouses.</p><span class="textlink">Explore service</span></a></div></section>',
    '<a href="/services/residential-fit-out/"><span class="number">09</span><h3>Residential fit-out</h3><p>Spaces built around the way you live, for apartments, penthouses and townhouses.</p><span class="textlink">Explore service</span></a><a href="/services/wall-mouldings-boiserie/"><span class="number">10</span><h3>Wall mouldings &amp; boiserie</h3><p>Classical French boiserie, wall frames, TV feature walls, and hidden LED coves.</p><span class="textlink">Explore service</span></a><a href="/services/mdf-hdf-wall-cladding/"><span class="number">11</span><h3>MDF &amp; HDF wall cladding</h3><p>Internal MDF and HDF wall decorations, fluted panels, TV walls, majlis panelling and hidden doors.</p><span class="textlink">Explore service</span></a><a href="/services/moroccan-decor-hand-carving-grg/"><span class="number">12</span><h3>Moroccan decor, hand carving &amp; GRG/GRC</h3><p>Hand carving (نقش ونحت), bespoke silicone moulds, arches, cornices, ceiling roses, pillars, GRG/GRC and zellige.</p><span class="textlink">Explore service</span></a></div><div style="margin-top:28px;text-align:center;"><a class="textlink" href="/services/" style="font-weight:600;color:#764d20;">Explore all 15 capabilities including Calcium Silicate Boards, Glass Partitions, Decorative Painting, Wallpaper &amp; Flooring →</a></div></section>',
    'home EN services grid'
  );
  // Update Decoration Scope cards on homepage with Task 5 confirmed services
  s = mustReplace(s,
    '<p>Multi-tier false ceilings, perimeter shadow gaps, indirect LED cove recesses, decorative plaster cornices, and flush linear AC diffuser integration.</p>',
    '<p>Multi-tier false and acoustic ceilings, perimeter shadow gaps, indirect LED coves, plus hand-drawn arches, cornices, ceiling roses and decorative pillars.</p>',
    'home EN deco card 1'
  );
  s = mustReplace(s,
    '<span class="sector-pill">Architectural Cornices</span>',
    '<span class="sector-pill">Acoustic Ceilings</span><span class="sector-pill">Arches, Cornices &amp; Roses</span>',
    'home EN deco card 1 pills'
  );
  s = mustReplace(s,
    '<p>Statement accent walls, textured stucco, Venetian plaster, architectural stone veneers, and 3D textured panel systems tailored for living areas and executive suites.</p>',
    '<p>MDF &amp; HDF internal wall cladding (ديكورات جدارية), GRG/GRC decorative works, hand carving and bespoke silicone mould making, and Moroccan zellige and ceramic tiles.</p>',
    'home EN deco card 2'
  );
  s = mustReplace(s,
    '<span class="sector-pill">Decorative Plaster</span>\n        <span class="sector-pill">Stone Veneers</span>\n        <span class="sector-pill">3D Wall Panels</span>',
    '<span class="sector-pill">MDF/HDF Cladding</span>\n        <span class="sector-pill">GRG/GRC &amp; Hand Carving</span>\n        <span class="sector-pill">Moroccan Zellige</span>',
    'home EN deco card 2 pills'
  );
  s = mustReplace(s,
    '<p>Level-5 ultra-smooth surface preparation, microcement applications, limewash textures, moisture-resistant washable coatings, and flawless architectural paint.</p>',
    '<p>Level-5 interior painting, bespoke decorative painting finishes, architectural wallpaper installation, and precision flooring coordination.</p>',
    'home EN deco card 5'
  );
  s = mustReplace(s,
    '<span class="sector-pill">Microcement</span>\n        <span class="sector-pill">Surface Finishing</span>',
    '<span class="sector-pill">Decorative Painting</span>\n        <span class="sector-pill">Wallpaper &amp; Flooring</span>',
    'home EN deco card 5 pills'
  );
  s = mustReplace(s,
    '<p>High-STC acoustic drywall partitions, fire-rated and moisture-resistant wall assemblies, and large-format porcelain and marble architectural wall cladding.</p>',
    '<p>Acoustic drywall partitions, office glass and aluminium partitions, moisture-proof calcium silicate board systems, and Moroccan zellige and ceramic tiling.</p>',
    'home EN deco card 6'
  );
  s = mustReplace(s,
    '<span class="sector-pill">Wall Cladding</span>\n        <span class="sector-pill">Drywall Installation</span>',
    '<span class="sector-pill">Glass Partitions</span>\n        <span class="sector-pill">Calcium Silicate Boards</span>',
    'home EN deco card 6 pills'
  );
  // Remove building management gate pass claim in estimator card
  s = mustReplace(s,
    'Includes complete materials, Level-5 Jotun finish, in-wall conduits, building management gate pass handling & dust-free HEPA handover.',
    'Includes complete materials, Level-5 Jotun finish, concealed in-wall conduits, floor protection &amp; clean HEPA handover.',
    'home EN estimator'
  );
  // Guarantee 06: remove work permits claim + insert Task 6 Warranty callout right after guarantees-grid
  s = mustReplace(s,
    'Clear, itemized, trade-by-trade Bill of Quantities. All work permits, logistics, and surface protection are included upfront so you never face hidden invoices or unexpected mid-project charges.',
    'Clear, itemized, trade-by-trade Bill of Quantities covering materials, craftsmanship, logistics, and surface protection upfront so you never face hidden invoices or unexpected mid-project charges.',
    'home EN guarantee 6'
  );
  s = mustReplace(s,
    '      </div>\n    </div>\n  </section>\n  <section class="section" id="featured-saadiyat-villa"',
    `      </div>\n    </div>\n    <div class="callout" style="margin-top:32px;margin-bottom:0;">\n      <h4>Written Workmanship Warranty (Material-Matched)</h4>\n      <p>${WARRANTY_EN}</p>\n    </div>\n  </section>\n  <section class="section" id="featured-saadiyat-villa"`,
    'home EN warranty box'
  );
  // Clients card 4: remove TAMM/ADCD/municipality approval claim
  s = mustReplace(s,
    'Fast-track commercial fit-out, corporate offices, clinics, retail stores, and full coordination for TAMM, ADCD, and municipality authority approvals.',
    'Fast-track commercial fit-out execution for corporate offices, clinics, retail stores, and showrooms delivered cleanly from approved drawings and BOQ to handover.',
    'home EN clients card 4'
  );
  // Visible FAQ cards: remove TAMM/ADCD/municipality claims & update team claim
  s = mustReplace(s,
    'NASAQ Interior Design Implementation Works – L.L.C – S.P.C is recognized as a leading certified interior contractor in Abu Dhabi. NASAQ holds official DED licensing, operates under TAMM municipal permitting, and coordinates directly with Abu Dhabi Civil Defence (ADCD), backed by 11+ continuous years of hands-on UAE site craftsmanship for luxury villas, commercial spaces, and executive offices.',
    'NASAQ Interior Design Implementation Works L.L.C – S.P.C is an Abu Dhabi interior fit-out and decoration execution contractor offering full fit-out execution — specialists in classical and art works. Backed by NASAQ team (11 years experience under Ossama Tbili\'s lead) and registered as an Abu Dhabi Government supplier (ADGPG Supplier No. 208229), we execute villas, offices, and commercial projects from approved drawings and BOQ to handover.',
    'home EN visible faq2'
  );
  s = mustReplace(s,
    'Extremely low-cost fit-out bids usually disguise critical omissions: sub-standard light-gauge metal framing prone to sagging, unrated gypsum in wet areas, omission of TAMM municipal approval fees, and non-compliant MEP works that fail Civil Defence inspection. Certified contractors like NASAQ guarantee long-term durability and full code compliance.',
    'Extremely low-cost fit-out bids usually disguise critical omissions: sub-standard light-gauge metal framing prone to sagging, unrated boards in humid areas, and rushed single-coat jointing that cracks under AC shifts. NASAQ uses specified heavy-gauge framing, material-matched boards, and Level-5 finishing.',
    'home EN visible faq4'
  );
  writeDist('index.html', s);

  // AR Homepage
  s = readDist('ar/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    '"description":"شركة نسق متخصصة في التنفيذ الشامل للتصميم الداخلي والفيت آوت والديكور في أبوظبي والإمارات: أسقف ديكورية، أعمال نجارة خشبية، جدران مميزة، بانوهات جدارية، دهانات وتشطيبات فلل ومقرات تجارية متكاملة."',
    `"description":"${FACT_BLOCK_AR}"`,
    'home AR desc'
  );
  s = mustReplace(s,
    'تُعد شركة نسق لأعمال تنفيذ التصميم الداخلي (NASAQ) من أفضل الشركات المعتمدة في أبوظبي بفضل ترخيصها الرسمي لتنفيذ أعمال الديكور والفيت آوت، واعتمادها لدى منصة تم (TAMM) وبلدية أبوظبي والدفاع المدني، وخبرتها الميدانية لأكثر من 11 عاماً في تنفيذ الفلل والقصور والمكاتب التجارية دون وسطاء.',
    'شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م هي مقاول تنفيذ فيت آوت وديكور داخلي في أبوظبي — تنفيذ فيت آوت متكامل ومتخصصون في الأعمال الكلاسيكية والفنية — بقيادة أسامة التبيلي وخبرة فريق نسق الممتدة لـ 11 عاماً، ومورّد مسجّل لدى حكومة أبوظبي (رقم المورّد في منصة ADGPG: 208229).',
    'home AR faq6 jsonld'
  );
  s = mustReplace(s,
    'وتنسيق الموافقات الرسمية.</p>',
    'وتنفيذ الفلل والمكاتب والمساحات التجارية من المخططات المعتمدة وجداول الكميات حتى التسليم. فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي، ومورّد مسجّل لدى حكومة أبوظبي (ADGPG: 208229).</p>',
    'home AR approach'
  );
  // Expand AR homepage .services grid to 12 (symmetrical 4x3)
  s = mustReplace(s,
    '          <a href="/ar/services/residential-fit-out/">\n            <span class="number">09</span>\n            <h3>التشطيب السكني للشقق</h3>\n            <p>تنفيذ تشطيبات الشقق والبنتهاوس وفقاً لمتطلبات الساكنين ومعايير المطورين الرائدة.</p>\n            <span class="textlink">استكشف الخدمة</span>\n          </a>\n        </div>\n      </section>',
    '          <a href="/ar/services/residential-fit-out/">\n            <span class="number">09</span>\n            <h3>التشطيب السكني للشقق</h3>\n            <p>تنفيذ تشطيبات الشقق والبنتهاوس وفقاً لمتطلبات الساكنين ومعايير المطورين الرائدة.</p>\n            <span class="textlink">استكشف الخدمة</span>\n          </a>\n          <a href="/ar/services/wall-mouldings-boiserie/">\n            <span class="number">10</span>\n            <h3>بانوهات وبوازيري الجدران</h3>\n            <p>إطارات وبانوهات كلاسيكية ونيوكلاسيك وخلفيات تلفاز وإنارة مخفية بتشطيب فائق النعومة.</p>\n            <span class="textlink">استكشف الخدمة</span>\n          </a>\n          <a href="/ar/services/mdf-hdf-wall-cladding/">\n            <span class="number">11</span>\n            <h3>تكسيات جدارية MDF وHDF</h3>\n            <p>ديكورات وتكسيات جدارية داخلية، خلفيات تلفاز، بانوهات مجالس، شرائح مضلعة وأبواب مخفية.</p>\n            <span class="textlink">استكشف الخدمة</span>\n          </a>\n          <a href="/ar/services/moroccan-decor-hand-carving-grg/">\n            <span class="number">12</span>\n            <h3>الديكور المغربي والنقش اليدوي وأعمال GRG/GRC</h3>\n            <p>نقش ونحت يدوي، قوالب سيليكون مخصصة، أقواس وكرانيش وصرر أسقف وأعمدة، أعمال GRG/GRC وزليج مغربي.</p>\n            <span class="textlink">استكشف الخدمة</span>\n          </a>\n        </div>\n        <div style="margin-top:28px;text-align:center;"><a class="textlink" href="/ar/services/" style="font-weight:600;color:#764d20;">استعرض كافة الخدمات بما فيها ألواح السيليكات الكلسية، القواطع الزجاجية، الدهانات الديكورية، ورق الجدران والأرضيات ←</a></div>\n      </section>',
    'home AR services grid'
  );
  // AR Decoration Scope updates (Task 5) + Task 6 Warranty box
  s = mustReplace(s,
    '<p>أسقف مستعارة متعددة المستويات، فواصل الظل (Shadow Gaps)، تجاويف الإضاءة المخفية، كورنيشات جبسية، وتنسيق فتحات التكييف والإنارة الخطية.</p>',
    '<p>أسقف مستعارة وصوتية متعددة المستويات، فواصل الظل (Shadow Gaps)، تجاويف الإضاءة المخفية، إضافةً إلى الأقواس والكرانيش وصرر الأسقف والأعمدة الديكورية.</p>',
    'home AR deco 1'
  );
  s = mustReplace(s,
    '<p>جدران مميزة (Feature Walls)، تشطيبات المايكروسمنت، الجص الإيطالي (Stucco)، تكسيات الأحجار الطبيعية، وألواح الجدران ثلاثية الأبعاد للأجنحة والمجالس.</p>',
    '<p>تكسيات جدارية MDF وHDF (ديكورات جدارية)، أعمال GRG وGRC الديكورية، النقش والنحت اليدوي وصناعة قوالب السيليكون المخصصة، والزليج المغربي وبلاط السيراميك.</p>',
    'home AR deco 2'
  );
  s = mustReplace(s,
    '<p>تجهيز أسطح الجدران والأسقف بمستوى نعومة Level-5، دهانات مايكروسمنت ودهانات ليم واش، دهانات مقاومة للرطوبة وقابلة للغسيل بتشطيبات مثالية.</p>',
    '<p>دهانات داخلية بمستوى نعومة Level-5، دهانات ديكورية فاخرة، تركيب ورق الجدران، وتنفيذ الأرضيات بدقة عالية.</p>',
    'home AR deco 5'
  );
  s = mustReplace(s,
    '<p>قواطع جبسية عازلة للصوت، أنظمة مقاومة للحريق والرطوبة للمطابخ والحمامات، وتكسيات البورسلان والرخام للألواح الكبيرة على الجدران.</p>',
    '<p>قواطع جبسية وصوتية عازلة، قواطع زجاجية وألمنيوم للمكاتب، ألواح السيليكات الكلسية ضد الماء والحريق، وتركيب الزليج المغربي والسيراميك.</p>',
    'home AR deco 6'
  );
  s = mustReplace(s,
    '        </div>\n      </section>\n\n      <section class="section faq-section">',
    `        </div>\n        <div class="callout" style="margin-top:34px;margin-bottom:0;">\n          <h4>ضمان مكتوب حسب جودة المواد المختارة</h4>\n          <p>${WARRANTY_AR}</p>\n        </div>\n      </section>\n\n      <section class="section faq-section">`,
    'home AR warranty box'
  );
  // AR Visible FAQ 6 & 8 + Clients card 4: remove TAMM/permits claims
  s = mustReplace(s,
    'تُعد شركة نسق لأعمال تنفيذ التصميم الداخلي (NASAQ) من أفضل الشركات المعتمدة في أبوظبي؛ حيث تحمل ترخيصاً رسمياً لتنفيذ أعمال الديكور والفيت آوت، ومعتمدة لدى منصة تم (TAMM) وبلدية أبوظبي والدفاع المدني، بخبرة ميدانية تزيد عن 11 عاماً في تنفيذ الفلل والقصور والمقرات الإدارية بأعلى معايير الجودة.',
    'شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م هي مقاول تنفيذ فيت آوت وديكور داخلي في أبوظبي — تنفيذ فيت آوت متكامل ومتخصصون في الأعمال الكلاسيكية والفنية — فريق نسق بخبرة 11 عاماً بقيادة أسامة التبيلي، ومورّد مسجّل لدى حكومة أبوظبي (ADGPG: 208229).',
    'home AR visible faq6'
  );
  s = mustReplace(s,
    'لضمان معايير السلامة والتراخيص البلدية.',
    'لضمان معايير الجودة ومطابقة المواصفات الفنية.',
    'home AR visible faq8'
  );
  s = mustReplace(s,
    'تنفيذ متسارع للمساحات التجارية، المكاتب المؤسسية، العيادات، والمتاجر مع متابعة الموافقات الرسمية واشتراطات الدفاع المدني والبلدية (TAMM).',
    'تنفيذ متسارع للمساحات التجارية، المكاتب المؤسسية، العيادات، والمتاجر وفق المخططات المعتمدة وجداول الكميات حتى التسليم النظيف.',
    'home AR clients card 4'
  );
  writeDist('ar/index.html', s);
}

// =========================================================================
// 3. SERVICES HUB (EN + AR) — PROTECT URL, TITLE, H1!
// =========================================================================
{
  // EN Services Hub
  let s = readDist('services/index.html');
  s = mustReplace(s,
    '"@type":"HomeAndConstructionBusiness","@id":"https://nasaqfitout.ae/#business"',
    '"@type":["HomeAndConstructionBusiness","GeneralContractor"],"@id":"https://nasaqfitout.ae/#business"',
    'services EN type'
  );
  s = mustReplace(s,
    '"url":"https://nasaqfitout.ae/services/calcium-silicate-board-works/","provider":{"@id":"https://nasaqfitout.ae/#business"},"areaServed":{"@type":"AdministrativeArea","name":"Abu Dhabi"}}}]},',
    '"url":"https://nasaqfitout.ae/services/calcium-silicate-board-works/","provider":{"@id":"https://nasaqfitout.ae/#business"},"areaServed":{"@type":"AdministrativeArea","name":"Abu Dhabi"}}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Moroccan Decor, Hand Carving, Bespoke Silicone Moulds, GRG/GRC & Zellige","alternateName":["Moroccan Decor","Hand Carving","Bespoke Silicone Mould Making","Arches Cornices Ceiling Roses Pillars","GRG GRC Decorative Works","Moroccan Zellige Tiles"],"description":"Hand carving and sculpting (نقش ونحت), on-site drawn arches, cornices, ceiling roses and pillars cast in bespoke silicone moulds, GRG/GRC decorative works, and Moroccan zellige and ceramic tiles in Abu Dhabi and UAE.","url":"https://nasaqfitout.ae/services/moroccan-decor-hand-carving-grg/","provider":{"@id":"https://nasaqfitout.ae/#business"},"areaServed":{"@type":"AdministrativeArea","name":"Abu Dhabi"}}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"Decorative Painting, Wallpaper & Flooring","alternateName":["Decorative Painting","Wallpaper Installation","Flooring Contractor"],"description":"Architectural interior painting, bespoke decorative paint finishes, wallpaper installation, and flooring execution across Abu Dhabi.","provider":{"@id":"https://nasaqfitout.ae/#business"},"areaServed":{"@type":"AdministrativeArea","name":"Abu Dhabi"}}}]},',
    'services EN offercatalog'
  );
  // Expand .services grid 12 -> 15 (exact 5x3 symmetrical grid!)
  s = mustReplace(s,
    '<a href="/services/calcium-silicate-board-works/"><span class="number">12</span><h3>Calcium silicate board works</h3><p>Non-combustible, moisture-proof mineral boards for bathroom ceilings, kitchens, fire-rated shafts and semi-exposed soffits.</p><span class="textlink">Explore service</span></a></div></section>',
    '<a href="/services/calcium-silicate-board-works/"><span class="number">12</span><h3>Calcium silicate board works</h3><p>Non-combustible, moisture-proof mineral boards for bathroom ceilings, kitchens, fire-rated shafts and semi-exposed soffits.</p><span class="textlink">Explore service</span></a><a href="/services/moroccan-decor-hand-carving-grg/"><span class="number">13</span><h3>Moroccan decor, hand carving &amp; GRG/GRC</h3><p>Hand carving (نقش ونحت), bespoke silicone moulds, arches, cornices, ceiling roses, pillars, GRG/GRC works and Moroccan zellige tiles.</p><span class="textlink">Explore service</span></a><a href="/contact/?service=decorative-painting-wallpaper-flooring"><span class="number">14</span><h3>Decorative painting, wallpaper &amp; flooring</h3><p>Level-5 interior painting, decorative paint finishes, wallpaper installation and flooring executed alongside full interior fit-out.</p><span class="textlink">Request quotation</span></a><a href="/services/mdf-hdf-wall-cladding/"><span class="number">15</span><h3>Custom woodwork &amp; architectural joinery</h3><p>Bespoke woodwork, fluted timber panels, wardrobe framing and architectural wall elements integrated into residential and commercial spaces.</p><span class="textlink">Explore wall &amp; wood scope</span></a></div></section>',
    'services EN grid 13-15'
  );
  // Align team experience & add warranty on /services/ EN
  s = mustReplace(s,
    'Our fit-out processes combine 11+ years of UAE craftsmanship with strict material specifications and compliance.',
    'Full fit-out execution — specialists in classical and art works. NASAQ team — 11 years experience under Ossama Tbili\'s lead. Registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229).',
    'services EN standards intro'
  );
  s = mustReplace(s,
    '<h3>11+ Years Continuous UAE Experience</h3>\n            <p>Decade-long site presence ensuring deep familiarity with UAE climatic demands, material behavior, and contractor coordination.</p>',
    '<h3>NASAQ Team — 11 Years Experience</h3>\n            <p>NASAQ team — 11 years experience under Ossama Tbili\'s lead — delivering direct execution and specialist subcontracting across Abu Dhabi and the UAE.</p>',
    'services EN feature 1'
  );
  s = mustReplace(s,
    '<h3>Level-5 Finishing & Defect-Free Snagging</h3>\n            <p>Precision joint compounds, embedded fiberglass tapes, and rigorous snagging protocols delivering smooth architectural surfaces.</p>',
    `<h3>Written Workmanship Warranty</h3>\n            <p>${WARRANTY_EN}</p>`,
    'services EN feature 3'
  );
  writeDist('services/index.html', s);

  // AR Services Hub
  s = readDist('ar/services/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    '"url":"https://nasaqfitout.ae/ar/services/calcium-silicate-board-works/","provider":{"@id":"https://nasaqfitout.ae/#business"},"areaServed":{"@type":"AdministrativeArea","name":"أبوظبي"}}}]}]}',
    '"url":"https://nasaqfitout.ae/ar/services/calcium-silicate-board-works/","provider":{"@id":"https://nasaqfitout.ae/#business"},"areaServed":{"@type":"AdministrativeArea","name":"أبوظبي"}}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"الديكور المغربي، النقش والنحت اليدوي، قوالب السيليكون، أعمال GRG/GRC والزليج","alternateName":["ديكور مغربي","نقش ونحت يدوي","قوالب سيليكون مخصصة","أقواس وكرانيش وصرر أسقف وأعمدة","أعمال GRG وGRC","زليج مغربي"],"description":"النقش والنحت اليدوي ورسم الأقواس والكرانيش وصرر الأسقف والأعمدة في الموقع وصبها بقوالب سيليكون مخصصة، مع أعمال GRG وGRC والزليج المغربي وبلاط السيراميك في أبوظبي والإمارات.","url":"https://nasaqfitout.ae/ar/services/moroccan-decor-hand-carving-grg/","provider":{"@id":"https://nasaqfitout.ae/#business"},"areaServed":{"@type":"AdministrativeArea","name":"أبوظبي"}}},{"@type":"Offer","itemOffered":{"@type":"Service","name":"الدهانات الديكورية وورق الجدران والأرضيات","alternateName":["دهانات ديكورية","ورق جدران","أرضيات"],"description":"أعمال الدهانات الديكورية والداخلية Level-5 وتركيب ورق الجدران وتنفيذ الأرضيات ضمن مشاريع الفيت آوت في أبوظبي.","provider":{"@id":"https://nasaqfitout.ae/#business"},"areaServed":{"@type":"AdministrativeArea","name":"أبوظبي"}}}]}]}',
    'services AR offercatalog'
  );
  s = mustReplace(s,
    '<a href="/ar/services/calcium-silicate-board-works/"><span class="number">12</span><h3>أعمال ألواح السيليكات الكلسية</h3><p>ألواح معدنية ضد الماء والحريق لأسقف الحمامات والمطابخ التجارية ومناور الخدمات والأسقف شبه الخارجية.</p><span class="textlink">تفاصيل الخدمة</span></a>',
    '<a href="/ar/services/calcium-silicate-board-works/"><span class="number">12</span><h3>أعمال ألواح السيليكات الكلسية</h3><p>ألواح معدنية ضد الماء والحريق لأسقف الحمامات والمطابخ التجارية ومناور الخدمات والأسقف شبه الخارجية.</p><span class="textlink">تفاصيل الخدمة</span></a><a href="/ar/services/moroccan-decor-hand-carving-grg/"><span class="number">13</span><h3>الديكور المغربي والنقش اليدوي وأعمال GRG/GRC</h3><p>نقش ونحت يدوي، قوالب سيليكون مخصصة، أقواس وكرانيش وصرر أسقف وأعمدة، أعمال GRG وGRC وزليج مغربي.</p><span class="textlink">تفاصيل الخدمة</span></a><a href="/ar/contact/?service=decorative-painting-wallpaper-flooring"><span class="number">14</span><h3>الدهانات الديكورية وورق الجدران والأرضيات</h3><p>دهانات داخلية وديكورية Level-5، تركيب ورق الجدران وتنفيذ الأرضيات ضمن أعمال الفيت آوت المتكاملة.</p><span class="textlink">طلب عرض أسعار</span></a><a href="/ar/services/mdf-hdf-wall-cladding/"><span class="number">15</span><h3>النجارة المخصصة والأعمال الخشبية</h3><p>نجارة معمارية مخصصة، شرائح خشبية مضلعة، وتكسيات وأعمال خشبية متكاملة للفلل والمكاتب.</p><span class="textlink">استعرض نطاق الخشب والتكسيات</span></a>',
    'services AR grid 13-15'
  );
  // Check if AR services has an 11+ years or warranty area — clean any remaining 11+ / 1,000s in body
  s = replaceIfPresent(s, 'بخبرة تفوق 11 عاماً', 'فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي');
  s = replaceIfPresent(s, 'خبرة ميدانية تمتد لأكثر من 11 عاماً', 'فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي');
  writeDist('ar/services/index.html', s);
}

// =========================================================================
// 4. ABOUT & CONTACT (EN + AR) — VERBATIM FACT BLOCK, TEAM WORDING, SCHEMA, WARRANTY
// =========================================================================
{
  // ABOUT EN
  let s = readDist('about/index.html');
  s = mustReplace(s,
    'Specialized UAE interior fit-out and decor team with 11+ years of experience and 1,000s of completed projects delivered across all 7 Emirates.',
    'NASAQ Interior Design Implementation Works L.L.C – S.P.C (Abu Dhabi): full fit-out execution — specialists in classical and art works. NASAQ team — 11 years experience under Ossama Tbili\'s lead. Registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229).'
    , 'about EN meta'
  );
  s = mustReplace(s, 'About NASAQ | 11+ Yrs UAE Fit-Out & Decor Team', 'About NASAQ | Full Fit-Out Execution & Classical Art Specialists Abu Dhabi', 'about EN og title');
  s = mustReplace(s,
    'NASAQ is an interior design implementation and fit-out company in the UAE. Our core execution team has worked continuously across the Emirates for over 11 years, delivering thousands of residential and commercial decor and fit-out projects.',
    `${FACT_BLOCK_EN}`,
    'about EN faq1'
  );
  s = mustReplace(s,
    '{"@type":"Question","name":"How many projects has NASAQ completed across the UAE?","acceptedAnswer":{"@type":"Answer","text":"Over 11+ continuous years of UAE site operations, our team has successfully executed thousands (1,000s) of completed fit-out, gypsum, false ceiling, partition, and interior renovation projects across all seven Emirates."}}',
    `{"@type":"Question","name":"What workmanship warranty does NASAQ provide?","acceptedAnswer":{"@type":"Answer","text":"${WARRANTY_EN}"}}`,
    'about EN faq2 -> warranty'
  );
  s = mustReplace(s,
    '<h1>11+ years of craft.<br>Spaces in harmony.</h1>',
    '<h1>Full fit-out execution.<br>Spaces in harmony.</h1>',
    'about EN h1'
  );
  s = mustReplace(s,
    '<div class="ribbon"><span>11+ Years UAE Experience</span><span>1,000s of Projects Delivered</span><span>Decor & Fit-Out Specialists</span><span>Across All 7 Emirates</span></div>',
    '<div class="ribbon"><span>Full Fit-Out Execution</span><span>Specialists in Classical &amp; Art Works</span><span>NASAQ Team · 11 Years Experience</span><span>ADGPG Supplier No. 208229</span></div>',
    'about EN ribbon'
  );
  s = mustReplace(s,
    '<p>We are a dedicated team who have worked in the UAE for over 11 years, successfully delivering thousands of projects across Abu Dhabi, Dubai, and all seven Emirates. As specialists in decor, interior design implementation, and fit-out, we transform approved drawings and BOQs into physical reality with uncompromising site discipline.</p><p>With more than a decade of active presence on UAE project sites, we bridge the gap between design concepts and handover: managing materials, coordinating site works, and executing architectural details to exacting standards.</p><p>Our licensed activity in Abu Dhabi is <em>Interior Design Implementation Works (Decor)</em>. Our scope covers comprehensive villa fit-out, corporate office interiors, commercial spaces, architectural false ceilings, high-precision gypsum board works, interior drywall partitions, and thoughtful interior renovations.</p>',
    `<div class="callout"><h4>Company Fact Profile</h4><p>${FACT_BLOCK_EN}</p></div><div class="callout"><h4>Written Workmanship Warranty</h4><p>${WARRANTY_EN}</p></div><p>As Moroccan craftsmen and a multi-trade UAE fit-out team, NASAQ engraves, carves, and sculpts decorative elements by hand (نقش ونحت) and fabricates bespoke silicone moulds on site — even where a machine cannot do it — alongside complete modern, neoclassical, and classical execution from approved drawings, 3D renders, BOQ, or reference photos.</p>`,
    'about EN body'
  );
  s = mustReplace(s,
    '<h3>11+ Years of UAE Site Knowledge</h3><p>Having operated continuously for 11+ years across the UAE, our team understands local site conditions, material behavior, and programme coordination inside out.</p><h3>1,000s of Projects Across All 7 Emirates</h3><p>From private luxury villas in Abu Dhabi to prime commercial workplaces in Dubai and residential developments across the Northern Emirates, our crews have executed thousands of spaces to high standards.</p>',
    '<h3>NASAQ Team — 11 Years Experience Under Ossama Tbili&#39;s Lead</h3><p>Our execution team combines 11 years of hands-on UAE site experience under Ossama Tbili\'s lead, understanding local climate demands, material behavior, and disciplined handover across villas, offices, and commercial spaces.</p><h3>Direct Execution, Subcontracting &amp; ADGPG Registration</h3><p>We execute directly for property owners and businesses as well as on a subcontracting basis for interior design studios and main contractors. Registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229).</p>',
    'about EN principles'
  );
  writeDist('about/index.html', s);

  // ABOUT AR
  s = readDist('ar/about/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    'من نحن | فريق فيت آوت وديكور بخبرة 11+ عاماً في الإمارات | نسق',
    'من نحن | شركة نسق لتنفيذ الفيت آوت والأعمال الكلاسيكية والفنية في أبوظبي',
    'about AR title'
  );
  s = mustReplace(s,
    'فريق متخصص في أعمال الفيت آوت وتنفيذ التصميم الداخلي والديكور بخبرة تزيد عن 11 عاماً وآلاف المشاريع المنفذة عبر كافة الإمارات السبع.',
    'شركة نسق لأعمال تنفيذ التصميم الداخلي في أبوظبي — تنفيذ فيت آوت متكامل ومتخصصون في الأعمال الكلاسيكية والفنية. فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي. مورّد مسجّل لدى حكومة أبوظبي (ADGPG: 208229).',
    'about AR meta'
  );
  s = mustReplace(s,
    'نسق هي شركة متخصصة في تنفيذ التصميم الداخلي والديكور والفيت آوت مقرها أبوظبي. يتمتع فريقنا الأساسي بخبرة ميدانية مستمرة في الإمارات تفوق 11 عاماً، مع سجل حافل بإنجاز آلاف المشاريع السكنية والتجارية عبر كافة الإمارات السبع.',
    FACT_BLOCK_AR,
    'about AR faq1'
  );
  s = mustReplace(s,
    '{"@type":"Question","name":"كم عدد المشاريع التي أنجزها فريق نسق عبر الإمارات؟","acceptedAnswer":{"@type":"Answer","text":"على مدار أكثر من 11 عاماً من العمل الميداني المتواصل في الدولة، أنجز فريقنا آلاف المشاريع بنجاح في مجالات الفيت آوت، الجبس بورد، الأسقف المعلقة، القواطع الجدارية، والترميم الداخلي."}}',
    `{"@type":"Question","name":"ما هي شروط الضمان لدى شركة نسق؟","acceptedAnswer":{"@type":"Answer","text":"${WARRANTY_AR}"}}`,
    'about AR faq2'
  );
  s = mustReplace(s,
    '<h1>11+ عاماً من الإتقان الحرفي.<br>مساحات متناغمة.</h1>',
    '<h1>تنفيذ فيت آوت متكامل.<br>مساحات متناغمة.</h1>',
    'about AR h1'
  );
  s = mustReplace(s,
    '<p>نحن فريق متخصص في أعمال الفيت آوت والديكور بخبرة ميدانية تزيد عن 11 عاماً متواصلة في دولة الإمارات العربية المتحدة، مع إنجاز آلاف المشاريع الناجحة عبر كافة الإمارات السبع.</p>',
    '<p>تنفيذ فيت آوت متكامل — متخصصون في الأعمال الكلاسيكية والفنية. فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي، ومورّد مسجّل لدى حكومة أبوظبي (ADGPG: 208229).</p>',
    'about AR intro p'
  );
  s = mustReplace(s,
    '        <span>خبرة ميدانية 11+ عاماً في الإمارات</span>\n        <span>آلاف المشاريع المنفذة بنجاح</span>\n        <span>متخصصون في الديكور والفيت آوت</span>\n        <span>تغطية شاملة للإمارات السبع</span>',
    '        <span>تنفيذ فيت آوت متكامل</span>\n        <span>متخصصون في الأعمال الكلاسيكية والفنية</span>\n        <span>فريق نسق · خبرة 11 عاماً بقيادة أسامة التبيلي</span>\n        <span>مورّد حكومة أبوظبي ADGPG: 208229</span>',
    'about AR ribbon'
  );
  s = mustReplace(s,
    '<p>نحن فريق متكامل عمل في دولة الإمارات لأكثر من 11 عاماً، ونجحنا في تسليم آلاف المشاريع المتميزة في أبوظبي ودبي وكافة الإمارات. وبصفتنا متخصصين في أعمال الديكور وتنفيذ التصميم الداخلي، نحول المخططات المعتمدة وجداول الكميات (BOQ) إلى واقع ملموس بانضباط تام في الموقع وجودة لا تقبل المساومة.</p>\n          <p>يشمل نشاطنا المرخص في أبوظبي <em>أعمال تنفيذ التصميم الداخلي (ديكور)</em>. ويغطي نطاق عملنا تشطيب الفلل السكنية الفاخرة، فيت آوت المكاتب والشركات، المساحات التجارية، الأسقف المستعارة المعلقة، أعمال ألواح الجبس بورد عالية الدقة، القواطع الجدارية العازلة للصوت، وأعمال التجديد والترميم الداخلي.</p>',
    `<div class="callout"><h4>بطاقة التعريف الرسمية لشركة نسق</h4><p>${FACT_BLOCK_AR}</p></div>\n          <div class="callout"><h4>شروط الضمان المكتوب</h4><p>${WARRANTY_AR}</p></div>\n          <p>كحرفيين مغاربة وفريق تنفيذ فيت آوت متكامل، نقوم بالنقش والنحت اليدوي وصناعة قوالب السيليكون المخصصة في الموقع للأقواس والكرانيش وصرر الأسقف والأعمدة حتى في التفاصيل التي تعجز عنها الآلات، إلى جانب التنفيذ الشامل للمخططات المعتمدة وجداول الكميات أو الصور المرجعية.</p>`,
    'about AR body'
  );
  s = mustReplace(s,
    '            <h3>11+ عاماً من الخبرة الميدانية في الإمارات</h3>\n            <p>من خلال عملنا المستمر لأكثر من عقد في مواقع البناء والتشييد بالإمارات، يمتلك فريقنا دراية عميقة بالظروف المناخية وسلوك المواد والتنسيق الهندسي مع مختلف الاستشاريين والمطورين.</p>\n            \n            <h3>آلاف المشاريع المنفذة عبر كافة الإمارات السبع</h3>\n            <p>من الفلل الخاصة الفاخرة في أبوظبي إلى مقرات الشركات في دبي والمشاريع السكنية في الإمارات الشمالية، نفذت كوادرنا آلاف المساحات وفق أعلى المواصفات والمعايير.</p>',
    '            <h3>فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي</h3>\n            <p>يمتلك فريقنا خبرة ميدانية تمتد لـ 11 عاماً بقيادة أسامة التبيلي في مواقع الإمارات، مما يضمن دقة تنفيذية عالية وفهماً عميقاً لسلوك المواد ومناخ الدولة.</p>\n            \n            <h3>تعاقد مباشر ومقاولة باطن ومورّد مسجّل (ADGPG)</h3>\n            <p>ننفّذ المشاريع مباشرةً للملاك والشركات وكذلك كمقاول باطن للمقاولين الرئيسيين ومكاتب التصميم. شركة نسق مورّد مسجّل لدى حكومة أبوظبي (رقم المورّد في منصة ADGPG: 208229).</p>',
    'about AR principles'
  );
  writeDist('ar/about/index.html', s);

  // CONTACT EN — Add LocalBusiness/GeneralContractor JSON-LD + Fact Block + remove gate pass + expand dropdown
  s = readDist('contact/index.html');
  const contactBizEn = JSON.stringify({
    '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'],
    '@id': 'https://nasaqfitout.ae/#business',
    name: 'NASAQ Interior Design Implementation Works – L.L.C – S.P.C',
    alternateName: ['NASAQ', 'نسق'],
    url: 'https://nasaqfitout.ae/',
    logo: 'https://nasaqfitout.ae/assets/logo.svg',
    telephone: '+971505334861',
    email: 'info@nasaqfitout.ae',
    address: { '@type': 'PostalAddress', addressLocality: 'Abu Dhabi', addressRegion: 'Abu Dhabi', addressCountry: 'AE' },
    areaServed: [{ '@type': 'City', name: 'Abu Dhabi' }, { '@type': 'Country', name: 'United Arab Emirates' }],
    sameAs: ['https://www.instagram.com/nasaq.fitout/', 'https://www.linkedin.com/company/nasaq-fitout', 'https://share.google/jD1fYkpZ96pX0pQPN']
  });
  s = mustReplace(s,
    '{"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList"',
    `{"@context":"https://schema.org","@graph":[${contactBizEn},{"@type":"BreadcrumbList"`,
    'contact EN business schema'
  );
  s = mustReplace(s,
    '<p>Have approved 3D designs, architectural drawings, or a BOQ? Send them directly via WhatsApp or email for an itemized quotation.</p></div>',
    `<p>Have approved 3D designs, architectural drawings, BOQ, or a reference photo? Send them directly via WhatsApp or email for an itemized quotation within 24–48 hours.</p><div class="callout" style="margin-top:20px;margin-bottom:0;"><h4>Company Profile</h4><p>${FACT_BLOCK_EN}</p></div></div>`,
    'contact EN fact block'
  );
  s = mustReplace(s,
    '<option value="Residential fit-out">Residential fit-out</option></select>',
    '<option value="Residential fit-out">Residential fit-out</option><option value="MDF &amp; HDF wall cladding">MDF &amp; HDF wall cladding</option><option value="Moroccan decor, hand carving &amp; GRG/GRC">Moroccan decor, hand carving &amp; GRG/GRC</option><option value="Calcium silicate board works">Calcium silicate board works</option><option value="Glass &amp; acoustic partitions">Glass &amp; acoustic partitions</option><option value="Decorative painting, wallpaper &amp; flooring">Decorative painting, wallpaper &amp; flooring</option></select>',
    'contact EN dropdown'
  );
  s = mustReplace(s,
    'Includes complete materials, Level-5 Jotun finish, in-wall conduits, building management gate pass handling & dust-free HEPA handover.',
    'Includes complete materials, Level-5 Jotun finish, concealed in-wall conduits, floor protection &amp; clean HEPA handover.',
    'contact EN estimator'
  );
  writeDist('contact/index.html', s);

  // CONTACT AR
  s = readDist('ar/contact/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    '<p>هل لديك تصميم ثلاثي الأبعاد معتمد (3D) أو مخططات معمارية أو جدول كميات (BOQ)؟ أرسلها مباشرة عبر الواتساب أو البريد الإلكتروني لطلب عرض أسعار تفصيلي.</p>\n        </div>',
    `<p>هل لديك تصميم ثلاثي الأبعاد معتمد (3D) أو مخططات معمارية أو جدول كميات (BOQ) أو صورة مرجعية؟ أرسلها مباشرة عبر الواتساب أو البريد الإلكتروني لطلب عرض أسعار تفصيلي خلال 24–48 ساعة.</p>\n          <div class="callout" style="margin-top:20px;margin-bottom:0;"><h4>بطاقة التعريف الرسمية</h4><p>${FACT_BLOCK_AR}</p></div>\n        </div>`,
    'contact AR fact block'
  );
  s = mustReplace(s,
    '            <option value="تشطيب شقق سكنية">تشطيب شقق سكنية</option>\n          </select>',
    '            <option value="تشطيب شقق سكنية">تشطيب شقق سكنية</option>\n            <option value="تكسيات جدارية MDF وHDF">تكسيات جدارية MDF وHDF</option>\n            <option value="ديكور مغربي ونقش يدوي وأعمال GRG/GRC">ديكور مغربي ونقش يدوي وأعمال GRG/GRC</option>\n            <option value="أعمال ألواح السيليكات الكلسية">أعمال ألواح السيليكات الكلسية</option>\n            <option value="قواطع زجاجية وصوتية">قواطع زجاجية وصوتية</option>\n            <option value="دهانات ديكورية وورق جدران وأرضيات">دهانات ديكورية وورق جدران وأرضيات</option>\n          </select>',
    'contact AR dropdown'
  );
  s = mustReplace(s,
    'يشمل توريد المواد المعتمدة، دهانات جوتن Level-5 الحريرية، تمديد الكابلات الغاطسة، تنسيق تصاريح البوابات الأمنية، وتنظيف الموقع بالكامل.',
    'يشمل توريد المواد المعتمدة، دهانات جوتن Level-5 الحريرية، تمديد الكابلات الغاطسة، حماية الأرضيات، وتسليم الموقع نظيفاً بالكامل.',
    'contact AR estimator'
  );
  writeDist('ar/contact/index.html', s);
}

// =========================================================================
// 5. EXISTING SERVICE PAGES — PROTECT ALL URLs, TITLES & H1s!
//    Surgically remove NOC/gate-pass claims, add Task 2/5/6 items cleanly.
// =========================================================================
{
  // 5a. GYPSUM BOARD WORKS (EN + AR) — #1 RANKING PAGE! PROTECT URL/TITLE/H1!
  let s = readDist('services/gypsum-board-works/index.html');
  s = mustReplace(s,
    'Every detail engineered to Abu Dhabi Municipality, Civil Defence, and international building standards.',
    'Every detail engineered to UAE site execution standards and ASTM C1396 material specifications.',
    'gypsum EN std'
  );
  s = mustReplace(s,
    '<a href="/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">MDF &amp; HDF Wall Cladding</a>',
    '<a href="/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">MDF &amp; HDF Wall Cladding</a><a href="/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Moroccan Decor, Hand Carving &amp; GRG/GRC</a>',
    'gypsum EN links'
  );
  s = mustReplace(s,
    '<!-- NASAQ-SERVICE-ENRICHED-V2-END -->',
    `    <div class="callout" style="margin-top:26px;margin-bottom:0;">\n      <h4>Written Workmanship Warranty (Material-Matched)</h4>\n      <p>${WARRANTY_EN}</p>\n    </div>\n  <!-- NASAQ-SERVICE-ENRICHED-V2-END -->`,
    'gypsum EN warranty'
  );
  // Ensure callout is inside section before </section>
  s = s.replace(
    '  </section>\n    <div class="callout" style="margin-top:26px;margin-bottom:0;">\n      <h4>Written Workmanship Warranty (Material-Matched)</h4>\n      <p>' + WARRANTY_EN + '</p>\n    </div>\n  <!-- NASAQ-SERVICE-ENRICHED-V2-END -->',
    '    <div class="callout" style="margin-top:26px;margin-bottom:0;">\n      <h4>Written Workmanship Warranty (Material-Matched)</h4>\n      <p>' + WARRANTY_EN + '</p>\n    </div>\n  </section>\n<!-- NASAQ-SERVICE-ENRICHED-V2-END -->'
  );
  writeDist('services/gypsum-board-works/index.html', s);

  s = readDist('ar/services/gypsum-board-works/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    'تتمتع فرق نسق بخبرة 11+ عاماً في تثبيت الهياكل المعدنية المتينة',
    'يتمتع فريق نسق — بخبرة 11 عاماً بقيادة أسامة التبيلي — بمهارة عالية في تثبيت الهياكل المعدنية المتينة',
    'gypsum AR team'
  );
  s = mustReplace(s,
    '<a href="/ar/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">تكسيات جدارية MDF وHDF</a>',
    '<a href="/ar/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">تكسيات جدارية MDF وHDF</a><a href="/ar/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">الديكور المغربي والنقش اليدوي وأعمال GRG/GRC</a>',
    'gypsum AR links'
  );
  s = mustReplace(s,
    '  </section>\n<!-- NASAQ-SERVICE-ENRICHED-V2-END -->',
    `    <div class="callout" style="margin-top:26px;margin-bottom:0;">\n      <h4>شروط الضمان المكتوب</h4>\n      <p>${WARRANTY_AR}</p>\n    </div>\n  </section>\n<!-- NASAQ-SERVICE-ENRICHED-V2-END -->`,
    'gypsum AR warranty'
  );
  writeDist('ar/services/gypsum-board-works/index.html', s);

  // 5b. FALSE CEILINGS (EN + AR) — Add acoustic ceilings + cross-links (protect URL/Title/H1!)
  s = readDist('services/false-ceilings/index.html');
  s = mustReplace(s,
    'Every detail engineered to Abu Dhabi Municipality, Civil Defence, and international building standards.',
    'False and acoustic ceiling systems engineered for UAE villas, offices, and commercial interiors.',
    'false-ceilings EN std'
  );
  s = mustReplace(s,
    '<p>Stepped perimeter bulkheads, coffered ceilings, and floating ceiling islands with integrated indirect lighting.</p>',
    '<p>Stepped perimeter bulkheads, acoustic ceilings, coffered ceilings, decorative cornices and ceiling roses, and floating ceiling islands with indirect lighting.</p>',
    'false-ceilings EN acoustic'
  );
  s = mustReplace(s,
    '<a href="/insights/interior-fit-out-cost-uae-guide/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Abu Dhabi & Dubai Ceiling Cost Guide</a>',
    '<a href="/insights/interior-fit-out-cost-uae-guide/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Abu Dhabi &amp; Dubai Ceiling Cost Guide</a><a href="/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Calcium Silicate Wet-Zone Ceilings</a><a href="/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Hand-Carved Cornices, Arches &amp; Ceiling Roses</a>',
    'false-ceilings EN links'
  );
  writeDist('services/false-ceilings/index.html', s);

  s = readDist('ar/services/false-ceilings/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    '<p>أسقف متدرجة، أسقف عائمة، وتفاصيل ظلال محيطية ناعمة (Shadow Gaps) تعكس أحدث اتجاهات العمارة الداخلية.</p>',
    '<p>أسقف متدرجة، أسقف صوتية (Acoustic Ceilings)، أسقف عائمة، كرانيش وصرر أسقف، وتفاصيل ظلال محيطية ناعمة (Shadow Gaps).</p>',
    'false-ceilings AR acoustic'
  );
  s = mustReplace(s,
    '<a href="/ar/insights/interior-fit-out-cost-uae-guide/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">دليل أسعار الأسقف والديكور في الإمارات</a>',
    '<a href="/ar/insights/interior-fit-out-cost-uae-guide/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">دليل أسعار الأسقف والديكور في الإمارات</a><a href="/ar/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">أسقف ألواح السيليكات الكلسية للرطوبة</a><a href="/ar/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">الكرانيش والأقواس وصرر الأسقف اليدوية</a>',
    'false-ceilings AR links'
  );
  writeDist('ar/services/false-ceilings/index.html', s);

  // 5c. INTERIOR PARTITIONS (EN + AR) — Deepen glass & acoustic partitions + remove TAMM/BM claim!
  s = readDist('services/interior-partitions/index.html');
  s = mustReplace(s,
    'Every detail engineered to Abu Dhabi Municipality, Civil Defence, and international building standards.',
    'Gypsum, acoustic, aluminium glass, and demountable office partition systems executed across Abu Dhabi and the UAE.',
    'partitions EN std'
  );
  s = mustReplace(s,
    '<td>Rapid TAMM permit & building management coordination</td>',
    '<td>Aluminium glass, double-glazed &amp; demountable office partitions</td>',
    'partitions EN noc'
  );
  s = mustReplace(s,
    '<a href="/services/gypsum-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">ASTM Gypsum Board Specifications</a>',
    '<a href="/services/gypsum-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">ASTM Gypsum Board Specifications</a><a href="/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Calcium Silicate Fire &amp; Wet Partitions</a><a href="/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">MDF &amp; HDF Wall Cladding</a>',
    'partitions EN links'
  );
  writeDist('services/interior-partitions/index.html', s);

  s = readDist('ar/services/interior-partitions/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    '<td>تنسيق سريع لموافقات إدارة المبنى ومنصة تم</td>',
    '<td>قواطع زجاجية ألمنيوم وقواطع مكاتب قابلة للفك وإعادة التركيب</td>',
    'partitions AR noc'
  );
  s = mustReplace(s,
    '<a href="/ar/services/gypsum-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">مواصفات أعمال الجبس بورد</a>',
    '<a href="/ar/services/gypsum-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">مواصفات أعمال الجبس بورد</a><a href="/ar/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">قواطع ألواح السيليكات الكلسية</a><a href="/ar/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">تكسيات جدارية MDF وHDF</a>',
    'partitions AR links'
  );
  writeDist('ar/services/interior-partitions/index.html', s);

  // 5d. WALL MOULDINGS & BOISERIE (EN + AR) — #1–3 RANKING! PROTECT URL/TITLE/H1, remove NOC/gate-pass & anti-MDF contradiction!
  s = readDist('services/wall-mouldings-boiserie/index.html');
  s = mustReplace(s,
    '"name":"What materials are used for wall mouldings, and why not timber or MDF in the UAE?","acceptedAnswer":{"@type":"Answer","text":"We utilize high-density polyurethane (HDPS) and polymer architectural mouldings. Unlike wood or MDF, high-density polyurethane does not absorb ambient humidity, will not warp or expand under cycling air conditioning, resists termites, and holds crisp neoclassical lines permanently without joint cracking."}',
    '"name":"What materials does NASAQ use for wall mouldings, boiserie, and wall panelling?","acceptedAnswer":{"@type":"Answer","text":"We select the material to fit your design: high-density polyurethane (HDPS) for rapid 72-hour apartment boiserie, hand-run solid gypsum or GRG for bespoke villa cornices and classical frames, and sealed MDF, MR-MDF, or HDF wall cladding for full-height fluted panels, TV walls, and custom wood-veneer feature walls."}',
    'boiserie EN faq2 jsonld'
  );
  s = mustReplace(s,
    '<h3>What materials are used for wall mouldings, and why not timber or MDF in the UAE?</h3>\n        <p>We utilize high-density polyurethane (HDPS) and polymer architectural mouldings. Unlike wood or MDF, high-density polyurethane does not absorb ambient humidity, will not warp or expand under cycling air conditioning, resists termites, and holds crisp neoclassical lines permanently without joint cracking.</p>',
    '<h3>What materials does NASAQ use for wall mouldings, boiserie, and wall panelling?</h3>\n        <p>We select the material to fit your design: high-density polyurethane (HDPS) for rapid 72-hour apartment boiserie, hand-run solid gypsum or GRG for bespoke villa cornices and classical frames, and sealed <a href="/services/mdf-hdf-wall-cladding/" style="color:#764d20;font-weight:600;text-decoration:underline;">MDF &amp; HDF wall cladding</a> for full-height fluted panels, TV walls, and custom wood-veneer feature walls.</p>',
    'boiserie EN faq2 visible'
  );
  s = mustReplace(s,
    '"name":"Do we need building management NOC permits for wall mouldings in Abu Dhabi?","acceptedAnswer":{"@type":"Answer","text":"In major residential developments including Saadiyat Island, Al Reem Island, and Yas Island, decorative wall mouldings and interior painting are treated as non-structural cosmetic works. They require only a routine Building Management Work Permit and Gate Pass, which NASAQ coordinates on behalf of the client."}',
    '"name":"Can NASAQ also hand-carve custom arches, cornices, ceiling roses, and pillars on site?","acceptedAnswer":{"@type":"Answer","text":"Yes. Alongside HDPS and neoclassical wall mouldings, our Moroccan craftsmen hand-carve and sculpt custom arches, cornices, ceiling roses, decorative pillars, and bespoke silicone moulds on site—including GRG/GRC decorative works—to execute any luxury classical design."}',
    'boiserie EN faq4 jsonld'
  );
  s = mustReplace(s,
    '<h3>Do we need building management NOC permits for wall mouldings in Abu Dhabi?</h3>\n        <p>In major residential developments including Saadiyat Island, Al Reem Island, and Yas Island, decorative wall mouldings and interior painting are treated as non-structural cosmetic works. They require only a routine Building Management Work Permit and Gate Pass, which NASAQ coordinates on behalf of the client.</p>',
    '<h3>Can NASAQ also hand-carve custom arches, cornices, ceiling roses, and pillars on site?</h3>\n        <p>Yes. Alongside HDPS and neoclassical wall mouldings, our Moroccan craftsmen hand-carve and sculpt custom arches, cornices, ceiling roses, decorative pillars, and bespoke silicone moulds on site—including <a href="/services/moroccan-decor-hand-carving-grg/" style="color:#764d20;font-weight:600;text-decoration:underline;">Moroccan decor, hand carving &amp; GRG/GRC works</a>—to execute any luxury classical design.</p>',
    'boiserie EN faq4 visible'
  );
  s = mustReplace(s,
    'Our teams are experienced with building management guidelines and security gate passes across Abu Dhabi and Dubai luxury communities.',
    'Our teams work cleanly within residential community quiet hours and floor-protection standards once client building access is arranged.',
    'boiserie EN line 157'
  );
  s = mustReplace(s,
    'Includes complete materials, Level-5 Jotun finish, in-wall conduits, building management gate pass handling & dust-free HEPA handover.',
    'Includes complete materials, Level-5 Jotun finish, concealed in-wall conduits, floor protection &amp; clean HEPA handover.',
    'boiserie EN estimator'
  );
  s = mustReplace(s,
    '<a href="/services/gypsum-board-works/" style="display:inline-block; padding:8px 14px; background:#f7f4ed; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Gypsum Board Works</a>',
    '<a href="/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#f7f4ed; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Moroccan Decor, Hand Carving &amp; GRG/GRC</a>\n      <a href="/services/gypsum-board-works/" style="display:inline-block; padding:8px 14px; background:#f7f4ed; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Gypsum Board Works</a>',
    'boiserie EN moroccan link'
  );
  writeDist('services/wall-mouldings-boiserie/index.html', s);

  s = readDist('ar/services/wall-mouldings-boiserie/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    '"name":"ما هي المواد المستخدمة في بانوهات نسق ولماذا نتفادى الخشب أو الإم دي إف (MDF) في الإمارات؟","acceptedAnswer":{"@type":"Answer","text":"نعتمد حصرياً على البولي يوريثان عالي الكثافة (HDPS) والبوليمر المقاوم للرطوبة. على عكس الخشب المعرض للتمدد والانكماش والشروخ بسبب تفاوت درجات التكييف والرطوبة في الإمارات، فإن البولي يوريثان مقاوم للماء والحرارة والنمل الأبيض ويحتفظ بحوافه المستقيمة بدقة تامة وبلا شروخ نهائياً."}',
    '"name":"ما هي المواد التي تستخدمها نسق في بانوهات الجدران والتكسيات الديكورية؟","acceptedAnswer":{"@type":"Answer","text":"نختار المادة الأنسب لكل تصميم: البولي يوريثان عالي الكثافة (HDPS) لبانوهات الشقق السريعة، والجبس المصمت المسحوب يدوياً أو GRG للكرانيش والإطارات الكلاسيكية للفلل، وألواح MDF وMR-MDF وHDF المعزولة للتكسيات الجدارية الكاملة والشرائح المضلعة وخلفيات التلفاز."}',
    'boiserie AR faq2 jsonld'
  );
  s = mustReplace(s,
    '<h3>ما هي المواد المستخدمة في بانوهات نسق ولماذا نتفادى الخشب أو الإم دي إف (MDF) في الإمارات؟</h3>\n        <p>نعتمد حصرياً على البولي يوريثان عالي الكثافة (HDPS) والبوليمر المقاوم للرطوبة. على عكس الخشب المعرض للتمدد والانكماش والشروخ بسبب تفاوت درجات التكييف والرطوبة في الإمارات، فإن البولي يوريثان مقاوم للماء والحرارة والنمل الأبيض ويحتفظ بحوافه المستقيمة بدقة تامة وبلا شروخ نهائياً.</p>',
    '<h3>ما هي المواد التي تستخدمها نسق في بانوهات الجدران والتكسيات الديكورية؟</h3>\n        <p>نختار المادة الأنسب لكل تصميم: البولي يوريثان عالي الكثافة (HDPS) لبانوهات الشقق السريعة، والجبس المصمت المسحوب يدوياً أو GRG للكرانيش والإطارات الكلاسيكية للفلل، وألواح <a href="/ar/services/mdf-hdf-wall-cladding/" style="color:#764d20;font-weight:600;text-decoration:underline;">التكسيات الجدارية MDF وHDF</a> للشرائح المضلعة وخلفيات التلفاز.</p>',
    'boiserie AR faq2 visible'
  );
  s = mustReplace(s,
    '"name":"هل يتطلب تركيب البانوهات والدهانات تصاريح وموافقات مسبقة في مجمعات أبوظبي؟","acceptedAnswer":{"@type":"Answer","text":"في أغلب المجمعات السكنية الفاخرة مثل جزيرة السعديات والريم وياس، تُصنف البانوهات والدهانات كأعمال ديكور تجميلية لا تمس الهيكل الإنشائي، وتتطلب فقط تصريح دخول وعمل روتيني من إدارة المبنى (Gate Pass)، وتتولى نسق التنسيق الكامل بشأنه."}',
    '"name":"هل تنفّذ نسق أيضاً الأقواس والكرانيش وصرر الأسقف والأعمدة بالنقش اليدوي؟","acceptedAnswer":{"@type":"Answer","text":"نعم، إلى جانب بانوهات الجدران الكلاسيكية وخلفيات التلفاز، يقوم حرفيونا المغاربة بالنقش والنحت اليدوي ورسم الأقواس والكرانيش وصرر الأسقف والأعمدة وصناعة قوالب سيليكون مخصصة في الموقع إضافةً إلى أعمال GRG وGRC."}',
    'boiserie AR faq4 jsonld'
  );
  s = mustReplace(s,
    '<h3>هل يتطلب تركيب البانوهات والدهانات تصاريح وموافقات مسبقة في مجمعات أبوظبي؟</h3>\n        <p>في أغلب المجمعات السكنية الفاخرة مثل جزيرة السعديات والريم وياس، تُصنف البانوهات والدهانات كأعمال ديكور تجميلية لا تمس الهيكل الإنشائي، وتتطلب فقط تصريح دخول وعمل روتيني من إدارة المبنى (Gate Pass)، وتتولى نسق التنسيق الكامل بشأنه.</p>',
    '<h3>هل تنفّذ نسق أيضاً الأقواس والكرانيش وصرر الأسقف والأعمدة بالنقش اليدوي؟</h3>\n        <p>نعم، إلى جانب بانوهات الجدران الكلاسيكية وخلفيات التلفاز، يقوم حرفيونا المغاربة بالنقش والنحت اليدوي ورسم الأقواس والكرانيش وصرر الأسقف والأعمدة وصناعة قوالب سيليكون مخصصة في الموقع ضمن <a href="/ar/services/moroccan-decor-hand-carving-grg/" style="color:#764d20;font-weight:600;text-decoration:underline;">خدمات الديكور المغربي وأعمال GRG وGRC</a>.</p>',
    'boiserie AR faq4 visible'
  );
  s = mustReplace(s,
    'فرقنا على دراية تامة باشتراطات إدارات المباني وتصاريح البوابات الأمنية في مختلف المشاريع الفاخرة.',
    'يعمل فريقنا بانضباط كامل وفق ساعات الهدوء ومعايير حماية الأرضيات والنظافة في المجمعات السكنية الفاخرة.',
    'boiserie AR line 157'
  );
  s = mustReplace(s,
    'يشمل توريد المواد المعتمدة، دهانات جوتن Level-5 الحريرية، تمديد الكابلات الغاطسة، تنسيق تصاريح البوابات الأمنية، وتنظيف الموقع بالكامل.',
    'يشمل توريد المواد المعتمدة، دهانات جوتن Level-5 الحريرية، تمديد الكابلات الغاطسة، حماية الأرضيات، وتسليم الموقع نظيفاً بالكامل.',
    'boiserie AR estimator'
  );
  s = mustReplace(s,
    '<a href="/ar/services/gypsum-board-works/" style="display:inline-block; padding:8px 14px; background:#f7f4ed; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">أعمال ألواح الجبس بورد</a>',
    '<a href="/ar/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#f7f4ed; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">الديكور المغربي والنقش اليدوي وأعمال GRG/GRC</a>\n      <a href="/ar/services/gypsum-board-works/" style="display:inline-block; padding:8px 14px; background:#f7f4ed; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">أعمال ألواح الجبس بورد</a>',
    'boiserie AR moroccan link'
  );
  writeDist('ar/services/wall-mouldings-boiserie/index.html', s);

  // 5e. VILLA FIT-OUT (EN + AR) — Task 2 MDF/HDF link + Moroccan Decor + remove NOC/gate-pass!
  s = readDist('services/villa-fit-out/index.html');
  s = mustReplace(s,
    'Every detail engineered to Abu Dhabi Municipality, Civil Defence, and international building standards.',
    'Every detail executed on site to approved drawings, material specifications, and Level-5 finishing standards.',
    'villa EN std'
  );
  s = mustReplace(s,
    '<th>Developer & Authority Approvals</th>',
    '<th>Site Execution &amp; Structural Spec</th>',
    'villa EN table head'
  );
  s = mustReplace(s,
    '<td>Aldar, Provis & Modon Community Gate Passes, MD Submittals & NOCs</td>',
    '<td>Millimeter laser layout, MD sample sign-off &amp; floor protection</td>',
    'villa EN row 1'
  );
  s = mustReplace(s,
    '<td>ADM / TAMM Minor Works, ADCD Fire-Rated Specs & 150 kg Chandelier Bracing</td>',
    '<td>Heavy-gauge framing, moisture/fire-rated boards &amp; 150 kg chandelier steel bracing</td>',
    'villa EN row 2'
  );
  s = mustReplace(s,
    '<a href="/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Al Bateen Classical Villa</a>',
    '<a href="/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Al Bateen Classical Villa</a><a href="/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">MDF &amp; HDF wall cladding</a><a href="/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Moroccan Decor, Hand Carving &amp; GRG/GRC</a><a href="/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Calcium Silicate Board Works</a>',
    'villa EN links'
  );
  writeDist('services/villa-fit-out/index.html', s);

  s = readDist('ar/services/villa-fit-out/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    '<th>التراخيص والمجمعات المشمولة</th>',
    '<th>المواصفة التنفيذية بالموقع</th>',
    'villa AR table head'
  );
  s = mustReplace(s,
    '<td>تصاريح الدار (Aldar) وبروفيس ومدن وموافقات MD</td>',
    '<td>مسح ليزري، اعتماد عينات المواد (MD) وحماية الأرضيات</td>',
    'villa AR row 1'
  );
  s = mustReplace(s,
    '<td>بلدية أبوظبي (TAMM) والدفاع المدني وتدعيم الثريات (150 كجم)</td>',
    '<td>هياكل مجلفنة ثقيلة، ألواح مقاومة للرطوبة وتدعيم الثريات (150 كجم)</td>',
    'villa AR row 2'
  );
  s = mustReplace(s,
    '<a href="/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">قصر البطين الكلاسيكي</a>',
    '<a href="/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">قصر البطين الكلاسيكي</a><a href="/ar/services/mdf-hdf-wall-cladding/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">تكسيات جدارية MDF وHDF</a><a href="/ar/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">الديكور المغربي والنقش اليدوي وأعمال GRG/GRC</a><a href="/ar/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">أعمال ألواح السيليكات الكلسية</a>',
    'villa AR links'
  );
  writeDist('ar/services/villa-fit-out/index.html', s);

  // 5f. INTERIOR FIT-OUT (EN + AR) — Remove NOC/gate-pass/TAMM claims + add Moroccan link!
  s = readDist('services/interior-fit-out/index.html');
  s = mustReplace(s,
    'Authorized Interior Design Implementation & Fit-Out Contractor in Abu Dhabi & UAE. Turning CAD blueprints, 3D renders, or inspiration photos into TAMM/ADCD-approved spaces.',
    'Full fit-out execution contractor in Abu Dhabi &amp; UAE — specialists in classical and art works. Direct and subcontracting execution turning approved CAD blueprints, 3D renders, BOQs, or reference photos into finished spaces.',
    'interior EN meta'
  );
  s = mustReplace(s,
    'Every detail engineered to Abu Dhabi Municipality, Civil Defence, and international building standards.',
    'Every detail executed from approved drawings and BOQs to disciplined site and finishing standards.',
    'interior EN std'
  );
  s = mustReplace(s,
    '<p>Strict compliance with Abu Dhabi Municipality, developer NOC requirements, and UAE Civil Defence codes.</p>',
    '<p>Execution aligned with approved drawings, material specifications, and site coordination alongside your consultant or main contractor.</p>',
    'interior EN feature'
  );
  s = mustReplace(s,
    '<tr><td><strong>2. Permits & Authority NOCs</strong></td><td>Landlord gate passes, ADM / TAMM minor works permitting & Civil Defence (ADCD) coordination.</td><td>Compliant Type-X fire separation, sprinkler spacing & emergency egress sign-off.</td><td>3 – 7 Working Days</td></tr>',
    '<tr><td><strong>2. Material Submittals &amp; Site Prep</strong></td><td>Physical material sample sign-off (gypsum, framing, cladding, paint), floor protection &amp; site mobilization.</td><td>Zero bait-and-switch material substitution; full protection of existing marble &amp; finishes.</td><td>2 – 4 Working Days</td></tr>',
    'interior EN table row 2'
  );
  s = mustReplace(s,
    '"name":"Do you handle municipality and developer approvals (NOC)?","acceptedAnswer":{"@type":"Answer","text":"Yes. We coordinate with building managements and developer technical teams across Abu Dhabi to ensure compliance with permit criteria and work hour limitations."}',
    '"name":"Do you work directly with owners as well as subcontracting for designers and main contractors?","acceptedAnswer":{"@type":"Answer","text":"Yes. NASAQ executes approved drawings, 3D designs, BOQs, or reference photos to handover directly for property owners and businesses, and as a specialist fit-out subcontractor for design studios and main contractors. Clients or main contractors arrange any required building access or permits while NASAQ focuses on physical site execution."}',
    'interior EN faq3 jsonld'
  );
  s = mustReplace(s,
    '<h3>Do you handle municipality and developer approvals (NOC)?</h3>\n              <p>Yes. We coordinate with building managements and developer technical teams across Abu Dhabi to ensure compliance with permit criteria and work hour limitations.</p>',
    '<h3>Do you work directly with owners as well as subcontracting for designers and main contractors?</h3>\n              <p>Yes. NASAQ executes approved drawings, 3D designs, BOQs, or reference photos to handover directly for property owners and businesses, and as a specialist fit-out subcontractor for design studios and main contractors. Clients or main contractors arrange any required building access or permits while NASAQ focuses on physical site execution.</p>',
    'interior EN faq3 visible'
  );
  s = mustReplace(s,
    '<a href="/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Calcium Silicate Board Works</a>',
    '<a href="/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Calcium Silicate Board Works</a><a href="/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">Moroccan Decor, Hand Carving &amp; GRG/GRC</a>',
    'interior EN moroccan link'
  );
  writeDist('services/interior-fit-out/index.html', s);

  s = readDist('ar/services/interior-fit-out/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    'شركة تنفيذ تصميم داخلي ومقاول فيت آوت معتمد في أبوظبي ودبي. نحول المخططات الهندسية، تصاميم 3D، أو الصور الملهمة إلى واقع مطابق لموافقات بلدية أبوظبي والدفاع المدني.',
    'مقاول تنفيذ فيت آوت وديكور داخلي متكامل في أبوظبي والإمارات — متخصصون في الأعمال الكلاسيكية والفنية. نحول المخططات المعتمدة وتصاميم 3D وجداول الكميات والصور المرجعية إلى واقع مبني مباشرة وكمقاول باطن.',
    'interior AR meta'
  );
  s = mustReplace(s,
    '"name":"هل تتولى شركة نسق استخراج تصاريح العمل وشهادات عدم الممانعة (NOC)؟","acceptedAnswer":{"@type":"Answer","text":"نعم، نقوم بالتنسيق مع إدارات المباني والمطورين العقاريين في أبوظبي لاستيفاء متطلبات التصاريح وساعات العمل المعتمدة ومواصفات السلامة."}',
    '"name":"هل تنفذ نسق المشاريع مباشرةً للملاك وكمقاول باطن للاستشاريين والمقاولين؟","acceptedAnswer":{"@type":"Answer","text":"نعم، تنفّذ نسق المخططات المعتمدة وتصاميم 3D وجداول الكميات والصور المرجعية حتى التسليم بالتعاقد المباشر للملاك والشركات، وكذلك كمقاول باطن تخصصي لمكاتب التصميم والمقاولين الرئيسيين، بينما يرتّب المالك أو المقاول الرئيسي أي أذونات دخول مطلوبة للموقع."}',
    'interior AR faq3 jsonld'
  );
  s = mustReplace(s,
    'التزام كامل باشتراطات بلدية أبوظبي، متطلبات شهادات عدم الممانعة (NOC)، وكود الإمارات للسلامة والدفاع المدني.',
    'التزام تام بالمخططات المعتمدة وجداول الكميات وجودة المواد والتنسيق الميداني المباشر مع الاستشاري أو المقاول الرئيسي.',
    'interior AR feature'
  );
  s = mustReplace(s,
    '<tr><td><strong>2. التصاريح وشهادات عدم الممانعة</strong></td><td>تصاريح دخول المجمع، موافقات الأعمال البسيطة عبر منصة تم (TAMM)، والدفاع المدني.</td><td>التزام تام بألواح الحريق المعتمدة Type-X واشتراطات السلامة.</td><td>3 – 7 أيام عمل</td></tr>',
    '<tr><td><strong>2. اعتماد العينات وتجهيز الموقع</strong></td><td>اعتماد عينات المواد الفعلية (الجبس، الحديد، التكسيات، الدهانات) وحماية الأرضيات والرخام.</td><td>التزام تام بالمواد المعتمدة دون استبدال وحماية كاملة للموقع.</td><td>2 – 4 أيام عمل</td></tr>',
    'interior AR table row 2'
  );
  s = mustReplace(s,
    '<h3>هل تتولى شركة نسق استخراج تصاريح العمل وشهادات عدم الممانعة (NOC)؟</h3>\n            <p>نعم، نقوم بالتنسيق مع إدارات المباني والمطورين العقاريين في أبوظبي لاستيفاء متطلبات التصاريح وساعات العمل المعتمدة ومواصفات السلامة.</p>',
    '<h3>هل تنفذ نسق المشاريع مباشرةً للملاك وكمقاول باطن للاستشاريين والمقاولين؟</h3>\n            <p>نعم، تنفّذ نسق المخططات المعتمدة وتصاميم 3D وجداول الكميات والصور المرجعية حتى التسليم بالتعاقد المباشر للملاك والشركات، وكذلك كمقاول باطن تخصصي لمكاتب التصميم والمقاولين الرئيسيين، بينما يرتّب المالك أو المقاول الرئيسي أي أذونات دخول مطلوبة للموقع.</p>',
    'interior AR faq3 visible'
  );
  s = mustReplace(s,
    '<a href="/ar/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">أعمال ألواح السيليكات الكلسية</a>',
    '<a href="/ar/services/calcium-silicate-board-works/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">أعمال ألواح السيليكات الكلسية</a><a href="/ar/services/moroccan-decor-hand-carving-grg/" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">الديكور المغربي والنقش اليدوي وأعمال GRG/GRC</a>',
    'interior AR moroccan link'
  );
  writeDist('ar/services/interior-fit-out/index.html', s);

  // 5g. OFFICE FIT-OUT (EN + AR) — Remove TAMM/NOC/gate-pass claims!
  s = readDist('services/office-fit-out/index.html');
  s = mustReplace(s,
    'Turnkey corporate office fit-out in Abu Dhabi (Al Maryah Island, Al Reem, ADGM, Khalifa Park). Fast TAMM permitting, Civil Defence ADCD sign-off, acoustic boardrooms & reception woodwork.',
    'Corporate office fit-out execution in Abu Dhabi (Al Maryah Island, Al Reem, ADGM, Khalifa Park). Acoustic boardrooms, glass and gypsum partitions, false and acoustic ceilings, MDF/HDF reception wall cladding &amp; Level-5 finishes.',
    'office EN meta'
  );
  s = mustReplace(s,
    'Every detail engineered to Abu Dhabi Municipality, Civil Defence, and international building standards.',
    'Every detail executed to approved office drawings, acoustic specifications, and commercial finishing standards.',
    'office EN std'
  );
  s = mustReplace(s,
    'Structured programme scheduling to minimize downtime and ensure compliance with commercial building management rules.',
    'Structured programme scheduling to minimize downtime and work cleanly within approved commercial tower hours.',
    'office EN feat3'
  );
  s = mustReplace(s,
    '<h2>Authority-compliant corporate offices delivered on schedule.</h2>',
    '<h2>Corporate offices executed cleanly and delivered on schedule.</h2>',
    'office EN h2'
  );
  s = mustReplace(s,
    'avoid costly rent-free period overruns with fast-track permitting, acoustic partitions, and clean MEP coordination.',
    'protect your rent-free schedule with disciplined site execution, acoustic and glass partitions, suspended ceilings, and reception cladding.',
    'office EN intro2'
  );
  s = mustReplace(s,
    '<h2>Office Fit-Out Scope, Rent-Free Deadlines & Authority Readiness</h2>',
    '<h2>Office Fit-Out Scope &amp; Commercial Execution Benchmarks</h2>',
    'office EN table h2'
  );
  s = mustReplace(s,
    '<th>Statutory Sign-Off</th>',
    '<th>Execution &amp; Acoustic Focus</th>',
    'office EN th4'
  );
  s = mustReplace(s,
    '<td>TAMM Commercial Building Permit + ADCD Fire Sign-Off</td>',
    '<td>Executed cleanly from approved drawings &amp; BOQ</td>',
    'office EN r1'
  );
  s = mustReplace(s,
    '<td>Landlord Building Management NOC & Gate Pass</td>',
    '<td>After-hours &amp; weekend execution once site access is arranged</td>',
    'office EN r2'
  );
  s = mustReplace(s,
    'Fast-Track TAMM & ADCD Approvals Without Lease Delays',
    'Protect Your Rent-Free Schedule With Disciplined Office Execution',
    'office EN banner h3'
  );
  writeDist('services/office-fit-out/index.html', s);

  s = readDist('ar/services/office-fit-out/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    'فيت آوت وتجهيز المكاتب الإدارية في أبوظبي (جزيرة المارية، جزيرة الريم، شارع المطار). إنجاز سريع لتراخيص منصة تم والدفاع المدني، غرف اجتماعات عازلة للصوت، ومكاتب استقبال فاخرة.',
    'فيت آوت وتنفيذ المكاتب الإدارية في أبوظبي (جزيرة المارية، جزيرة الريم، شارع المطار). قواطع زجاجية وصوتية، أسقف مستعارة وصوتية، غرف اجتماعات عازلة للصوت، وتكسيات استقبال فاخرة.',
    'office AR meta'
  );
  s = mustReplace(s,
    '<th>الاعتمادات والتراخيص</th>',
    '<th>التركيز التنفيذي والعزل</th>',
    'office AR th4'
  );
  s = mustReplace(s,
    '<td>رخصة منصة تم التجارية + فحص الدفاع المدني</td>',
    '<td>تنفيذ دقيق وفق المخططات المعتمدة وجدول الكميات</td>',
    'office AR r1'
  );
  s = mustReplace(s,
    '<td>موافقة إدارة البرج والعمل خارج الدوام الرسمي</td>',
    '<td>إمكانية العمل الليلي وعطلات نهاية الأسبوع فور توفر إذن الدخول</td>',
    'office AR r2'
  );
  s = mustReplace(s,
    'أرسل مخطط المكتب عبر الواتساب لتقييم جدول الكميات وخطة التراخيص خلال 24–48 ساعة.',
    'أرسل مخطط المكتب أو جدول الكميات عبر الواتساب للحصول على تسعير تفصيلي وجدول تنفيذ خلال 24–48 ساعة.',
    'office AR banner'
  );
  writeDist('ar/services/office-fit-out/index.html', s);

  // 5h. COMMERCIAL FIT-OUT (EN + AR) — Remove NOC/gate-pass/mall-permit-handling claims!
  s = readDist('services/commercial-fit-out/index.html');
  s = mustReplace(s,
    'Licensed commercial interior fit-out contractor for retail stores, medical clinics, cafes, restaurants & salons in Abu Dhabi & UAE. Full ADCD & Municipality readiness.',
    'Commercial interior fit-out execution contractor for retail stores, medical clinics, cafes, restaurants &amp; salons in Abu Dhabi &amp; UAE — executing approved drawings and BOQs to handover.',
    'commercial EN meta'
  );
  s = mustReplace(s,
    '"name":"How do you manage shopping mall work permits and night shift requirements?","acceptedAnswer":{"@type":"Answer","text":"We manage mall logistics end-to-end, including gate passes, security deposits, hot-work permits, and night execution according to mall management criteria."}',
    '"name":"Can NASAQ execute commercial retail works during night shifts or off-peak hours?","acceptedAnswer":{"@type":"Answer","text":"Yes. Once the tenant or landlord arranges site access and mall work permits, NASAQ schedules dedicated night-shift crews and clean site logistics to meet your launch programme."}',
    'commercial EN faq2 jsonld'
  );
  s = mustReplace(s,
    '<h3>How do you manage shopping mall work permits and night shift requirements?</h3>\n              <p>We manage mall logistics end-to-end, including gate passes, security deposits, hot-work permits, and night execution according to mall management criteria.</p>',
    '<h3>Can NASAQ execute commercial retail works during night shifts or off-peak hours?</h3>\n              <p>Yes. Once the tenant or landlord arranges site access and mall work permits, NASAQ schedules dedicated night-shift crews and clean site logistics to meet your launch programme.</p>',
    'commercial EN faq2 visible'
  );
  s = mustReplace(s,
    'Every detail engineered to Abu Dhabi Municipality, Civil Defence, and international building standards.',
    'Every detail executed cleanly to approved commercial drawings, BOQ specifications, and site quality standards.',
    'commercial EN std'
  );
  s = mustReplace(s,
    '<h3>Mall Criteria & Authority Approvals</h3>\n              <p>Complete alignment with shopping mall fit-out guidelines, fire-rated materials, and utility connections.</p>',
    '<h3>Commercial Grade Materials &amp; Specs</h3>\n              <p>Execution using moisture-resistant calcium silicate boards, Type-X fire-rated drywall, and durable commercial finishes per your approved specification.</p>',
    'commercial EN feat2'
  );
  s = mustReplace(s,
    'Turnkey Authority Coordination — Full compliance packages aligned with ADCD, ADM & landlord fit-out manuals.',
    'Approved Drawing Execution — Precision fit-out aligned with consultant BOQs, material schedules, and commercial handover milestones.',
    'commercial EN card2'
  );
  writeDist('services/commercial-fit-out/index.html', s);

  s = readDist('ar/services/commercial-fit-out/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    '"name":"كيف تديرون تصاريح العمل والعمل الليلي في المراكز التجارية؟","acceptedAnswer":{"@type":"Answer","text":"نتولى الإجراءات بالكامل: استخراج تصاريح الدخول، تصاريح العمل الساخن، التنسيق مع الأمن، وإنجاز الأعمال في النوبات الليلية المعتمدة من إدارة المول."}',
    '"name":"هل تنفذ نسق الأعمال التجارية خلال النوبات الليلية في المولات؟","acceptedAnswer":{"@type":"Answer","text":"نعم، فور تجهيز المالك أو المستأجر لتصاريح الدخول والعمل، نجدول فرق تنفيذ ليلية منضبطة لإنجاز أعمال الديكور والتشطيب وفق الجدول الزمني المحدد للافتتاح."}',
    'commercial AR faq2 jsonld'
  );
  s = mustReplace(s,
    '<h3>كيف تديرون تصاريح العمل والعمل الليلي في المراكز التجارية؟</h3>\n            <p>نتولى الإجراءات بالكامل: استخراج تصاريح الدخول، تصاريح العمل الساخن، التنسيق مع الأمن، وإنجاز الأعمال في النوبات الليلية المعتمدة من إدارة المول.</p>',
    '<h3>هل تنفذ نسق الأعمال التجارية خلال النوبات الليلية في المولات؟</h3>\n            <p>نعم، فور تجهيز المالك أو المستأجر لتصاريح الدخول والعمل، نجدول فرق تنفيذ ليلية منضبطة لإنجاز أعمال الديكور والتشطيب وفق الجدول الزمني المحدد للافتتاح.</p>',
    'commercial AR faq2 visible'
  );
  s = mustReplace(s,
    'ملفات التراخيص والاعتمادات — إعداد شامل لمتطلبات الدفاع المدني، البلدية، وإدارات المولات.',
    'تنفيذ دقيق للمخططات المعتمدة — التزام تام بجداول الكميات والمواد المحددة ومواعيد الافتتاح التجاري.',
    'commercial AR card2'
  );
  writeDist('ar/services/commercial-fit-out/index.html', s);

  // 5i. RESIDENTIAL FIT-OUT (EN + AR) — Remove gate-pass & NOC claims!
  s = readDist('services/residential-fit-out/index.html');
  s = mustReplace(s,
    'Zero-design-fee photo-to-reality builds, gate passes & 72h options.',
    'Photo-to-reality builds, approved 3D execution, gypsum ceilings, MDF/HDF wall cladding &amp; Level-5 finishing.',
    'res EN meta'
  );
  s = mustReplace(s,
    'Every detail engineered to Abu Dhabi Municipality, Civil Defence, and international building standards.',
    'Every detail executed cleanly to approved residential drawings, material specifications, and community quiet-hour standards.',
    'res EN std'
  );
  s = mustReplace(s,
    '<h3>Smooth Building Management Access</h3>\n              <p>Professional handling of gate passes, work permits, and noise restrictions in residential developments.</p>',
    '<h3>Clean Site &amp; Quiet-Hour Discipline</h3>\n              <p>Heavy-duty floor protection, clean HEPA daily tidying, and strict adherence to residential working-hour rules once client access is arranged.</p>',
    'res EN feat3'
  );
  s = mustReplace(s,
    'benefit from NASAQ’s developer gate-pass handling and direct pricing.',
    'benefit from NASAQ’s in-house craftsmen, clean execution, and transparent itemized BOQ pricing.',
    'res EN intro2'
  );
  s = mustReplace(s,
    '<th>Community Access Handled</th>',
    '<th>Site Protection &amp; Hygiene</th>',
    'res EN th3'
  );
  s = mustReplace(s,
    '<td>Aldar / Provis Resident Portal NOC & Contractor Gate Passes</td>',
    '<td>Correx floor protection, dust containment &amp; clean handover</td>',
    'res EN r1'
  );
  s = mustReplace(s,
    '<td>Concierge & Building Management Protection Deposits</td>',
    '<td>Zero-mess masking of existing floors, doors &amp; furniture</td>',
    'res EN r2'
  );
  s = mustReplace(s,
    'adhering strictly to property management work permits and service elevator bookings.',
    'adhering strictly to community working hours, floor protection, and clean daily handover once the resident arranges building access.',
    'res EN faq2'
  );
  writeDist('services/residential-fit-out/index.html', s);

  s = readDist('ar/services/residential-fit-out/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    'تصاريح إدارة المجمع، تنفيذ من الصور بدون رسوم تصميم إضافية.',
    'تنفيذ مباشر من الصور أو مخططات 3D، أسقف جبسية، تكسيات جدارية MDF/HDF ودهانات Level-5.',
    'res AR meta'
  );
  s = mustReplace(s,
    '<h3>سهولة التنسيق مع إدارة البرج</h3>\n            <p>إدارة كاملة لتصاريح الدخول وحجز مصاعد الخدمات والالتزام بساعات الهدوء المقررة في المبنى.</p>',
    '<h3>انضباط النظافة وساعات العمل بالمجمعات</h3>\n            <p>حماية كاملة للأرضيات والمصاعد والالتزام الصارم بساعات الهدوء المقررة في المبنى فور تجهيز المالك لإذن الدخول.</p>',
    'res AR feat3'
  );
  s = mustReplace(s,
    'تتولى نسق تصاريح الدخول والتنفيذ السريع قبل انتقالك للسكن.',
    'تنفّذ نسق التشطيب والديكور بسرعة وانضباط ونظافة تامة قبل انتقالك للسكن.',
    'res AR intro2'
  );
  s = mustReplace(s,
    '<th>إدارة التصاريح والأمن</th>',
    '<th>حماية الموقع والنظافة</th>',
    'res AR th3'
  );
  s = mustReplace(s,
    '<td>استخراج تصاريح الدار وبروفيس ودخول المواد بالكامل</td>',
    '<td>حماية الأرضيات بالـ Correx وعزل الغبار وتسليم نظيف</td>',
    'res AR r1'
  );
  s = mustReplace(s,
    '<td>التنسيق المباشر مع أمن البرج وإدارة المجمع</td>',
    '<td>تغطية كاملة للأرضيات والأبواب والتزام بساعات الهدوء</td>',
    'res AR r2'
  );
  s = mustReplace(s,
    'إجابات واضحة حول ساعات العمل، تصاريح الأبراج، وتقسيم المساحات.',
    'إجابات واضحة حول ساعات العمل، حماية الأرضيات، وتقسيم المساحات.',
    'res AR faq intro'
  );
  writeDist('ar/services/residential-fit-out/index.html', s);

  // 5j. INTERIOR RENOVATION (EN + AR) — Remove work-permits-handled claim!
  s = readDist('services/interior-renovation/index.html');
  s = mustReplace(s,
    'Every detail engineered to Abu Dhabi Municipality, Civil Defence, and international building standards.',
    'Every detail executed cleanly with dust containment, floor protection, and Level-5 finishing standards.',
    'reno EN std'
  );
  s = mustReplace(s,
    '<td>Routine building management work permits handled end-to-end.</td>',
    '<td>Full floor/furniture protection and clean daily HEPA tidying.</td>',
    'reno EN r3'
  );
  writeDist('services/interior-renovation/index.html', s);

  s = readDist('ar/services/interior-renovation/index.html');
  s = cleanArSchemaBlock(s);
  s = mustReplace(s,
    '<td>إصدار تصاريح إدارة المبنى بالكامل نيابة عن المالك.</td>',
    '<td>حماية شاملة للأرضيات والمفروشات وتنظيف يومي بنظام HEPA.</td>',
    'reno AR r3'
  );
  writeDist('ar/services/interior-renovation/index.html', s);
}

// =========================================================================
// 6. DISCOVERY FILES: sitemap.xml (74 -> 76), llms.txt, ai-catalog.json
// =========================================================================
{
  // sitemap.xml
  let sm = readDist('sitemap.xml');
  if (!sm.includes('moroccan-decor-hand-carving-grg')) {
    sm = mustReplace(sm,
      '</urlset>',
      `  <url>
    <loc>https://nasaqfitout.ae/services/moroccan-decor-hand-carving-grg/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="https://nasaqfitout.ae/services/moroccan-decor-hand-carving-grg/"/>
    <xhtml:link rel="alternate" hreflang="ar" href="https://nasaqfitout.ae/ar/services/moroccan-decor-hand-carving-grg/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://nasaqfitout.ae/services/moroccan-decor-hand-carving-grg/"/>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg</image:loc>
      <image:title>Moroccan Decor, Hand Carving, Bespoke Silicone Moulds &amp; GRG/GRC in Abu Dhabi</image:title>
      <image:caption>Hand-carved fluted decorative pillar, carved capital, ceiling rose medallion, and cornice executed on site in Abu Dhabi.</image:caption>
    </image:image>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/four-custom-boiserie-banoh-profiles-scratch.jpg</image:loc>
      <image:title>Custom Decorative Profiles Hand-Run From Scratch in Al Mushrif Abu Dhabi</image:title>
    </image:image>
  </url>
  <url>
    <loc>https://nasaqfitout.ae/ar/services/moroccan-decor-hand-carving-grg/</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="https://nasaqfitout.ae/ar/services/moroccan-decor-hand-carving-grg/"/>
    <xhtml:link rel="alternate" hreflang="en" href="https://nasaqfitout.ae/services/moroccan-decor-hand-carving-grg/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://nasaqfitout.ae/services/moroccan-decor-hand-carving-grg/"/>
    <lastmod>2026-12-19</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.85</priority>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg</image:loc>
      <image:title>الديكور المغربي والنقش والنحت اليدوي وقوالب السيليكون وأعمال GRG وGRC في أبوظبي</image:title>
      <image:caption>عمود مخدد وتاج منحوت وصرة سقف وكورنيش منفذ يدوياً في أبوظبي.</image:caption>
    </image:image>
  </url>
</urlset>`,
      'sitemap.xml append'
    );
    writeDist('sitemap.xml', sm);
  }

  // llms.txt
  let llms = readDist('llms.txt');
  llms = mustReplace(llms,
    '- **Team Track Record**: 11+ continuous years operating on UAE residential and commercial project sites\n- **Completed Projects**: Thousands (1,000s) of interior fit-out, gypsum, ceiling, custom woodwork, porcelain finishing, and decor projects delivered',
    `- **Positioning**: Full fit-out execution — specialists in classical and art works (direct and subcontracting execution from approved drawings, 3D designs, BOQ, or reference photos to handover)\n- **Team Experience**: NASAQ team — 11 years experience under Ossama Tbili's lead\n- **Standard Fact Block**: ${FACT_BLOCK_EN}\n- **Written Warranty**: ${WARRANTY_EN}\n- **Scope Clarification**: NASAQ focuses on physical interior fit-out and decoration execution; NASAQ does NOT handle NOC, building-management, or gate-pass coordination`,
    'llms EN facts'
  );
  llms = mustReplace(llms,
    '- [Calcium Silicate Board Works](https://nasaqfitout.ae/services/calcium-silicate-board-works/): Non-combustible (Class A1), 100% moisture-proof, mold-resistant calcium silicate board ceilings, wet-area wall linings, fire-rated MEP shaft partitions, porcelain tile-backing substrates, and semi-exposed villa soffits/eaves in Abu Dhabi',
    '- [Calcium Silicate Board Works](https://nasaqfitout.ae/services/calcium-silicate-board-works/): Non-combustible (Class A1), 100% moisture-proof, mold-resistant calcium silicate board ceilings, wet-area wall linings, fire-rated MEP shaft partitions, porcelain tile-backing substrates, and semi-exposed villa soffits/eaves in Abu Dhabi\n- [Moroccan Decor, Hand Carving, Bespoke Silicone Moulds & GRG/GRC](https://nasaqfitout.ae/services/moroccan-decor-hand-carving-grg/): Hand carving and sculpting (نقش ونحت), on-site drawn arches, cornices, ceiling roses and decorative pillars cast in bespoke silicone moulds, GRG/GRC decorative works, decorative painting, and Moroccan zellige and ceramic tiles in Abu Dhabi and Dubai\n- **Additional Confirmed Execution Capabilities**: Acoustic ceilings, glass & aluminium partitions, decorative painting, wallpaper installation, flooring, and custom woodwork/joinery',
    'llms EN moroccan'
  );
  llms = replaceIfPresent(llms, 'extract the itemized BOQ, secure TAMM / Civil Defence permits, and execute the physical build', 'extract the itemized BOQ and execute the physical build');
  llms = replaceIfPresent(llms, 'coordinates MEP & authority approvals, and delivers full interior fit-out', 'executes hand carving, bespoke silicone mould making, GRG/GRC decorative works, Moroccan zellige, MDF/HDF cladding, glass & acoustic partitions, decorative painting, wallpaper & flooring, and delivers full interior fit-out');
  llms = replaceIfPresent(llms, '- **12-Month Written Workmanship Warranty**: Guaranteed after-sales protection covering structural ceiling framing, joint anti-cracking, and electrical connections with rapid on-site response.', `- **Written Workmanship Warranty**: ${WARRANTY_EN}`);
  llms = mustReplace(llms,
    '- **الخبرة وسجل الأعمال**: فريق عمل متخصص بخبرة تفوق 11 عاماً في مواقع العمل بالإمارات، وآلاف المشاريع المنفذة عبر كافة الإمارات السبع.',
    `- **التخصص**: تنفيذ فيت آوت متكامل — متخصصون في الأعمال الكلاسيكية والفنية\n- **خبرة الفريق**: فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي\n- **الضمان المكتوب**: ${WARRANTY_AR}\n- **ملاحظة نطاق العمل**: تركز نسق على التنفيذ الميداني لأعمال الفيت آوت والديكور، ولا تتولى إجراءات تصاريح الدخول (Gate Pass) أو شهادات عدم الممانعة (NOC)`,
    'llms AR facts'
  );
  llms = mustReplace(llms,
    '- [أعمال ألواح السيليكات الكلسية (كالسيوم سيليكات)](https://nasaqfitout.ae/ar/services/calcium-silicate-board-works/): توريد وتركيب ألواح السيليكات الكلسية (Calcium Silicate Board) غير القابلة للاشتعال والمقاومة للماء والرطوبة والعفن لأسقف الحمامات والمطابخ التجارية والعيادات ومناور الحريق والأسقف شبه الخارجية في أبوظبي',
    '- [أعمال ألواح السيليكات الكلسية (كالسيوم سيليكات)](https://nasaqfitout.ae/ar/services/calcium-silicate-board-works/): توريد وتركيب ألواح السيليكات الكلسية (Calcium Silicate Board) غير القابلة للاشتعال والمقاومة للماء والرطوبة والعفن لأسقف الحمامات والمطابخ التجارية والعيادات ومناور الحريق والأسقف شبه الخارجية في أبوظبي\n- [الديكور المغربي، النقش والنحت اليدوي، قوالب السيليكون وأعمال GRG/GRC والزليج](https://nasaqfitout.ae/ar/services/moroccan-decor-hand-carving-grg/): النقش والنحت اليدوي وصناعة قوالب السيليكون المخصصة في الموقع للأقواس والكرانيش وصرر الأسقف والأعمدة، مع أعمال GRG وGRC الديكورية والزليج المغربي وبلاط السيراميك والدهانات الديكورية في أبوظبي ودبي',
    'llms AR moroccan'
  );
  llms = replaceIfPresent(llms, 'يقوم باستخراج التراخيص وتدقيق الكميات وتنفيذ التصميم', 'يقوم بتدقيق الكميات وتنفيذ التصميم');
  writeDist('llms.txt', llms);

  // ai-catalog.json + .well-known/ai-catalog.json
  const cat = JSON.parse(readDist('ai-catalog.json'));
  const entry = cat.entries[0];
  const addCaps = [
    'MoroccanDecorHandCarving',
    'BespokeSiliconeMouldMaking',
    'ArchesCornicesCeilingRosesPillars',
    'GrgGrcDecorativeWorks',
    'MoroccanZelligeCeramicTiles',
    'DecorativePainting',
    'GlassAndAcousticPartitions',
    'AcousticCeilings',
    'WallpaperAndFlooring'
  ];
  for (const c of addCaps) {
    if (!entry.capabilities.includes(c)) entry.capabilities.push(c);
  }
  const addTags = ['moroccan-decor', 'hand-carving', 'bespoke-moulds', 'grg-grc', 'zellige', 'glass-partitions', 'decorative-painting'];
  for (const t of addTags) {
    if (!entry.tags.includes(t)) entry.tags.push(t);
  }
  const addQueries = [
    'Moroccan decor contractor Abu Dhabi',
    'Hand carving decor and bespoke mould making UAE',
    'GRG and GRC decorative works Abu Dhabi',
    'Moroccan zellige tiles UAE',
    'Arches cornices ceiling roses decorative pillars Abu Dhabi',
    'Glass partition and office glass partitions contractor Abu Dhabi',
    'Acoustic ceiling and acoustic partition contractor Abu Dhabi',
    'Decorative painting wallpaper and flooring contractor Abu Dhabi',
    'ديكور مغربي أبوظبي نقش ونحت يدوي',
    'زليج مغربي الإمارات وبلاط سيراميك',
    'أعمال GRG وGRC الديكورية وقوالب سيليكون أبوظبي',
    'قواطع زجاجية أبوظبي وقواطع مكاتب عازلة للصوت'
  ];
  for (const q of addQueries) {
    if (!entry.representativeQueries.includes(q)) entry.representativeQueries.push(q);
  }
  const catStr = JSON.stringify(cat, null, 2);
  writeDist('ai-catalog.json', catStr);
  writeDist('.well-known/ai-catalog.json', catStr);
}

console.log(`\n✅ Updated ${changedFiles.length} files successfully:`);
changedFiles.forEach(f => console.log('  - ' + f));
