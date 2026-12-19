/**
 * Dedicated Service Page Generator — Moroccan Decor, Hand Carving, Bespoke Moulds & GRG/GRC (EN + AR)
 * Created: 19 Dec 2026
 * Covers:
 *   - Moroccan-style decor & Islamic / Arabic majlis execution (ديكور مغربي أبوظبي)
 *   - Hand carving & sculpting (نقش ونحت) & bespoke silicone mould making on site
 *   - Arches, cornices, ceiling roses & decorative pillars (NO domes/niches claimed)
 *   - GRG & GRC decorative works
 *   - Moroccan zellige & ceramic tiles (زليج مغربي الإمارات)
 *   - Exact Task 6 warranty wording (50+ years Moroccan decorative work; 5–15 years gypsum board)
 *   - Real verified NASAQ photos only, zero NOC/gate-pass claims, zero invented prices
 */

const fs = require('fs');
const path = require('path');

const DIST = path.join(__dirname, '..', 'dist');

const EN_NAV = `<nav aria-label="Main navigation"><a href="/services/">Services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights</a><a href="/about/">About</a><a href="/contact/">Contact</a></nav>`;
const AR_NAV = `<nav aria-label="التنقل الرئيسي"><a href="/ar/services/">الخدمات</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات</a><a href="/ar/about/">من نحن</a><a href="/ar/contact/">اتصل بنا</a></nav>`;

const EN_FOOTER = `<footer><div><span class="wordmark">NASAQ <span lang="ar">نسق</span></span><p>Spaces in harmony.</p><p class="small">NASAQ Interior Design Implementation Works – L.L.C – S.P.C<br>Abu Dhabi, United Arab Emirates</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">Instagram · @nasaq.fitout</a><a href="https://www.linkedin.com/company/nasaq-fitout" target="_blank" rel="noopener noreferrer">LinkedIn · NASAQ</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">Google Maps · NASAQ Profile</a></div><div><a href="/services/">Our services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights &amp; Guides</a><a href="/about/">About NASAQ</a><a href="/contact/">Request an itemized quotation</a><p class="small">© 2026 NASAQ</p></div></footer>`;
const AR_FOOTER = `<footer><div><span class="wordmark">نسق <span lang="en">NASAQ</span></span><p>تناغم في المساحات.</p><p class="small">شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م<br>أبوظبي، دولة الإمارات العربية المتحدة</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">إنستغرام · @nasaq.fitout</a><a href="https://www.linkedin.com/company/nasaq-fitout" target="_blank" rel="noopener noreferrer">لينكدإن · نسق</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">خرائط Google · ملف نسق</a></div><div><a href="/ar/services/">خدماتنا</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات والأدلة</a><a href="/ar/about/">عن نسق</a><a href="/ar/contact/">طلب عرض أسعار تفصيلي</a><p class="small">© 2026 نسق</p></div></footer>`;

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildBusinessSchema(isAr) {
  return {
    '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'],
    '@id': 'https://nasaqfitout.ae/#business',
    name: isAr
      ? 'شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م'
      : 'NASAQ Interior Design Implementation Works – L.L.C – S.P.C',
    alternateName: isAr
      ? ['نسق', 'NASAQ', 'شركة نسق للديكور والتشطيبات أبوظبي']
      : ['NASAQ', 'نسق', 'NASAQ Fit-Out Abu Dhabi'],
    url: isAr ? 'https://nasaqfitout.ae/ar/' : 'https://nasaqfitout.ae/',
    logo: 'https://nasaqfitout.ae/assets/logo.svg',
    telephone: '+971505334861',
    email: 'info@nasaqfitout.ae',
    address: {
      '@type': 'PostalAddress',
      addressLocality: isAr ? 'أبوظبي' : 'Abu Dhabi',
      addressRegion: isAr ? 'أبوظبي' : 'Abu Dhabi',
      addressCountry: 'AE'
    },
    hasMap: 'https://share.google/jD1fYkpZ96pX0pQPN',
    sameAs: [
      'https://www.instagram.com/nasaq.fitout/',
      'https://www.linkedin.com/company/nasaq-fitout',
      'https://share.google/jD1fYkpZ96pX0pQPN'
    ],
    areaServed: [
      { '@type': 'City', name: isAr ? 'أبوظبي' : 'Abu Dhabi' },
      { '@type': 'City', name: isAr ? 'العين' : 'Al Ain' },
      { '@type': 'City', name: isAr ? 'دبي' : 'Dubai' },
      { '@type': 'Country', name: isAr ? 'الإمارات العربية المتحدة' : 'United Arab Emirates' }
    ]
  };
}

function renderPage(cfg) {
  const isAr = cfg.lang === 'ar';
  const htmlOpen = isAr ? '<html lang="ar" dir="rtl">' : '<html lang="en">';
  const canonicalUrl = `https://nasaqfitout.ae${cfg.path}`;
  const enUrl = `https://nasaqfitout.ae${cfg.enPath}`;
  const arUrl = `https://nasaqfitout.ae${cfg.arPath}`;
  const hreflangTags = isAr
    ? `<link rel="alternate" hreflang="ar" href="${arUrl}"><link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="x-default" href="${enUrl}">`
    : `<link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="ar" href="${arUrl}"><link rel="alternate" hreflang="x-default" href="${enUrl}">`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildBusinessSchema(isAr),
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isAr ? 'الرئيسية' : 'Home', item: isAr ? 'https://nasaqfitout.ae/ar/' : 'https://nasaqfitout.ae/' },
          { '@type': 'ListItem', position: 2, name: isAr ? 'الخدمات' : 'Services', item: isAr ? 'https://nasaqfitout.ae/ar/services/' : 'https://nasaqfitout.ae/services/' },
          { '@type': 'ListItem', position: 3, name: cfg.breadcrumbName, item: canonicalUrl }
        ]
      },
      {
        '@type': 'Service',
        name: cfg.schemaServiceName,
        serviceType: cfg.schemaServiceType,
        description: cfg.metaDescription,
        url: canonicalUrl,
        provider: { '@id': 'https://nasaqfitout.ae/#business' },
        areaServed: [
          { '@type': 'AdministrativeArea', name: isAr ? 'أبوظبي، الإمارات العربية المتحدة' : 'Abu Dhabi, United Arab Emirates' },
          { '@type': 'AdministrativeArea', name: isAr ? 'جزيرة السعديات' : 'Saadiyat Island' },
          { '@type': 'AdministrativeArea', name: isAr ? 'مدينة خليفة' : 'Khalifa City' },
          { '@type': 'AdministrativeArea', name: isAr ? 'جزيرة ياس' : 'Yas Island' },
          { '@type': 'AdministrativeArea', name: isAr ? 'مدينة محمد بن زايد' : 'Mohammed Bin Zayed City' },
          { '@type': 'City', name: isAr ? 'دبي' : 'Dubai' }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: cfg.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };

  const scopesHtml = cfg.scopes.items.map(item => `
        <div class="sector-card">
          <div class="sector-tag">${esc(item.tag)}</div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.desc)}</p>
          <div class="sector-pills">
            ${item.pills.map(p => `<span class="sector-pill">${esc(p)}</span>`).join('')}
          </div>
        </div>`).join('');

  const galleryHtml = cfg.gallery.items.map(g => `
        <div style="background: var(--paper); border: 1px solid var(--line); display: flex; flex-direction: column;">
          <img src="${g.src}" alt="${esc(g.alt)}" style="width:100%; aspect-ratio:16/10; object-fit:cover; display:block; border-bottom:1px solid var(--line);" loading="lazy">
          <div style="padding:18px; display:flex; flex-direction:column; flex:1; justify-content:space-between; gap:10px;">
            <p style="font-size:13.5px; color:#454640; margin:0; line-height:1.6;">${esc(g.caption)}</p>
            <a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="${g.href}">${esc(g.linkLabel)}</a>
          </div>
        </div>`).join('');

  const tableHead = cfg.comparison.headers.map(h => `<th>${esc(h)}</th>`).join('');
  const tableRows = cfg.comparison.rows.map(r =>
    `<tr><td><strong>${esc(r[0])}</strong></td>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join('')}</tr>`
  ).join('');

  const processHtml = cfg.process.steps.map(s =>
    `<article><span class="number">${esc(s.num)}</span><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></article>`
  ).join('');

  const whyHtml = cfg.why.items.map(item => `
        <div class="feature-item">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.desc)}</p>
        </div>`).join('');

  const relatedHtml = cfg.relatedLinks.map(l =>
    `<a href="${l.href}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">${esc(l.label)}</a>`
  ).join('');

  const faqHtml = cfg.faqs.map(f => `
        <article class="faq-card">
          <h3>${esc(f.q)}</h3>
          <p>${esc(f.a)}</p>
        </article>`).join('');

  return `<!doctype html>${htmlOpen}<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(cfg.title)}</title><meta name="description" content="${esc(cfg.metaDescription)}"><meta name="theme-color" content="#181918"><link rel="canonical" href="${canonicalUrl}">${hreflangTags}<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="alternate icon" href="/assets/favicon.png"><link rel="stylesheet" href="/style.css?v=8"><meta name="geo.region" content="AE-AZ"><meta name="geo.placename" content="${isAr ? 'أبوظبي' : 'Abu Dhabi'}"><meta property="og:site_name" content="${isAr ? 'نسق | NASAQ' : 'NASAQ | نسق'}"><meta property="og:type" content="website"><meta property="og:locale" content="${isAr ? 'ar_AE' : 'en_AE'}"><meta property="og:locale:alternate" content="${isAr ? 'en_AE' : 'ar_AE'}"><meta property="og:title" content="${esc(cfg.title)}"><meta property="og:description" content="${esc(cfg.metaDescription)}"><meta property="og:url" content="${canonicalUrl}"><meta property="og:image" content="${cfg.ogImage}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(cfg.title)}"><meta name="twitter:description" content="${esc(cfg.metaDescription)}"><meta name="twitter:image" content="${cfg.ogImage}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><script src="/app.js?v=2" defer></script></head><body><a class="skip" href="#main">${isAr ? 'تخطي إلى المحتوى' : 'Skip to content'}</a><header><a class="brand" href="${isAr ? '/ar/' : '/'}" aria-label="${isAr ? 'الرئيسية نسق' : 'NASAQ home'}"><img src="/assets/logo.svg" alt="${isAr ? 'شعار شركة نسق لتنفيذ التصميم الداخلي والديكور' : 'NASAQ نسق approved logo'}" width="500" height="500"></a>${isAr ? AR_NAV : EN_NAV}<a class="lang-switch" href="${isAr ? cfg.enPath : cfg.arPath}" aria-label="${isAr ? 'English Version' : 'النسخة العربية'}">${isAr ? 'English' : 'العربية'}</a><a class="navcta" href="${isAr ? 'https://wa.me/971505334861?text=مرحباً%20فريق%20نسق%2C%20أود%20مناقشة%20مشروع%20فيت%20آوت%20وديكور.' : 'https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20would%20like%20to%20discuss%20an%20interior%20fit-out%20project.'}">${isAr ? 'طلب استشارة' : 'Discuss your project'}</a><button id="menu" aria-label="${isAr ? 'افتح القائمة' : 'Open navigation'}" aria-expanded="false">${isAr ? 'القائمة' : 'Menu'}</button></header><main id="main">
  <section class="intro">
    <p class="eyebrow">${esc(cfg.intro.eyebrow)}</p>
    <h1>${esc(cfg.intro.h1)}</h1>
    <p>${esc(cfg.intro.lead)}</p>
  </section>

  <section class="section split">
    <div>
      <p class="eyebrow">${esc(cfg.overview.eyebrow)}</p>
      <h2>${cfg.overview.h2Html}</h2>
    </div>
    <div>
      <p class="lead">${esc(cfg.overview.lead)}</p>
      ${cfg.overview.paragraphs.map(p => `<p>${esc(p)}</p>`).join('\n      ')}
      <a class="button" href="${cfg.contactHref}">${esc(cfg.overview.ctaLabel)}</a>
    </div>
  </section>

  <section class="section pale sectors-section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${esc(cfg.scopes.eyebrow)}</p>
        <h2>${cfg.scopes.h2Html}</h2>
      </div>
      <p>${esc(cfg.scopes.intro)}</p>
    </div>
    <div class="sectors-grid">${scopesHtml}
    </div>
  </section>

  <section class="section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${esc(cfg.gallery.eyebrow)}</p>
        <h2>${esc(cfg.gallery.h2)}</h2>
      </div>
      <p>${esc(cfg.gallery.intro)}</p>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:22px; margin-top:30px;">${galleryHtml}
    </div>
  </section>

  <section class="section pale">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${esc(cfg.comparison.eyebrow)}</p>
        <h2>${esc(cfg.comparison.h2)}</h2>
      </div>
      <p>${esc(cfg.comparison.intro)}</p>
    </div>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead><tr>${tableHead}</tr></thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>
    <div class="callout">
      <h4>${esc(cfg.warranty.title)}</h4>
      <p>${esc(cfg.warranty.text)}</p>
    </div>
  </section>

  <section class="section">
    <p class="eyebrow">${esc(cfg.process.eyebrow)}</p>
    <h2>${esc(cfg.process.h2)}</h2>
    <div class="process">${processHtml}</div>
  </section>

  <section class="section pale features-section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${esc(cfg.why.eyebrow)}</p>
        <h2>${esc(cfg.why.h2)}</h2>
      </div>
      <p>${esc(cfg.why.intro)}</p>
    </div>
    <div class="features-grid">${whyHtml}
    </div>
    <div style="background:#222321; color:#f7f4ed; border:1px solid #c39a68; padding:28px 32px; margin-top:34px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px;">
      <div style="max-width:680px;">
        <h3 style="color:#ffffff; margin:0 0 8px 0; font-size:21px; font-weight:600;">${esc(cfg.banner.title)}</h3>
        <p style="color:#d8d9d0; margin:0; font-size:14.5px; line-height:1.65;">${esc(cfg.banner.body)}</p>
      </div>
      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <a class="button" href="${cfg.contactHref}">${esc(cfg.banner.primaryCta)}</a>
        <a class="button" href="${cfg.banner.waHref}" target="_blank" rel="noopener noreferrer" style="background:#262a22; color:#ffffff; border:1px solid #c39a68;">${esc(cfg.banner.waCta)}</a>
      </div>
    </div>
    <div style="margin-top:26px; display:flex; flex-wrap:wrap; gap:12px; align-items:center;">
      <span style="font-size:13px; font-weight:700; color:#764d20; text-transform:uppercase; letter-spacing:0.06em;">${esc(cfg.relatedLabel)}</span>
      ${relatedHtml}
    </div>
  </section>

  <section class="section faq-section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${esc(cfg.faqSection.eyebrow)}</p>
        <h2>${esc(cfg.faqSection.h2)}</h2>
      </div>
      <p>${esc(cfg.faqSection.intro)}</p>
    </div>
    <div class="faq-grid">${faqHtml}
    </div>
  </section>

  <section class="cta">
    <p class="eyebrow">${esc(cfg.cta.eyebrow)}</p>
    <h2>${cfg.cta.h2Html}</h2>
    <a class="button" href="${cfg.contactHref}">${esc(cfg.cta.buttonLabel)}</a>
    <a class="plain" href="tel:+971505334861">${esc(cfg.cta.phoneLabel)}</a>
  </section>
</main>${isAr ? AR_FOOTER : EN_FOOTER}<a class="floating" href="${cfg.banner.waHref}" aria-label="${isAr ? 'تواصل مع نسق عبر الواتساب' : 'Contact NASAQ on WhatsApp'}">${isAr ? 'واتساب' : 'WhatsApp'}</a></body></html>`;
}

const PAGES = [
  {
    lang: 'en',
    path: '/services/moroccan-decor-hand-carving-grg/',
    enPath: '/services/moroccan-decor-hand-carving-grg/',
    arPath: '/ar/services/moroccan-decor-hand-carving-grg/',
    contactHref: '/contact/?service=moroccan-decor-hand-carving-grg',
    ogImage: 'https://nasaqfitout.ae/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg',
    title: 'Moroccan Decor, Hand Carving, Bespoke Moulds & GRG/GRC Abu Dhabi | NASAQ',
    metaDescription: 'Moroccan decor contractor in Abu Dhabi & UAE specializing in hand carving (نقش ونحت), bespoke on-site silicone mould making, arches, cornices, ceiling roses, pillars, GRG/GRC decorative works, and Moroccan zellige tiles. Full fit-out execution — specialists in classical and art works.',
    breadcrumbName: 'Moroccan Decor, Hand Carving & GRG/GRC',
    schemaServiceName: 'Moroccan Decor, Hand Carving, Bespoke Mould Making, GRG/GRC & Zellige in Abu Dhabi',
    schemaServiceType: 'Moroccan Architectural Decor, Hand Carving, Bespoke Silicone Mould Making, GRG/GRC Decorative Works & Zellige',
    intro: {
      eyebrow: 'Services / Abu Dhabi & UAE · Classical & Art Works',
      h1: 'Moroccan decor, hand carving, bespoke mould making & GRG/GRC works in Abu Dhabi.',
      lead: 'Full fit-out execution — specialists in classical and art works. Our Moroccan craftsmen engrave, carve, sculpt, draw on site, and cast bespoke silicone moulds by hand to execute arches, cornices, ceiling roses, pillars, GRG/GRC works, and Moroccan zellige across Abu Dhabi and the UAE.'
    },
    overview: {
      eyebrow: 'Hand Craftsmanship Beyond Machine Limits',
      h2Html: 'Drawn on site.<br>Carved and cast by hand.',
      lead: 'As Moroccan master craftsmen, our team engraves, carves, and sculpts decorative elements by hand — creating bespoke architectural pieces even where a CNC machine or factory catalog cannot reach.',
      paragraphs: [
        'Rather than forcing your villa, majlis, or commercial interior into generic ready-made foam profiles, NASAQ designs and draws cornices, arches, ceiling roses, decorative pillars, and intricate reliefs directly to your room proportions on site. Custom elements are sculpted by hand and cast in bespoke silicone moulds so every repeat across a majlis or villa holds razor-sharp artisanal depth.',
        'Alongside hand-carved gypsum, GRG (Glassfiber Reinforced Gypsum), GRC (Glassfiber Reinforced Concrete), Moroccan zellige, and decorative painting, NASAQ is a complete interior fit-out execution contractor — executing approved drawings, 3D designs, BOQs, or reference photos to handover, both directly and as a specialist subcontractor across Abu Dhabi and Dubai.'
      ],
      ctaLabel: 'Request an itemized quotation'
    },
    scopes: {
      eyebrow: 'Confirmed Classical & Moroccan Art Scope',
      h2Html: 'Bespoke luxury decorative works,<br>never factory mass production.',
      intro: 'Every decorative element is proportioned to site elevation and coordinated with your full interior fit-out.',
      items: [
        {
          tag: 'Artisanal Sculpting',
          title: 'Hand Carving & Bespoke Silicone Mould Making',
          desc: 'True hand engraving, carving, and sculpting (نقش ونحت) directly on site or in custom-made silicone moulds—reproducing any bespoke luxury design that standard factory moulds or machines cannot execute.',
          pills: ['Hand Carving (نقش ونحت)', 'Bespoke Silicone Moulds', 'Custom Luxury Profiles']
        },
        {
          tag: 'Classical Orders',
          title: 'Arches, Cornices, Ceiling Roses & Decorative Pillars',
          desc: 'Architectural arches, multi-stepped cornices, carved ceiling roses (medallions), fluted columns, capitals, and decorative pillars proportioned by hand to exact ceiling heights.',
          pills: ['Arches & Cornices', 'Ceiling Roses', 'Decorative Pillars']
        },
        {
          tag: 'Engineered Castings',
          title: 'GRG & GRC Decorative Works',
          desc: 'High-strength Glassfiber Reinforced Gypsum (GRG) for seamless interior sculptural features and Glassfiber Reinforced Concrete (GRC) for durable architectural cladding and exterior decorative elements.',
          pills: ['GRG Interior Works', 'GRC Decorative Works', 'High-Strength Castings']
        },
        {
          tag: 'Moroccan Heritage Surfaces',
          title: 'Moroccan Zellige & Ceramic Tiles',
          desc: 'Authentic installation of hand-glazed Moroccan zellige mosaics and decorative ceramic tiles for majlis accents, courtyards, feature walls, and luxury residential spaces across the UAE.',
          pills: ['Moroccan Zellige UAE', 'Decorative Ceramic Tiles', 'Artisanal Tile Setting']
        },
        {
          tag: 'Islamic & Arabic Heritage',
          title: 'Moroccan-Style & Arabic Majlis Execution',
          desc: 'Complete Moroccan-style interiors, Islamic geometric plasterwork, classical and neoclassical majlis decoration executed from approved 3D designs, consultant drawings, or reference photos.',
          pills: ['Moroccan Decor Abu Dhabi', 'Islamic Decor', 'Arabic Majlis Execution']
        },
        {
          tag: 'Artisanal Finishes',
          title: 'Decorative Painting & Architectural Finishing',
          desc: 'Bespoke decorative painting, nuanced matte classical finishes, antique patinas, and Level-5 architectural surface preparation coordinated with wall panelling and ceilings.',
          pills: ['Decorative Painting', 'Classical Finishes', 'Level-5 Preparation']
        }
      ]
    },
    gallery: {
      eyebrow: 'Verified On-Site Hand Craftsmanship in Abu Dhabi',
      h2: 'Real sculpted plasterwork and hand-run profiles executed by NASAQ.',
      intro: 'Every photo below documents genuine NASAQ on-site execution in Abu Dhabi villas — never stock images or factory catalogs.',
      items: [
        {
          src: '/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg',
          alt: 'Hand-shaped fluted decorative pillar, carved capital, ceiling rose and dentil cornice in Saadiyat Island SDE3 Abu Dhabi',
          caption: 'Saadiyat Island (SDE3), Abu Dhabi — On-site hand-shaped fluted pillars, sculpted Corinthian capitals, ceiling rose medallion, and stepped cornices.',
          href: '/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
          linkLabel: 'Inspect Saadiyat SDE3 Case Study →'
        },
        {
          src: '/assets/al-mushrif-custom-cornice/four-custom-boiserie-banoh-profiles-scratch.jpg',
          alt: 'Four custom solid fibrous plaster moulding profiles hand-run from scratch on site in Al Mushrif Abu Dhabi',
          caption: 'Al Mushrif, Abu Dhabi — Custom decorative profiles hand-run from scratch on site to match a homeowner reference photo and offer bespoke design options.',
          href: '/insights/al-mushrif-custom-gypsum-cornice-boiserie-mockups-case-study/',
          linkLabel: 'See Al Mushrif On-Site Craft →'
        },
        {
          src: '/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg',
          alt: 'Full-scale 1:1 hand-run solid fibrous plaster cornice mock-up mounted on Abu Dhabi villa ceiling for client approval',
          caption: 'Al Mushrif, Abu Dhabi — Live 1:1 full-scale ceiling cornice mock-up mounted on site so the homeowner inspects shadow depth before full villa casting.',
          href: '/insights/al-mushrif-custom-gypsum-cornice-boiserie-mockups-case-study/',
          linkLabel: 'Read 1:1 Mock-Up Process →'
        }
      ]
    },
    comparison: {
      eyebrow: 'Hand-Crafted Masonry vs. Generic Mass Production',
      h2: 'Why Abu Dhabi villa owners choose hand carving, bespoke silicone moulds, and GRG/GRC',
      intro: 'Understanding the structural and aesthetic difference between authentic artisanal casting and off-the-shelf foam or rigid factory trims.',
      headers: ['Architectural Element', 'NASAQ Hand Carving & Bespoke Mould Approach', 'Generic Ready-Made Foam / Catalog Trims', 'Long-Term Result in UAE Homes'],
      rows: [
        ['Cornices, Arches & Ceiling Roses', 'Drawn on site to room height; hand-run or cast in bespoke silicone moulds using fibrous solid plaster or GRG.', 'Fixed catalog profiles cut and glued with visible repeat joints.', 'Exact architectural proportions with crisp shadow lines and zero seam cracking.'],
        ['Decorative Pillars & Capitals', 'Hand-sculpted and cast around reinforced cores with custom fluting and ornate carved capitals.', 'Lightweight hollow plastic sleeves that dent or split at joints.', 'Monumental architectural presence built for decades of structural stability.'],
        ['Deep Undercuts & Islamic Motifs (نقش ونحت)', 'Hand-carved and engraved directly by Moroccan artisans where 3-axis CNC routers cannot cut deep undercuts.', 'Flat, shallow machine-cut relief lacking true sculptural shadow.', 'Authentic heirloom artistry impossible to imitate by machine production.'],
        ['GRG & GRC Architectural Castings', 'Custom-formulated GRG for seamless interiors and GRC for weather-exposed exterior ornamental elements.', 'Standard brittle plaster or low-grade resin prone to heat warping.', 'High strength-to-weight performance suited to Abu Dhabi & Dubai climates.']
      ]
    },
    warranty: {
      title: 'Written Workmanship Warranty (Material-Matched)',
      text: 'Moroccan-style decorative work warranted for over 50 years. Gypsum board work warranted 5–15 years depending on material quality selected (standard 5–10 years, premium 10–15 years). Exact warranty terms confirmed in writing per project.'
    },
    process: {
      eyebrow: 'From Concept Photo or Drawing to Artisanal Handover',
      h2: 'How our craftsmen execute bespoke decorative works on site.',
      steps: [
        {
          num: '01',
          title: 'Site Survey & On-Site Drawing',
          desc: 'We review your approved drawings, 3D design, BOQ, or reference photo, measure exact ceiling heights and spans, and draw bespoke profiles directly to room scale.'
        },
        {
          num: '02',
          title: 'Hand Carving & Silicone Moulds',
          desc: 'Master artisans carve the master pattern by hand and fabricate bespoke silicone moulds (or hand-run fibrous profiles) for live 1:1 visual approval on site.'
        },
        {
          num: '03',
          title: 'Casting, Fixing & Framing',
          desc: 'Arches, cornices, ceiling roses, pillars, GRG/GRC elements, or Moroccan zellige tiles are cast, mechanically braced, and fixed cleanly into the structure.'
        },
        {
          num: '04',
          title: 'Decorative Finishing & Handover',
          desc: 'Seamless joint dressing, decorative painting or matte Level-5 finish, final snagging inspection, and clean handover.'
        }
      ]
    },
    why: {
      eyebrow: 'Why NASAQ · Abu Dhabi & Dubai',
      h2: 'Full fit-out execution — specialists in classical and art works.',
      intro: 'Rare artisanal Moroccan hand-carving combined with the reliability of a registered Abu Dhabi interior fit-out contractor.',
      items: [
        {
          title: 'Moroccan Craftsmen & Experienced Team',
          desc: 'NASAQ team — 11 years experience under Ossama Tbili\'s lead — bringing authentic Moroccan hand-carving, bespoke silicone mould making, and complete multi-trade fit-out execution under one roof.'
        },
        {
          title: 'Direct Execution, Subcontracting & ADGPG Registration',
          desc: 'We execute direct villa and majlis commissions as well as specialist decorative and fit-out subcontracting for main contractors and interior designers. Registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229).'
        },
        {
          title: 'Abu Dhabi First, Dubai & UAE Coverage',
          desc: 'Serving Saadiyat Island, Khalifa City, Yas Island, Al Bateen, Al Mushrif, Al Reem Island, Mohammed Bin Zayed City, Mussafah, and Al Ain — plus bespoke Moroccan and classical commissions across Dubai and the UAE.'
        }
      ]
    },
    banner: {
      title: 'Send Your Reference Photo, 3D Render, Drawings, or BOQ',
      body: 'Whether you want custom hand-carved arches, cornices, ceiling roses, decorative pillars, GRG/GRC elements, or Moroccan zellige tiles in Abu Dhabi or Dubai, share your brief for an itemized quotation within 24–48 hours.',
      primaryCta: 'Request an itemized quotation',
      waCta: 'WhatsApp +971 50 533 4861 →',
      waHref: 'https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20would%20like%20an%20itemized%20quotation%20for%20Moroccan%20decor%2C%20hand%20carving%2C%20bespoke%20moulds%2C%20or%20GRG%2FGRC%20works%20in%20Abu%20Dhabi.'
    },
    relatedLabel: 'Related Services & Completed Work:',
    relatedLinks: [
      { href: '/services/wall-mouldings-boiserie/', label: 'Wall Mouldings & Boiserie' },
      { href: '/services/gypsum-board-works/', label: 'Gypsum Board Works' },
      { href: '/services/false-ceilings/', label: 'False & Acoustic Ceilings' },
      { href: '/services/mdf-hdf-wall-cladding/', label: 'MDF & HDF Wall Cladding' },
      { href: '/services/villa-fit-out/', label: 'Villa Fit-Out' },
      { href: '/completed-projects/', label: 'Completed Abu Dhabi Projects' },
      { href: '/contact/', label: 'Contact & Quotation' }
    ],
    faqSection: {
      eyebrow: 'Frequently Asked Questions',
      h2: 'Answers on Moroccan decor, hand carving, silicone moulds & GRG/GRC.',
      intro: 'Clear facts on artisanal craft, bespoke mould making, zellige tiles, warranty terms, and quotation requests.'
    },
    faqs: [
      {
        q: 'Can NASAQ hand-carve and create custom moulds for a design from a photo or 3D render?',
        a: 'Yes. As Moroccan craftsmen, our team engraves, carves, and sculpts by hand — even intricate motifs where machines cannot reach. We draw arches, cornices, ceiling roses, and pillars directly on site and make bespoke silicone moulds to cast any luxury design accurately.'
      },
      {
        q: 'What is the difference between GRG and GRC decorative works?',
        a: 'GRG (Glassfiber Reinforced Gypsum) is a high-strength, smooth-finish cast mineral composite ideal for bespoke interior cornices, arches, ceiling roses, pillars, and sculptural walls. GRC (Glassfiber Reinforced Concrete) is formulated for exterior weather resistance and heavy-duty architectural decorative elements.'
      },
      {
        q: 'Does NASAQ supply and install Moroccan zellige and decorative ceramic tiles in the UAE?',
        a: 'Yes. NASAQ executes Moroccan zellige mosaic and ceramic tile installations alongside full interior fit-out, decorative plasterwork, and majlis finishes across Abu Dhabi, Dubai, and the UAE.'
      },
      {
        q: 'What warranty does NASAQ provide on Moroccan-style decorative work and gypsum board?',
        a: 'Moroccan-style decorative work warranted for over 50 years. Gypsum board work warranted 5–15 years depending on material quality selected (standard 5–10 years, premium 10–15 years). Exact warranty terms confirmed in writing per project.'
      },
      {
        q: 'Does NASAQ only do classical or Moroccan decor, or complete fit-out too?',
        a: 'NASAQ provides full fit-out execution — specialists in classical and art works. Alongside Moroccan hand carving, GRG/GRC, and classical mouldings, we execute complete modern, neoclassical, and classical villa, office, and commercial fit-outs including gypsum board, ceilings, partitions, MDF/HDF cladding, woodwork, painting, wallpaper, and flooring.'
      },
      {
        q: 'What do you need to give a quotation for hand carving, arches, GRG/GRC, or zellige works?',
        a: 'Share your reference photos, approved drawings, 3D renders, or BOQ along with approximate dimensions and your location in Abu Dhabi or Dubai via WhatsApp (+971 50 533 4861), email (info@nasaqfitout.ae / ossama@nasaqfitout.ae), or our contact form. We provide an itemized quotation within 24–48 hours.'
      }
    ],
    cta: {
      eyebrow: 'Commission Bespoke Hand-Carved Craftsmanship',
      h2Html: 'Share your drawings,<br>photo or BOQ.',
      buttonLabel: 'Request an itemized quotation',
      phoneLabel: 'Call +971 50 533 4861 · info@nasaqfitout.ae'
    }
  },
  {
    lang: 'ar',
    path: '/ar/services/moroccan-decor-hand-carving-grg/',
    enPath: '/services/moroccan-decor-hand-carving-grg/',
    arPath: '/ar/services/moroccan-decor-hand-carving-grg/',
    contactHref: '/ar/contact/?service=moroccan-decor-hand-carving-grg',
    ogImage: 'https://nasaqfitout.ae/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg',
    title: 'ديكور مغربي، نقش ونحت يدوي، قوالب سيليكون وأعمال GRG/GRC والزليج في أبوظبي | نسق',
    metaDescription: 'مقاول ديكور مغربي في أبوظبي والإمارات متخصص في النقش والنحت اليدوي وصناعة قوالب السيليكون في الموقع، تنفيذ الأقواس والكرانيش وصرر الأسقف والأعمدة، أعمال GRG وGRC الديكورية، والزليج المغربي وبلاط السيراميك. تنفيذ فيت آوت متكامل — متخصصون في الأعمال الكلاسيكية والفنية.',
    breadcrumbName: 'الديكور المغربي والنقش اليدوي وأعمال GRG/GRC',
    schemaServiceName: 'الديكور المغربي، النقش والنحت اليدوي، قوالب السيليكون، أعمال GRG/GRC والزليج في أبوظبي',
    schemaServiceType: 'ديكور مغربي، نقش ونحت يدوي، صناعة قوالب سيليكون مخصصة، أعمال GRG/GRC وزليج مغربي',
    intro: {
      eyebrow: 'خدماتنا · أبوظبي والإمارات · الأعمال الكلاسيكية والفنية',
      h1: 'الديكور المغربي، النقش والنحت اليدوي، قوالب السيليكون وأعمال GRG/GRC والزليج في أبوظبي.',
      lead: 'تنفيذ فيت آوت متكامل — متخصصون في الأعمال الكلاسيكية والفنية. كحرفيين مغاربة، نقوم بالنقش والنحت وصناعة قوالب السيليكون يدوياً في الموقع حتى في أدق التفاصيل التي لا تستطيع الآلات تنفيذها.'
    },
    overview: {
      eyebrow: 'حرفية يدوية تتجاوز حدود الآلات',
      h2Html: 'نرسمها في الموقع.<br>وننحتها ونصبّها يدوياً.',
      lead: 'بصفتنا حرفيين مغاربة متخصصين، ننقش وننحت ونشكّل العناصر المعمارية يدوياً ونصنع لها قوالب سيليكون مخصصة — حتى للتصاميم الفاخرة المعقّدة التي تعجز عنها الماكينات وقوالب المصانع الجاهزة.',
      paragraphs: [
        'بدلاً من حصر فيلتك أو مجلسك في قطاعات جاهزة تقليدية، يقوم فريق نسق برسم وتصميم الكرانيش والأقواس وصرر الأسقف والأعمدة الديكورية والزخارف مباشرةً في الموقع بما يتناسب مع ارتفاع السقف وأبعاد الغرفة، ثم نحتها يدوياً وصبّها في قوالب سيليكون مخصصة لإنتاج أي تصميم فاخر بدقة فنية متكاملة.',
        'وإلى جانب النقش والنحت اليدوي وأعمال GRG وGRC والزليج المغربي والدهانات الديكورية، تعمل نسق كمقاول تنفيذ فيت آوت متكامل يحوّل المخططات المعتمدة وتصاميم 3D وجداول الكميات أو الصور المرجعية إلى واقع مبني بالتعاقد المباشر أو كمقاول باطن في أبوظبي ودبي.'
      ],
      ctaLabel: 'طلب عرض أسعار تفصيلي'
    },
    scopes: {
      eyebrow: 'نطاق الأعمال الكلاسيكية والفنية المغربية',
      h2Html: 'تصاميم ديكورية فاخرة باليد،<br>لا إنتاجاً تجارياً بالمصانع.',
      intro: 'كل عنصر زخرفي يُصمَّم ويُنحت ليتكامل مع ارتفاعات الموقع وبقية أعمال التشطيب الداخلي.',
      items: [
        {
          tag: 'نقش ونحت أصيل',
          title: 'النقش والنحت اليدوي وصناعة قوالب السيليكون',
          desc: 'نقش ونحت يدوي مباشر وصناعة قوالب سيليكون مخصصة في الموقع لإنتاج أدق التصاميم الفاخرة والزخارف العميقة التي تعجز عنها آلات القطع التقليدية.',
          pills: ['نقش ونحت يدوي', 'قوالب سيليكون مخصصة', 'تصاميم فاخرة خاصة']
        },
        {
          tag: 'العناصر الكلاسيكية',
          title: 'الأقواس والكرانيش وصرر الأسقف والأعمدة الديكورية',
          desc: 'تصميم وتشكيل الأقواس المعمارية، والكرانيش المتدرجة، وصرر الأسقف المنحوتة، والأعمدة المخددة والتيجان الديكورية بنسب متناسقة مع أبعاد المجلس أو الفيلا.',
          pills: ['أقواس وكرانيش', 'صرر أسقف', 'أعمدة ديكورية']
        },
        {
          tag: 'الصب المعماري المسلّح',
          title: 'أعمال GRG وGRC الديكورية',
          desc: 'أعمال الجبس المسلّح بالألياف الزجاجية (GRG) للتفاصيل الداخلية المنحوتة عالية المتانة، والخرسانة المسلّحة بالألياف (GRC) للعناصر المعمارية والواجهات الديكورية.',
          pills: ['أعمال GRG داخلية', 'أعمال GRC ديكورية', 'صب معماري عالي المتانة']
        },
        {
          tag: 'الحرفية المغربية',
          title: 'الزليج المغربي وبلاط السيراميك',
          desc: 'تنفيذ وتركيب الزليج المغربي الأصيل وبلاط السيراميك الديكوري للجدران المميزة والمجالس والأفنية والفلل الراقية في أبوظبي والإمارات.',
          pills: ['زليج مغربي الإمارات', 'بلاط سيراميك ديكوري', 'تركيب حرفي متقن']
        },
        {
          tag: 'مجالس عربية وإسلامية',
          title: 'الديكور المغربي وتنفيذ المجالس الكلاسيكية والإسلامية',
          desc: 'تنفيذ الديكور المغربي والزخارف الإسلامية والمجالس العربية والكلاسيكية والنيوكلاسيك مباشرة من المخططات المعتمدة وتصاميم 3D أو الصور المرجعية.',
          pills: ['ديكور مغربي أبوظبي', 'ديكور إسلامي', 'تنفيذ مجالس عربية']
        },
        {
          tag: 'تشطيبات فنية',
          title: 'الدهانات الديكورية والتشطيبات الفنية الفاخرة',
          desc: 'دهانات ديكورية فاخرة وتعتيق فني وتشطيب أسطح ناعم Level-5 متكامل مع البانوهات والأقواس والأسقف المعمارية.',
          pills: ['دهانات ديكورية', 'تشطيبات كلاسيكية', 'تجهيز Level-5']
        }
      ]
    },
    gallery: {
      eyebrow: 'توثيق ميداني للحرفية اليدوية في أبوظبي',
      h2: 'أعمال نحت وسحب جبس حقيقية منفّذة في مواقع أبوظبي.',
      intro: 'جميع الصور التالية لأعمال حقيقية نفّذها حرفيو نسق داخل فلل أبوظبي — وليست صوراً تجارية أو كتالوجات.',
      items: [
        {
          src: '/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg',
          alt: 'عمود مخدد وتاج كورنثي وصرة سقف وكورنيش مسنن منفذ يدوياً في جزيرة السعديات SDE3 بأبوظبي',
          caption: 'جزيرة السعديات (SDE3)، أبوظبي — أعمدة مخددة، تيجان منحوتة، صرر أسقف وكرانيش متدرجة مُنفّذة يدوياً داخل الفيلا.',
          href: '/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
          linkLabel: 'استعرض دراسة حالة السعديات SDE3 ←'
        },
        {
          src: '/assets/al-mushrif-custom-cornice/four-custom-boiserie-banoh-profiles-scratch.jpg',
          alt: 'أربعة قطاعات بانوهات وزخارف جبسية مسحوبة يدوياً من الصفر في المشرف بأبوظبي',
          caption: 'المشرف، أبوظبي — سحب قطاعات بانوهات وزخارف جدارية من الصفر في الموقع لمطابقة صورة العميلة وتقديم خيارات تصميم إضافية.',
          href: '/ar/insights/al-mushrif-custom-gypsum-cornice-boiserie-mockups-case-study/',
          linkLabel: 'شاهد التوثيق الميداني في المشرف ←'
        },
        {
          src: '/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg',
          alt: 'عينة حية 1:1 لكورنيش جبس مسحوب يدوياً مركب على سقف فيلا في المشرف بأبوظبي قبل الصب الكامل',
          caption: 'المشرف، أبوظبي — تركيب عينة حية بمقاس 1:1 مباشرةً على السقف لاعتماد العميلة للشكل والعمق قبل التنفيذ الكامل.',
          href: '/ar/insights/al-mushrif-custom-gypsum-cornice-boiserie-mockups-case-study/',
          linkLabel: 'اقرأ تفاصيل العينات الحية 1:1 ←'
        }
      ]
    },
    comparison: {
      eyebrow: 'الحرفية اليدوية مقابل الإنتاج التجاري الجاهز',
      h2: 'لماذا يختار ملاك الفلل النقش اليدوي وقوالب السيليكون وأعمال GRG/GRC؟',
      intro: 'مقارنة واضحة بين الصب والنحت الحرفي اليدوي وبين القطاعات الجاهزة المصنوعة من الفوم أو الماكينات التقليدية.',
      headers: ['العنصر المعماري', 'منهجية نسق للنقش اليدوي وقوالب السيليكون', 'القطاعات الجاهزة والفوم التجاري', 'النتيجة طويلة الأمد في الإمارات'],
      rows: [
        ['الكرانيش والأقواس وصرر الأسقف', 'تُرسَم في الموقع وفق ارتفاع السقف وتُشكّل يدوياً أو تُصب في قوالب سيليكون مخصصة بجبس مدعّم بالألياف أو GRG.', 'أشكال جاهزة محدودة تُلصق بفواصل متكررة ظاهرة.', 'نسب معمارية متناغمة وخطوط ظل حادة وثبات بلا شروخ.'],
        ['الأعمدة الديكورية والتيجان', 'تُشكّل وتُنحت يدوياً حول تدعيم داخلي متين مع تخديد دقيق وتيجان منحوتة حسب الطلب.', 'أغلفة خفيفة مفرّغة تتشقق عند الوصلات أو تتضرر من الصدمات.', 'هيبة معمارية راسخة وتماسك إنشائي يدوم لعقود طويلة.'],
        ['النقش العميق والزخارف الإسلامية (نقش ونحت)', 'نقش ونحت يدوي مباشر يبرع في التفاصيل الغائرة التي لا تصل إليها ماكينات CNC التقليدية.', 'حفر سطحي مسطّح يفتقر للعمق الفني والحضور البصري.', 'قيمة فنية حقيقية لا يمكن تقليدها بالإنتاج الآلي.'],
        ['أعمال GRG وGRC المعمارية', 'تركيبات GRG فائقة النعومة للداخل وألواح GRC المقاومة للعوامل الجوية للخارج.', 'مواد هشة تتأثر بالحرارة والرطوبة الساحلية.', 'قوة عالية وثبات أبعاد ملائم لمناخ أبوظبي ودبي.']
      ]
    },
    warranty: {
      title: 'ضمان مكتوب حسب جودة المواد المختارة',
      text: 'الأعمال الديكورية بالطراز المغربي مكفولة لأكثر من 50 عاماً. أعمال الجبس بورد مكفولة لمدة 5 إلى 15 عاماً حسب جودة المواد المختارة (القياسية 5–10 أعوام، الممتازة 10–15 عاماً). تُؤكَّد شروط الضمان الدقيقة كتابياً لكل مشروع.'
    },
    process: {
      eyebrow: 'من الصورة أو المخطط حتى التسليم الفني',
      h2: 'كيف ينفّذ حرفيونا الأعمال الديكورية والنقش اليدوي في الموقع.',
      steps: [
        {
          num: '01',
          title: 'المعاينة والرسم المباشر في الموقع',
          desc: 'نراجع المخططات أو تصميم 3D أو جدول الكميات أو الصورة المرجعية، ونأخذ الأبعاد الدقيقة ونرسم قطاعات الأقواس والكرانيش وفق مقياس الغرفة.'
        },
        {
          num: '02',
          title: 'النحت اليدوي وصناعة قوالب السيليكون',
          desc: 'ينحت الحرفيون النموذج الأصلي يدوياً ويصنعون قوالب سيليكون مخصصة (أو عينات مسحوبة 1:1) لاعتمادها بصرياً في الموقع قبل الصب.'
        },
        {
          num: '03',
          title: 'الصب والتدعيم والتركيب',
          desc: 'صب وتثبيت الأقواس والكرانيش وصرر الأسقف والأعمدة وعناصر GRG/GRC أو تركيب الزليج المغربي بتثبيت ميكانيكي متقن.'
        },
        {
          num: '04',
          title: 'الدهان الديكوري والتسليم النظيف',
          desc: 'توحيد الفواصل وتنفيذ الدهانات الديكورية أو تشطيب Level-5 المطفي وفحص أدق التفاصيل قبل التسليم النهائي.'
        }
      ]
    },
    why: {
      eyebrow: 'لماذا نسق · أبوظبي ودبي',
      h2: 'تنفيذ فيت آوت متكامل — متخصصون في الأعمال الكلاسيكية والفنية.',
      intro: 'حرفية النقش المغربي الأصيلة مدعومة بانضباط شركة تنفيذ ديكور وفيت آوت مسجّلة في أبوظبي.',
      items: [
        {
          title: 'حرفيون مغاربة وفريق متمرس',
          desc: 'فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي — يجمع بين أصالة النقش والنحت المغربي وصناعة قوالب السيليكون وقدرة الفيت آوت الكامل تحت إدارة واحدة.'
        },
        {
          title: 'تعاقد مباشر ومقاولة باطن ومورّد مسجّل',
          desc: 'ننفّذ مشاريع الفلل والمجالس مباشرةً وكذلك عقود الباطن للمقاولين الرئيسيين ومكاتب التصميم. شركة نسق مورّد مسجّل لدى حكومة أبوظبي (رقم المورّد في منصة ADGPG: 208229).'
        },
        {
          title: 'تغطية أبوظبي أولاً ثم دبي والإمارات',
          desc: 'نخدم جزيرة السعديات، مدينة خليفة، جزيرة ياس، البطين، المشرف، جزيرة الريم، مدينة محمد بن زايد، مصفح، والعين، مع تنفيذ مشاريع الديكور المغربي والكلاسيكي في دبي وكافة الإمارات.'
        }
      ]
    },
    banner: {
      title: 'أرسل الصورة المرجعية أو تصميم 3D أو المخطط أو جدول الكميات',
      body: 'سواء كنت تخطط لأقواس وكرانيش وصرر أسقف وأعمدة منحوتة يدوياً، أو أعمال GRG وGRC، أو زليج مغربي في أبوظبي أو دبي، شاركنا تفاصيل مشروعك لعرض سعر تفصيلي خلال 24–48 ساعة.',
      primaryCta: 'طلب عرض أسعار تفصيلي',
      waCta: 'واتساب 0505334861 971+ ←',
      waHref: 'https://wa.me/971505334861?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%81%D8%B1%D9%8A%D9%82%20%D9%86%D8%B3%D9%82%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%B7%D9%84%D8%A8%20%D8%B9%D8%B1%D8%B6%20%D8%B3%D8%B9%D8%B1%20%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84%20%D8%A7%D9%84%D8%AF%D9%8A%D9%83%D9%88%D8%B1%20%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%D9%8A%20%D9%88%D8%A7%D9%84%D9%86%D9%82%D8%B4%20%D8%A7%D9%84%D9%8A%D8%AF%D9%88%D9%8A%20%D9%88%D8%A3%D8%B9%D9%85%D8%A7%D9%84%20GRG%2FGRC%20%D9%88%D8%A7%D9%84%D8%B2%D9%84%D9%8A%D8%AC%20%D9%81%D9%8A%20%D8%A3%D8%A8%D9%88%D8%B8%D8%A8%D9%8A.'
    },
    relatedLabel: 'خدمات وأعمال منفّذة ذات صلة:',
    relatedLinks: [
      { href: '/ar/services/wall-mouldings-boiserie/', label: 'بانوهات وبوازيري الجدران' },
      { href: '/ar/services/gypsum-board-works/', label: 'أعمال ألواح الجبس بورد' },
      { href: '/ar/services/false-ceilings/', label: 'الأسقف المستعارة والصوتية' },
      { href: '/ar/services/mdf-hdf-wall-cladding/', label: 'تكسيات جدارية MDF وHDF' },
      { href: '/ar/services/villa-fit-out/', label: 'فيت آوت الفلل والمجالس' },
      { href: '/ar/completed-projects/', label: 'المشاريع المنفذة في أبوظبي' },
      { href: '/ar/contact/', label: 'اتصل بنا وطلب التسعير' }
    ],
    faqSection: {
      eyebrow: 'الأسئلة الشائعة',
      h2: 'إجابات واضحة حول الديكور المغربي والنقش اليدوي وأعمال GRG/GRC.',
      intro: 'معلومات دقيقة عن النحت اليدوي وقوالب السيليكون والزليج المغربي وشروط الضمان وطلب التسعير.'
    },
    faqs: [
      {
        q: 'هل تنفّذ نسق النقش والنحت اليدوي وصناعة قوالب السيليكون حسب صورة أو تصميم 3D؟',
        a: 'نعم. كحرفيين مغاربة، ينقش فريقنا وينحت يدوياً حتى أدق التفاصيل التي لا تستطيع الآلات تنفيذها. نرسم الأقواس والكرانيش وصرر الأسقف والأعمدة في الموقع ونصنع قوالب سيليكون مخصصة لصب أي تصميم فاخر بدقة.'
      },
      {
        q: 'ما الفرق بين أعمال GRG وأعمال GRC الديكورية؟',
        a: 'مادة GRG (جبس مسلّح بالألياف الزجاجية) توفر تشطيباً داخلياً فائق النعومة وصلابة عالية للأقواس والكرانيش وصرر الأسقف والأعمدة الداخلية، بينما تُصمَّم مادة GRC (خرسانة مسلّحة بالألياف) لمقاومة العوامل الجوية في العناصر المعمارية الخارجية.'
      },
      {
        q: 'هل تنفّذ نسق تركيب الزليج المغربي وبلاط السيراميك في الإمارات؟',
        a: 'نعم، تتولى نسق تنفيذ وتركيب الزليج المغربي الأصيل وبلاط السيراميك الديكوري ضمن مشاريع الفلل والمجالس والفيت آوت الكامل في أبوظبي ودبي والإمارات.'
      },
      {
        q: 'ما هي شروط الضمان على أعمال الديكور المغربي والجبس بورد؟',
        a: 'الأعمال الديكورية بالطراز المغربي مكفولة لأكثر من 50 عاماً. أعمال الجبس بورد مكفولة لمدة 5 إلى 15 عاماً حسب جودة المواد المختارة (القياسية 5–10 أعوام، الممتازة 10–15 عاماً). تُؤكَّد شروط الضمان الدقيقة كتابياً لكل مشروع.'
      },
      {
        q: 'هل تتخصص نسق في الديكور الكلاسيكي والمغربي فقط أم في الفيت آوت الكامل؟',
        a: 'نسق تنفّذ أعمال الفيت آوت الكامل — ومتخصصة في الأعمال الكلاسيكية والفنية. إلى جانب النقش المغربي وأعمال GRG/GRC والكرانيش والأقواس، ننفّذ تشطيبات الفلل والمكاتب والمساحات التجارية الحديثة والنيوكلاسيك والكلاسيك بما يشمل الجبس بورد والأسقف والقواطع وتكسيات MDF/HDF والنجارة والدهانات وورق الجدران والأرضيات.'
      },
      {
        q: 'ما المطلوب للحصول على عرض سعر لأعمال النقش أو الأقواس أو GRG/GRC أو الزليج؟',
        a: 'أرسل الصورة المرجعية أو المخططات أو تصميم 3D أو جدول الكميات مع المقاسات التقريبية والموقع في أبوظبي أو دبي عبر واتساب (0505334861 971+) أو البريد الإلكتروني (info@nasaqfitout.ae أو ossama@nasaqfitout.ae)، وسنرسل عرض السعر التفصيلي خلال 24–48 ساعة.'
      }
    ],
    cta: {
      eyebrow: 'اطلب تنفيذ حرفية النقش والنحت اليدوي',
      h2Html: 'أرسل المخطط أو الصورة<br>أو جدول الكميات.',
      buttonLabel: 'طلب عرض أسعار تفصيلي',
      phoneLabel: 'اتصل بنا: 0505334861 971+ · info@nasaqfitout.ae'
    }
  }
];

for (const cfg of PAGES) {
  const outDir = path.join(DIST, cfg.path.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, 'index.html');
  const html = renderPage(cfg);
  fs.writeFileSync(outFile, html, 'utf8');
  console.log(`✅ Created: ${path.relative(path.join(__dirname, '..'), outFile)} (${html.length} bytes)`);
}
