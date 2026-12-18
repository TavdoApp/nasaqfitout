/**
 * Additive Service Page Generator — 18 Dec 2026
 * Creates 4 new bilingual service pages:
 *   1. /services/mdf-hdf-wall-cladding/ (EN + AR)
 *   2. /services/calcium-silicate-board-works/ (EN + AR)
 * Strictly additive: does NOT touch homepage, villa-fit-out, about, contact, or case studies.
 */

const fs = require('fs');
const path = require('path');

const DIST = path.join(__dirname, '..', 'dist');

const EN_NAV = `<nav aria-label="Main navigation"><a href="/services/">Services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights</a><a href="/about/">About</a><a href="/contact/">Contact</a></nav>`;
const AR_NAV = `<nav aria-label="التنقل الرئيسي"><a href="/ar/services/">الخدمات</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات</a><a href="/ar/about/">من نحن</a><a href="/ar/contact/">اتصل بنا</a></nav>`;

const EN_FOOTER = `<footer><div><span class="wordmark">NASAQ <span lang="ar">نسق</span></span><p>Spaces in harmony.</p><p class="small">NASAQ Interior Design Implementation Works – L.L.C – S.P.C<br>Abu Dhabi, United Arab Emirates</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">Instagram · @nasaq.fitout</a><a href="https://www.linkedin.com/company/nasaq-fitout" target="_blank" rel="noopener noreferrer">LinkedIn · NASAQ</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">Google Maps · NASAQ Profile</a></div><div><a href="/services/">Our services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights &amp; Guides</a><a href="/about/">About NASAQ</a><a href="/contact/">Request an itemized quotation</a><p class="small">© 2026 NASAQ</p></div></footer>`;
const AR_FOOTER = `<footer><div><span class="wordmark">نسق <span lang="en">NASAQ</span></span><p>تناغم في المساحات.</p><p class="small">شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م<br>أبوظبي، دولة الإمارات العربية المتحدة</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">إنستغرام · @nasaq.fitout</a><a href="https://www.linkedin.com/company/nasaq-fitout" target="_blank" rel="noopener noreferrer">لينكدإن · نسق</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">خرائط Google · ملف نسق</a></div><div><a href="/ar/services/">خدماتنا</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات والأدلة</a><a href="/ar/about/">عن نسق</a><a href="/ar/contact/">طلب عرض أسعار تفصيلي</a><p class="small">© 2026 نسق</p></div></footer>`;

function escapeHtml(str) {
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
      { '@type': 'Country', name: isAr ? 'الإمارات العربية المتحدة' : 'United Arab Emirates' }
    ]
  };
}

function renderServicePage(cfg) {
  const isAr = cfg.lang === 'ar';
  const htmlOpen = isAr ? '<html lang="ar" dir="rtl">' : '<html lang="en">';
  const canonicalUrl = `https://nasaqfitout.ae${cfg.path}`;
  const enUrl = `https://nasaqfitout.ae${cfg.enPath}`;
  const arUrl = `https://nasaqfitout.ae${cfg.arPath}`;
  const langSwitchHref = isAr ? cfg.enPath : cfg.arPath;
  const langSwitchLabel = isAr ? 'English' : 'العربية';
  const langSwitchAria = isAr ? 'English Version' : 'النسخة العربية';
  const skipText = isAr ? 'تخطي إلى المحتوى' : 'Skip to content';
  const brandHref = isAr ? '/ar/' : '/';
  const brandAria = isAr ? 'الرئيسية نسق' : 'NASAQ home';
  const logoAlt = isAr ? 'شعار شركة نسق لتنفيذ التصميم الداخلي والديكور' : 'NASAQ نسق approved logo';
  const navCtaText = isAr ? 'طلب استشارة' : 'Discuss your project';
  const navCtaWa = isAr
    ? 'https://wa.me/971505334861?text=مرحباً%20فريق%20نسق%2C%20أود%20مناقشة%20مشروع%20فيت%20آوت%20وديكور.'
    : 'https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20would%20like%20to%20discuss%20an%20interior%20fit-out%20project.';
  const menuAria = isAr ? 'افتح القائمة' : 'Open navigation';
  const menuText = isAr ? 'القائمة' : 'Menu';
  const floatingText = isAr ? 'واتساب' : 'WhatsApp';
  const floatingAria = isAr ? 'تواصل مع نسق عبر الواتساب' : 'Contact NASAQ on WhatsApp';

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
          { '@type': 'AdministrativeArea', name: isAr ? 'مدينة خليفة' : 'Khalifa City' },
          { '@type': 'AdministrativeArea', name: isAr ? 'جزيرة ياس' : 'Yas Island' },
          { '@type': 'AdministrativeArea', name: isAr ? 'جزيرة السعديات' : 'Saadiyat Island' },
          { '@type': 'AdministrativeArea', name: isAr ? 'جزيرة الريم' : 'Al Reem Island' },
          { '@type': 'AdministrativeArea', name: isAr ? 'مدينة محمد بن زايد' : 'Mohammed Bin Zayed City' }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: cfg.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a
          }
        }))
      }
    ]
  };

  const applicationsHtml = cfg.applications.items.map(item => `
        <div class="sector-card">
          <div class="sector-tag">${escapeHtml(item.tag)}</div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
          <div class="sector-pills">
            ${item.pills.map(p => `<span class="sector-pill">${escapeHtml(p)}</span>`).join('')}
          </div>
        </div>`).join('');

  const tableHeadHtml = cfg.comparison.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('');
  const tableRowsHtml = cfg.comparison.rows.map(row =>
    `<tr><td><strong>${escapeHtml(row[0])}</strong></td>${row.slice(1).map(c => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`
  ).join('');

  const capabilitiesHtml = cfg.capabilities.items.map(item => `
        <div class="feature-item">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </div>`).join('');

  const processHtml = cfg.process.steps.map(s =>
    `<article><span class="number">${escapeHtml(s.num)}</span><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.desc)}</p></article>`
  ).join('');

  const whyItemsHtml = cfg.whyNasaq.items.map(item => `
        <div class="feature-item">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </div>`).join('');

  const relatedLinksHtml = cfg.relatedLinks.map(link =>
    `<a href="${link.href}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">${escapeHtml(link.label)}</a>`
  ).join('');

  const faqHtml = cfg.faqs.map(f => `
        <article class="faq-card">
          <h3>${escapeHtml(f.q)}</h3>
          <p>${escapeHtml(f.a)}</p>
        </article>`).join('');

  const hreflangTags = isAr
    ? `<link rel="alternate" hreflang="ar" href="${arUrl}"><link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="x-default" href="${enUrl}">`
    : `<link rel="alternate" hreflang="en" href="${enUrl}"><link rel="alternate" hreflang="ar" href="${arUrl}"><link rel="alternate" hreflang="x-default" href="${enUrl}">`;

  return `<!doctype html>${htmlOpen}<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(cfg.title)}</title><meta name="description" content="${escapeHtml(cfg.metaDescription)}"><meta name="theme-color" content="#181918"><link rel="canonical" href="${canonicalUrl}">${hreflangTags}<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="alternate icon" href="/assets/favicon.png"><link rel="stylesheet" href="/style.css?v=8"><meta name="geo.region" content="AE-AZ"><meta name="geo.placename" content="${isAr ? 'أبوظبي' : 'Abu Dhabi'}"><meta name="geo.position" content="24.4539;54.3773"><meta name="ICBM" content="24.4539, 54.3773"><meta property="og:site_name" content="${isAr ? 'نسق | NASAQ' : 'NASAQ | نسق'}"><meta property="og:type" content="website"><meta property="og:locale" content="${isAr ? 'ar_AE' : 'en_AE'}"><meta property="og:locale:alternate" content="${isAr ? 'en_AE' : 'ar_AE'}"><meta property="og:title" content="${escapeHtml(cfg.title)}"><meta property="og:description" content="${escapeHtml(cfg.metaDescription)}"><meta property="og:url" content="${canonicalUrl}"><meta property="og:image" content="${cfg.ogImage}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escapeHtml(cfg.title)}"><meta name="twitter:description" content="${escapeHtml(cfg.metaDescription)}"><meta name="twitter:image" content="${cfg.ogImage}"><script type="application/ld+json">${JSON.stringify(jsonLd)}</script><script src="/app.js?v=2" defer></script></head><body><a class="skip" href="#main">${skipText}</a><header><a class="brand" href="${brandHref}" aria-label="${brandAria}"><img src="/assets/logo.svg" alt="${logoAlt}" width="500" height="500"></a>${isAr ? AR_NAV : EN_NAV}<a class="lang-switch" href="${langSwitchHref}" aria-label="${langSwitchAria}">${langSwitchLabel}</a><a class="navcta" href="${navCtaWa}">${navCtaText}</a><button id="menu" aria-label="${menuAria}" aria-expanded="false">${menuText}</button></header><main id="main">
  <section class="intro">
    <p class="eyebrow">${escapeHtml(cfg.intro.eyebrow)}</p>
    <h1>${escapeHtml(cfg.intro.h1)}</h1>
    <p>${escapeHtml(cfg.intro.lead)}</p>
  </section>

  <section class="section split">
    <div>
      <p class="eyebrow">${escapeHtml(cfg.overview.eyebrow)}</p>
      <h2>${cfg.overview.h2Html}</h2>
    </div>
    <div>
      <p class="lead">${escapeHtml(cfg.overview.lead)}</p>
      ${cfg.overview.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('\n      ')}
      <a class="button" href="${cfg.contactHref}">${escapeHtml(cfg.overview.ctaLabel)}</a>
    </div>
  </section>

  <section class="section pale sectors-section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${escapeHtml(cfg.applications.eyebrow)}</p>
        <h2>${cfg.applications.h2Html}</h2>
      </div>
      <p>${escapeHtml(cfg.applications.intro)}</p>
    </div>
    <div class="sectors-grid">${applicationsHtml}
    </div>
  </section>

  <section class="section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${escapeHtml(cfg.comparison.eyebrow)}</p>
        <h2>${escapeHtml(cfg.comparison.h2)}</h2>
      </div>
      <p>${escapeHtml(cfg.comparison.intro)}</p>
    </div>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead><tr>${tableHeadHtml}</tr></thead>
        <tbody>${tableRowsHtml}</tbody>
      </table>
    </div>
    <div class="callout">
      <h4>${escapeHtml(cfg.comparison.calloutTitle)}</h4>
      <p>${escapeHtml(cfg.comparison.calloutBody)}</p>
    </div>
  </section>

  <section class="section pale features-section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${escapeHtml(cfg.capabilities.eyebrow)}</p>
        <h2>${escapeHtml(cfg.capabilities.h2)}</h2>
      </div>
      <p>${escapeHtml(cfg.capabilities.intro)}</p>
    </div>
    <div class="features-grid">${capabilitiesHtml}
    </div>
  </section>

  <section class="section">
    <p class="eyebrow">${escapeHtml(cfg.process.eyebrow)}</p>
    <h2>${escapeHtml(cfg.process.h2)}</h2>
    <div class="process">${processHtml}</div>
  </section>

  <section class="section pale features-section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${escapeHtml(cfg.whyNasaq.eyebrow)}</p>
        <h2>${escapeHtml(cfg.whyNasaq.h2)}</h2>
      </div>
      <p>${escapeHtml(cfg.whyNasaq.intro)}</p>
    </div>
    <div class="features-grid">${whyItemsHtml}
    </div>
    <div style="background:#222321; color:#f7f4ed; border:1px solid #c39a68; padding:28px 32px; margin-top:34px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px;">
      <div style="max-width:680px;">
        <h3 style="color:#ffffff; margin:0 0 8px 0; font-size:21px; font-weight:600;">${escapeHtml(cfg.banner.title)}</h3>
        <p style="color:#d8d9d0; margin:0; font-size:14.5px; line-height:1.65;">${escapeHtml(cfg.banner.body)}</p>
      </div>
      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <a class="button" href="${cfg.contactHref}">${escapeHtml(cfg.banner.primaryCta)}</a>
        <a class="button" href="${cfg.banner.waHref}" target="_blank" rel="noopener noreferrer" style="background:#262a22; color:#ffffff; border:1px solid #c39a68;">${escapeHtml(cfg.banner.waCta)}</a>
      </div>
    </div>
    <div style="margin-top:26px; display:flex; flex-wrap:wrap; gap:12px; align-items:center;">
      <span style="font-size:13px; font-weight:700; color:#764d20; text-transform:uppercase; letter-spacing:0.06em;">${escapeHtml(cfg.relatedLabel)}</span>
      ${relatedLinksHtml}
    </div>
  </section>

  <section class="section faq-section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${escapeHtml(cfg.faqSection.eyebrow)}</p>
        <h2>${escapeHtml(cfg.faqSection.h2)}</h2>
      </div>
      <p>${escapeHtml(cfg.faqSection.intro)}</p>
    </div>
    <div class="faq-grid">${faqHtml}
    </div>
  </section>

  <section class="cta">
    <p class="eyebrow">${escapeHtml(cfg.cta.eyebrow)}</p>
    <h2>${cfg.cta.h2Html}</h2>
    <a class="button" href="${cfg.contactHref}">${escapeHtml(cfg.cta.buttonLabel)}</a>
    <a class="plain" href="tel:+971505334861">${escapeHtml(cfg.cta.phoneLabel)}</a>
  </section>
</main>${isAr ? AR_FOOTER : EN_FOOTER}<a class="floating" href="${cfg.banner.waHref}" aria-label="${floatingAria}">${floatingText}</a></body></html>`;
}

// =========================================================================
// PAGE DEFINITIONS
// =========================================================================

const PAGES = [
  // -----------------------------------------------------------------------
  // 1. MDF & HDF WALL CLADDING — ENGLISH
  // -----------------------------------------------------------------------
  {
    lang: 'en',
    path: '/services/mdf-hdf-wall-cladding/',
    enPath: '/services/mdf-hdf-wall-cladding/',
    arPath: '/ar/services/mdf-hdf-wall-cladding/',
    contactHref: '/contact/?service=mdf-hdf-wall-cladding',
    ogImage: 'https://nasaqfitout.ae/assets/villa.webp',
    title: 'MDF & HDF Wall Cladding & Feature Walls Abu Dhabi | NASAQ',
    metaDescription: 'NASAQ executes MDF and HDF internal wall cladding and decorative wall panelling in Abu Dhabi — TV media walls, majlis panels, fluted slats, classical boiserie, hidden LED and concealed wiring. Send a photo, drawing, or BOQ for a quotation in 24–48 hours.',
    breadcrumbName: 'MDF & HDF Wall Cladding',
    schemaServiceName: 'MDF & HDF Internal Wall Cladding and Wall Decorations in Abu Dhabi',
    schemaServiceType: 'Internal MDF/HDF Wall Cladding, Fluted Panelling & Decorative Feature Walls',
    intro: {
      eyebrow: 'Services / Abu Dhabi',
      h1: 'MDF & HDF internal wall cladding and wall decorations in Abu Dhabi.',
      lead: 'Full fit-out execution — specialists in architectural wall panelling, fluted timber cladding, and classical boiserie built from approved drawings, 3D designs, BOQs, or reference photos.'
    },
    overview: {
      eyebrow: 'Full Fit-Out & Wall Cladding Execution',
      h2Html: 'Precision wall panelling,<br>engineered on site.',
      lead: 'Internal MDF and HDF wall cladding is a core execution specialism at NASAQ alongside full interior fit-out, gypsum works, and bespoke classical artistry.',
      paragraphs: [
        'Whether you have approved architectural CAD drawings, 3D interior renders, a consultant BOQ, or a reference photo of a feature wall you love, NASAQ measures, fabricates, and installs complete wall panelling with concealed fixings, flush electrical alignment, and Level-5 sprayed or natural veneer finishes.',
        'We execute directly for villa homeowners, apartment residents, and commercial businesses, as well as on a subcontracting basis for interior design studios and main contractors across Abu Dhabi and the UAE.'
      ],
      ctaLabel: 'Request an itemized quotation'
    },
    applications: {
      eyebrow: 'Where MDF & HDF Wall Cladding Works',
      h2Html: 'Tailored feature walls for<br>villas, majlises and offices.',
      intro: 'Engineered panelling systems matched to room acoustics, lighting, and daily durability across residential and commercial interiors.',
      items: [
        {
          tag: 'Living & Entertainment',
          title: 'TV & Media Feature Walls',
          desc: 'Bespoke wall panelling engineered around wall-mounted televisions, floating media consoles, concealed HDMI and power conduits, and warm linear LED perimeter coves.',
          pills: ['Concealed Cabling', 'Floating Consoles', 'Linear LED Coves']
        },
        {
          tag: 'Formal Hospitality',
          title: 'Majlis & Formal Reception Panels',
          desc: 'Full-height architectural panelling, classical and neoclassical framed panels, and symmetrical feature walls coordinated seamlessly with ceiling cornices and curtain pelmets.',
          pills: ['Majlis Panelling', 'Neoclassical Frames', 'Cornice Tie-In']
        },
        {
          tag: 'Private Suites',
          title: 'Master Bedroom Headboard Walls',
          desc: 'Fluted timber slats, upholstered-and-wood hybrid headboard walls, integrated bedside reading sconces, and flush power/USB sockets aligned to millimeter tolerances.',
          pills: ['Fluted Slats', 'Integrated Lighting', 'Flush Sockets']
        },
        {
          tag: 'Corporate & Commercial',
          title: 'Office Receptions & Boardrooms',
          desc: 'Executive feature walls in wood veneer, matte lacquered MDF, or acoustic slatted panelling that establish brand authority and reduce reverberation in meeting rooms.',
          pills: ['Reception Backdrops', 'Acoustic Slats', 'Natural Veneer']
        },
        {
          tag: 'Seamless Architecture',
          title: 'Corridors & Concealed Hidden Doors',
          desc: 'Continuous wall cladding with flush jib doors and concealed hinges that integrate service, powder-room, or dressing-room doors cleanly into the wall elevation.',
          pills: ['Hidden Doors', 'Shadow Gaps', 'Flush Alignment']
        },
        {
          tag: 'Full-Scope Fit-Out',
          title: 'Villas, Apartments & Showrooms',
          desc: 'Coordinated interior wall cladding integrated under one contractor alongside gypsum board ceilings, partitions, lighting, and painting across Abu Dhabi.',
          pills: ['Turnkey Handover', 'Direct & B2B', 'Abu Dhabi & UAE']
        }
      ]
    },
    comparison: {
      eyebrow: 'Materials & Finishes Explained Simply',
      h2: 'Choosing between MDF, MR-MDF, and HDF wall cladding in the UAE',
      intro: 'Selecting the right board density and surface finish ensures sharp routed profiles, zero warping under UAE air-conditioning, and long-term durability.',
      headers: ['Board / Finish Type', 'Core Characteristics', 'Best Interior Applications', 'UAE Moisture & Maintenance Guidance'],
      rows: [
        ['Standard Interior MDF', 'Smooth, uniform fiber core; takes CNC routing, classical moulding profiles, and sprayed paint finishes cleanly.', 'Dry living rooms, bedrooms, majlises, offices, and interior decorative feature walls.', 'Suitable for climate-controlled dry rooms; must be sealed on all faces and edges before installation.'],
        ['Moisture-Resistant MR-MDF (Green Core)', 'Higher-density resin-bonded MDF engineered to resist ambient humidity fluctuations without swelling.', 'Coastal villas (Saadiyat, Yas, Al Reem), dining zones, corridors near baths, and AC-adjacent walls.', 'Recommended upgrade for coastal Abu Dhabi properties; not for direct water splash or shower interiors.'],
        ['High-Density HDF', 'Significantly denser, harder, and more impact-resistant than standard MDF; holds ultra-sharp milled edges.', 'High-traffic corridors, commercial receptions, slim fluted slat profiles, and heavy-wear wall panelling.', 'Superior resistance to dents and scratches; ideal where slim architectural grooves need crisp geometry.'],
        ['Sprayed PU / Matte Paint Finish', 'Factory- or booth-sprayed polyurethane / satin-matte coatings in custom RAL or Jotun color matches.', 'Neoclassical wall panelling, minimalist shadow-gap walls, and color-matched TV backdrops.', 'Wipeable, uniform color with zero brush marks; easy to touch up over time.'],
        ['Natural Wood Veneer & HPL Laminate', 'Real oak, walnut, or ash veneer with protective clear matte topcoat, or scratch-resistant architectural HPL.', 'Warm modern TV walls, executive offices, fluted timber backdrops, and hospitality lounges.', 'Natural veneer delivers authentic grain depth; HPL offers maximum commercial scratch resistance.']
      ],
      calloutTitle: 'Important Moisture Note for Bathrooms, Kitchens & Wet Areas',
      calloutBody: 'Wood-based MDF and HDF panels belong in dry and climate-controlled interior zones. For wet-area ceilings, bathrooms, commercial kitchens, or semi-exposed soffits subject to direct steam and condensation, NASAQ installs non-combustible, 100% moisture-proof Calcium Silicate Boards instead.'
    },
    capabilities: {
      eyebrow: 'Design Profiles & Concealed Detailing',
      h2: 'Architectural wall systems built for modern and classical spaces.',
      intro: 'Every cladding elevation is detailed to align with ceiling levels, floor skirting, electrical outlets, and hidden lighting before fabrication begins.',
      items: [
        {
          title: 'Fluted & Slatted Wood Panels',
          desc: 'Vertical and horizontal fluted slats, half-round tambour profiles, and dark-backed acoustic slat walls fabricated to exact floor-to-ceiling heights with zero awkward joints.'
        },
        {
          title: 'Flat Panels & Moulding Frames',
          desc: 'Clean architectural flat panels divided by fine shadow gaps or framed with stepped classical and neoclassical boiserie profiles.'
        },
        {
          title: 'CNC-Cut Geometric & Mashrabiya Designs',
          desc: 'Precision CNC-routed Islamic geometric screens, modern linear grooves, and custom relief motifs fabricated directly from approved CAD files.'
        },
        {
          title: 'Hidden Doors & Flush Skirting',
          desc: 'Concealed-frame jib doors clad in the exact panel rhythm and veneer/paint finish of the adjoining wall, paired with recessed or flush skirting.'
        },
        {
          title: 'Integrated LED Coves & Wash Lighting',
          desc: 'Recessed aluminum LED diffuser channels built directly into vertical reveals, top cornices, and floating TV panels with accessible driver boxes.'
        },
        {
          title: 'Concealed TV Wiring & Socket Alignment',
          desc: 'Pre-routed in-wall conduits for HDMI, fiber, power, and soundbar cabling so wall-mounted screens sit flush with zero exposed wires.'
        }
      ]
    },
    process: {
      eyebrow: 'From Photo or Drawing to Handover',
      h2: 'A disciplined 6-checkpoint execution workflow.',
      steps: [
        {
          num: '01',
          title: 'Laser Survey & Design Review',
          desc: 'We take millimeter laser measurements, check wall plumbness and AC/electrical positions, and confirm panel proportions from your photo, 3D render, drawing, or BOQ.'
        },
        {
          num: '02',
          title: 'Material & Finish Confirmation',
          desc: 'You sign off on board grade (MDF, MR-MDF, or HDF), profile depth, paint color or wood veneer tone, and hidden LED / TV wiring layout before production.'
        },
        {
          num: '03',
          title: 'Fabrication & Hidden Fixing',
          desc: 'Panels are precision-cut, CNC-profiled, edge-sealed, and installed over levelled sub-framing using hidden fixings and precision laser alignment.'
        },
        {
          num: '04',
          title: 'Finishing & Clean Handover',
          desc: 'Final sprayed paint or clear-coat finishing, LED and socket testing, full snagging walkthrough, and dust-free handover.'
        }
      ]
    },
    whyNasaq: {
      eyebrow: 'Why NASAQ · Areas Served',
      h2: 'One coordinated fit-out contractor from framing to final finish.',
      intro: 'Avoid the handover friction of hiring separate joinery, gypsum, electrical, and painting crews.',
      items: [
        {
          title: 'In-House Master Craftsmen & Full Fit-Out Team',
          desc: 'Our in-house craftsmen — combining 14 years of craft experience (including 11+ continuous years on UAE sites) — coordinate MDF/HDF wall cladding alongside gypsum ceilings, partitions, classical mouldings, electrical conduits, and Level-5 painting under one accountable team.'
        },
        {
          title: 'Direct Execution, Subcontracting & ADGPG Registration',
          desc: 'We execute direct residential and commercial projects as well as subcontracting packages for consultants and main contractors. NASAQ is a registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229).'
        },
        {
          title: 'Abu Dhabi & UAE Coverage',
          desc: 'Active daily across Abu Dhabi — including Khalifa City, Yas Island, Saadiyat Island, Al Reem Island, Mohammed Bin Zayed City, Al Bateen, Al Mushrif, and Al Raha Beach — with Al Ain and other Emirates served on request.'
        }
      ]
    },
    banner: {
      title: 'Send a Photo, 3D Design, Drawing, or BOQ for a 24–48 Hour Quotation',
      body: 'Share your wall dimensions, reference photo or approved drawings, and Abu Dhabi location. Our engineering team will review the scope and issue a clear itemized quotation.',
      primaryCta: 'Request an itemized quotation',
      waCta: 'WhatsApp +971 50 533 4861 →',
      waHref: 'https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20would%20like%20an%20itemized%20quotation%20for%20MDF%2FHDF%20internal%20wall%20cladding%20in%20Abu%20Dhabi.'
    },
    relatedLabel: 'Related Services & Proof:',
    relatedLinks: [
      { href: '/services/gypsum-board-works/', label: 'Gypsum Board Works' },
      { href: '/services/false-ceilings/', label: 'False Ceilings' },
      { href: '/services/wall-mouldings-boiserie/', label: 'Wall Mouldings & Boiserie' },
      { href: '/services/calcium-silicate-board-works/', label: 'Calcium Silicate Board Works' },
      { href: '/services/villa-fit-out/', label: 'Villa Fit-Out' },
      { href: '/completed-projects/', label: 'Completed Projects' },
      { href: '/contact/', label: 'Contact & Quotation' }
    ],
    faqSection: {
      eyebrow: 'Frequently Asked Questions',
      h2: 'Clear answers on MDF & HDF wall cladding in Abu Dhabi.',
      intro: 'Practical guidance on board selection, concealed TV cabling, humidity limits, and how to request a quotation.'
    },
    faqs: [
      {
        q: 'What is the difference between MDF and HDF wall cladding?',
        a: 'MDF (Medium-Density Fiberboard) has a smooth, consistent core that routes and paints cleanly for decorative panels, TV walls, and classical moulding frames. HDF (High-Density Fiberboard) is compressed to a higher density, making it harder, more impact-resistant, and ideal for sharp slim fluted profiles or high-traffic commercial walls.'
      },
      {
        q: 'Can NASAQ replicate a wall cladding design from a photo or 3D render?',
        a: 'Yes. You can share a reference photo, Pinterest concept, approved 3D render, or architectural CAD drawing. Our team performs a laser site survey to scale the panel proportions accurately to your wall width, ceiling height, and socket positions before fabricating and installing on site.'
      },
      {
        q: 'Can MDF or HDF wall cladding hide TV cables, sockets, and LED drivers?',
        a: 'Yes. Because wall cladding is installed over a levelled sub-frame, we route concealed PVC conduits for HDMI, fiber, power, and audio cables behind the panels, align sockets flush with the panel face, and place LED transformers in accessible concealed service points.'
      },
      {
        q: 'Is MDF wall cladding suitable for humid areas in Abu Dhabi?',
        a: 'For climate-controlled living rooms, majlises, bedrooms, and coastal villas with ambient humidity, we recommend Moisture-Resistant (MR-MDF) sealed on all faces. However, MDF and HDF should not be used in direct wet areas like showers, bathroom ceilings, or commercial kitchens — for those zones, we install moisture-proof Calcium Silicate Boards.'
      },
      {
        q: 'How long does a wall cladding or TV feature wall project take?',
        a: 'Execution time depends on total wall area, profile complexity (fluted, CNC-cut, or classical boiserie), finish curing requirements (sprayed PU paint vs. wood veneer), and building access hours. We confirm the exact programme in your itemized quotation after reviewing the scope.'
      },
      {
        q: 'What do you need to provide an itemized quotation?',
        a: 'Simply send your reference photo, approved drawings, 3D renders, or BOQ along with approximate wall dimensions and your location in Abu Dhabi or the UAE via WhatsApp (+971 50 533 4861), email (info@nasaqfitout.ae or ossama@nasaqfitout.ae), or our contact form. We issue an itemized quotation within 24–48 hours.'
      }
    ],
    cta: {
      eyebrow: 'Ready to Execute Your Wall Cladding?',
      h2Html: 'Share your photo,<br>drawings or BOQ.',
      buttonLabel: 'Request an itemized quotation',
      phoneLabel: 'Call +971 50 533 4861 · info@nasaqfitout.ae'
    }
  },

  // -----------------------------------------------------------------------
  // 2. MDF & HDF WALL CLADDING — ARABIC
  // -----------------------------------------------------------------------
  {
    lang: 'ar',
    path: '/ar/services/mdf-hdf-wall-cladding/',
    enPath: '/services/mdf-hdf-wall-cladding/',
    arPath: '/ar/services/mdf-hdf-wall-cladding/',
    contactHref: '/ar/contact/?service=mdf-hdf-wall-cladding',
    ogImage: 'https://nasaqfitout.ae/assets/villa.webp',
    title: 'تكسيات جدارية MDF وHDF وديكورات جدارية في أبوظبي | نسق',
    metaDescription: 'نسق تنفّذ التكسيات الجدارية الداخلية MDF وHDF والديكورات الجدارية في أبوظبي — خلفيات تلفاز، بانوهات مجالس، شرائح خشبية مضلعة وتصاميم كلاسيكية ومودرن مع إنارة مخفية. أرسل صورة أو مخططاً أو جدول كميات لعرض سعر خلال 24–48 ساعة.',
    breadcrumbName: 'تكسيات جدارية MDF وHDF',
    schemaServiceName: 'تكسيات جدارية داخلية MDF وHDF وديكورات جدارية في أبوظبي',
    schemaServiceType: 'التكسيات الجدارية الداخلية MDF وHDF وخلفيات التلفاز والديكورات الجدارية',
    intro: {
      eyebrow: 'خدمات الديكور والتنفيذ · أبوظبي',
      h1: 'تكسيات جدارية داخلية MDF وHDF وديكورات جدارية في أبوظبي.',
      lead: 'تنفيذ فيت آوت متكامل — متخصصون في التكسيات الجدارية المعمارية والأعمال الكلاسيكية والفنية، ننفّذ مباشرة من المخططات المعتمدة وتصاميم 3D وجداول الكميات أو الصور المرجعية.'
    },
    overview: {
      eyebrow: 'تنفيذ متكامل للتكسيات الجدارية',
      h2Html: 'ديكورات جدارية متقنة،<br>مُنفّذة بدقة ميدانية.',
      lead: 'تُعدّ التكسيات الجدارية الداخلية MDF وHDF والديكورات الجدارية من التخصصات الأساسية في شركة نسق إلى جانب أعمال الفيت آوت الكامل والجبس بورد والأعمال الكلاسيكية.',
      paragraphs: [
        'سواء كان لديك مخطط تنفيذي معتمد، أو تصميم ثلاثي الأبعاد 3D، أو جدول كميات (BOQ)، أو صورة مرجعية لجدار أعجبك، تتولى نسق رفع المقاسات بالليزر، وتفصيل الألواح، وتركيبها بتثبيت مخفي مع محاذاة دقيقة لمخارج الكهرباء وتشطيبات دهان فرن أو قشرة خشب طبيعي.',
        'ننفّذ المشاريع مباشرةً لملاك الفلل والشقق والشركات، وكذلك كمقاول باطن تخصصي لمكاتب التصميم الداخلي والمقاولين الرئيسيين في أبوظبي والإمارات.'
      ],
      ctaLabel: 'طلب عرض أسعار تفصيلي'
    },
    applications: {
      eyebrow: 'أين تُستخدم تكسيات MDF وHDF؟',
      h2Html: 'جدران مميزة مصمّمة<br>للفلل والمجالس والمكاتب.',
      intro: 'أنظمة تكسية جدارية مصممة لتلائم الإضاءة والعزل الصوتي ومتطلبات الاستخدام اليومي في المساحات السكنية والتجارية.',
      items: [
        {
          tag: 'غرف المعيشة والترفيه',
          title: 'خلفيات وجدران التلفاز (TV Walls)',
          desc: 'تكسية جدارية متكاملة تحيط بشاشات التلفاز مع وحدات معلقة وإخفاء كامل لكابلات الطاقة والـ HDMI وتجاويف إنارة LED دافئة مخفية.',
          pills: ['إخفاء الكابلات', 'وحدات تلفاز معلقة', 'إنارة LED مخفية']
        },
        {
          tag: 'ضيافة راقية',
          title: 'بانوهات وتكسيات المجالس والصالات',
          desc: 'تكسيات بارتفاع الجدار الكامل وبانوهات بإطارات كلاسيكية ونيوكلاسيك متناسقة تماماً مع كرانيش الأسقف وصناديق الستائر.',
          pills: ['بانوهات مجالس', 'إطارات نيوكلاسيك', 'تناسق مع الكرانيش']
        },
        {
          tag: 'أجنحة النوم',
          title: 'خلفيات أسرّة غرف النوم الرئيسية',
          desc: 'شرائح خشبية مضلعة (Fluted Panels) وتكسيات تجمع بين الخشب والتنجيد مع إنارات قراءة مدمجة ومفاتيح كهرباء غاطسة بمحاذاة دقيقة.',
          pills: ['شرائح خشبية مضلعة', 'إنارة مدمجة', 'مفاتيح غاطسة']
        },
        {
          tag: 'مقرات وشركات',
          title: 'واجهات استقبال المكاتب وقاعات الاجتماعات',
          desc: 'جدران استقبال فاخرة بقشرة الخشب الطبيعي أو الـ MDF المطلي بطلاء مطفي أو شرائح صوتية تعزز الهوية المؤسسية وتخفف صدى الصوت.',
          pills: ['جدران استقبال', 'شرائح صوتية', 'قشرة خشب طبيعي']
        },
        {
          tag: 'تكامل معماري',
          title: 'الممرات والأبواب المخفية (Hidden Doors)',
          desc: 'تكسيات جدارية مستمرة تندمج معها أبواب مخفية بمفصلات غاطسة لإخفاء أبواب غرف الملابس أو الحمامات والخدمات ضمن استقامة الجدار.',
          pills: ['أبواب مخفية', 'فواصل ظل (Shadow Gap)', 'استقامة كاملة']
        },
        {
          tag: 'تنفيذ متكامل',
          title: 'الفلل والشقق وصالات العرض',
          desc: 'تنفيذ التكسيات الجدارية ضمن منظومة فيت آوت واحدة مع الجبس بورد والأسقف المعلقة والقواطع والدهانات تحت إشراف فريق واحد في أبوظبي.',
          pills: ['تسليم متكامل', 'تعاقد مباشر وباطن', 'أبوظبي والإمارات']
        }
      ]
    },
    comparison: {
      eyebrow: 'شرح مبسط للمواد والتشطيبات',
      h2: 'الفرق بين ألواح MDF وMR-MDF وHDF وتشطيباتها في مناخ الإمارات',
      intro: 'اختيار السماكة والكثافة ونوع التشطيب المناسب يضمن حوافاً حادةً ومتماسكة وثباتاً طويل الأمد مع أجواء التكييف في أبوظبي.',
      headers: ['نوع اللوح / التشطيب', 'الخصائص الأساسية', 'أفضل الاستخدامات الداخلية', 'اعتبارات الرطوبة والعناية في الإمارات'],
      rows: [
        ['ألواح MDF الداخلية القياسية', 'سطح أملس متجانس يقبل الحفر بالـ CNC وتشكيل البانوهات والدهان المطفي واللامع بدقة عالية.', 'غرف المعيشة، غرف النوم، المجالس، المكاتب، والجدران الديكورية الداخلية الجافة.', 'مناسب للغرف المكيفة الجافة؛ يُعزل من جميع الأوجه والحواف قبل التركيب لمنع امتصاص الرطوبة.'],
        ['ألواح MR-MDF المقاومة للرطوبة (لب أخضر)', 'كثافة أعلى وروابط راتنجية مقاومة لتقلبات الرطوبة الجوية والهواء الساحلي دون انتفاخ.', 'فلل وشقق المناطق الساحلية (السعديات، ياس، الريم)، صالات الطعام، والممرات القريبة من الحمامات.', 'خيار موصى به للمناطق الساحلية في أبوظبي؛ غير مخصص لتلامس الماء المباشر أو داخل مناطق الاستحمام.'],
        ['ألواح HDF عالية الكثافة', 'أعلى كثافة وصلابة ومقاومة للصدمات من الـ MDF العادي؛ تمنح حوافاً هندسية شديدة الدقة.', 'الممرات ذات الحركة العالية، مكاتب الاستقبال، الشرائح الدقيقة المضلعة، والجدران التجارية.', 'مقاومة ممتازة للخدوش والصدمات؛ مثالية للتفاصيل الدقيقة ذات الأخاديد الرفيعة.'],
        ['دهان بولي يوريثان (PU) / دهان مطفي', 'رش احترافي بطبقات دهان مطفي أو ساتان بأي درجة لون مطابقة لكتالوج جوتن أو RAL.', 'البانوهات النيوكلاسيك، الجدران الحديثة الملساء، وخلفيات التلفاز المتناسقة مع الجدران.', 'سطح ناعم متجانس بلا آثار فرشاة، سهل التنظيف وإعادة التلميع عند الحاجة.'],
        ['قشرة الخشب الطبيعي واللامينيت (HPL)', 'قشرة سنديان أو جوز طبيعي محمية بطبقة حماية شفافة، أو لامينيت معماري مقاوم للخدش.', 'خلفيات التلفاز المودرن، المكاتب التنفيذية، والشرائح الخشبية الدافئة.', 'القشرة الطبيعية تمنح عمقاً ودفئاً حقيقياً، بينما يوفر الـ HPL أعلى مقاومة تجارية للخدش.']
      ],
      calloutTitle: 'ملاحظة هندسية حول الحمامات والمطابخ والمناطق الرطبة',
      calloutBody: 'تكسيات MDF وHDF الخشبية مصمّمة للفراغات الداخلية الجافة والمكيّفة. أما أسقف الحمامات والمطابخ التجارية والمناطق المعرضة للبخار أو الرطوبة المباشرة، فتنفّذ لها نسق ألواح السيليكات الكلسية (Calcium Silicate Board) غير القابلة للاشتعال والمقاومة للماء بنسبة 100%.'
    },
    capabilities: {
      eyebrow: 'أنماط التصميم والتفاصيل المخفية',
      h2: 'أنظمة ديكورات جدارية للتصاميم المودرن والكلاسيكية.',
      intro: 'يُخطَّط كل جدار بدقة ليتكامل مع منسوب السقف والنعلات الأرضية ومخارج الكهرباء والإنارة المخفية قبل بدء التصنيع.',
      items: [
        {
          title: 'شرائح خشبية مضلعة (Fluted & Slatted)',
          desc: 'تكسيات طولية أو عرضية بقطاعات مضلعة أو نصف دائرية تُنفّذ بارتفاع الجدار الكامل بدون وصلات عرضية مشوّهة.'
        },
        {
          title: 'ألواح مسطحة وبانوهات كلاسيكية وبوازيري',
          desc: 'ألواح ملساء تفصلها قنوات ظل دقيقة (Shadow Gaps) أو إطارات بوازيري كلاسيكية ونيوكلاسيك متناسقة النسب.'
        },
        {
          title: 'قص CNC وزخارف هندسية ومشربيات',
          desc: 'حفر وقص دقيق بالكمبيوتر (CNC) للنقوش الهندسية والخطوط المودرن مباشرةً من ملفات الأوتوكاد المعتمدة.'
        },
        {
          title: 'أبواب مخفية ونعلات غاطسة',
          desc: 'دمج الأبواب المخفية ضمن نسق التكسية الجدارية بنفس اللون أو القشرة الخشبية للحصول على واجهة معمارية متصلة.'
        },
        {
          title: 'قنوات إنارة LED مخفية ومدمجة',
          desc: 'دمج بروفايلات ألمنيوم للإنارة الخطية المخفية داخل التجاويف العمودية والعلوية مع توفير نقطة صيانة مخفية للمحولات.'
        },
        {
          title: 'إخفاء كابلات التلفاز ومحاذاة الأفياش',
          desc: 'تمديد مسارات غاطسة خلف التكسية لكابلات الـ HDMI والطاقة والإنترنت لضمان تثبيت الشاشة دون أي سلك ظاهر.'
        }
      ]
    },
    process: {
      eyebrow: 'من الصورة أو المخطط حتى التسليم',
      h2: 'منهجية تنفيذ واضحة من أربع مراحل.',
      steps: [
        {
          num: '01',
          title: 'المعاينة والمسح بالليزر',
          desc: 'رفع المقاسات بالليزر وفحص استقامة الجدران ومواقع الكهرباء والتكييف، ومطابقة النسب مع الصورة المرجعية أو تصميم 3D أو المخطط.'
        },
        {
          num: '02',
          title: 'اعتماد المواد والتشطيب',
          desc: 'تأكيد نوع اللوح (MDF أو MR-MDF أو HDF) وعينة اللون أو قشرة الخشب وتوزيع الإنارة المخفية ومخارج التلفاز قبل البدء.'
        },
        {
          num: '03',
          title: 'التفصيل والتركيب بتثبيت مخفي',
          desc: 'قص وتشكيل الألواح وعزل حوافها ثم تركيبها على هيكل تسوية متين بتثبيت مخفي ومحاذاة ليزرية دقيقة.'
        },
        {
          num: '04',
          title: 'التشطيب النهائي والتسليم النظيف',
          desc: 'تنفيذ طبقات الدهان أو الحماية النهائية، اختبار الإنارة والأفياش، فحص الملاحظات، وتسليم الموقع نظيفاً وجاهزاً للاستخدام.'
        }
      ]
    },
    whyNasaq: {
      eyebrow: 'لماذا نسق · مناطق الخدمة',
      h2: 'مقاول تنفيذ واحد متكامل من الهيكل حتى اللمسة الأخيرة.',
      intro: 'تجنّب تشتت المسؤولية بين فنيي النجارة والجبس والكهرباء والدهانات عبر فريق واحد مترابط.',
      items: [
        {
          title: 'حرفيون داخل الشركة وقدرة فيت آوت شاملة',
          desc: 'فريق حرفي متكامل يجمع خبرة 14 عاماً منها أكثر من 11 عاماً متواصلة في مواقع الإمارات، ينفّذ تكسيات MDF/HDF بالتنسيق المباشر مع الجبس بورد والأسقف والقواطع والكهرباء والدهانات تحت إدارة واحدة.'
        },
        {
          title: 'تعاقد مباشر ومقاولة باطن ومورّد مسجّل',
          desc: 'ننفّذ مشاريع الملاك المباشرة وعقود الباطن للاستشاريين والمقاولين الرئيسيين. شركة نسق مورّد مسجّل لدى حكومة أبوظبي (رقم المورّد في منصة ADGPG: 208229).'
        },
        {
          title: 'تغطية شاملة لأبوظبي والإمارات',
          desc: 'نخدم كافة مناطق أبوظبي بما فيها مدينة خليفة، جزيرة ياس، جزيرة السعديات، جزيرة الريم، مدينة محمد بن زايد، البطين، المشرف، وشاطئ الراحة، بالإضافة إلى العين وبقية الإمارات عند الطلب.'
        }
      ]
    },
    banner: {
      title: 'أرسل صورة أو تصميم 3D أو مخططاً أو جدول كميات لعرض سعر خلال 24–48 ساعة',
      body: 'شاركنا أبعاد الجدار التقريبية والصورة المرجعية أو المخطط المعتمد والمنطقة في أبوظبي، وسيقوم فريقنا بمراجعة النطاق وإرسال عرض أسعار تفصيلي واضح.',
      primaryCta: 'طلب عرض أسعار تفصيلي',
      waCta: 'واتساب 0505334861 971+ ←',
      waHref: 'https://wa.me/971505334861?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%81%D8%B1%D9%8A%D9%82%20%D9%86%D8%B3%D9%82%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%B7%D9%84%D8%A8%20%D8%B9%D8%B1%D8%B6%20%D8%B3%D8%B9%D8%B1%20%D9%84%D8%AA%D9%83%D8%B3%D9%8A%D8%A7%D8%AA%20%D8%AC%D8%AF%D8%A7%D8%B1%D9%8A%D8%A9%20MDF%2FHDF%20%D9%81%D9%8A%20%D8%A3%D8%A8%D9%88%D8%B8%D8%A8%D9%8A.'
    },
    relatedLabel: 'خدمات ومشاريع ذات صلة:',
    relatedLinks: [
      { href: '/ar/services/gypsum-board-works/', label: 'أعمال ألواح الجبس بورد' },
      { href: '/ar/services/false-ceilings/', label: 'الأسقف المستعارة والمعلقة' },
      { href: '/ar/services/wall-mouldings-boiserie/', label: 'بانوهات وبوازيري الجدران' },
      { href: '/ar/services/calcium-silicate-board-works/', label: 'أعمال ألواح السيليكات الكلسية' },
      { href: '/ar/services/villa-fit-out/', label: 'فيت آوت الفلل والمجالس' },
      { href: '/ar/completed-projects/', label: 'المشاريع المنفذة' },
      { href: '/ar/contact/', label: 'اتصل بنا وطلب التسعير' }
    ],
    faqSection: {
      eyebrow: 'الأسئلة الشائعة',
      h2: 'إجابات واضحة حول التكسيات الجدارية MDF وHDF في أبوظبي.',
      intro: 'معلومات عملية حول اختيار الألواح وإخفاء الأسلاك وملاءمة الرطوبة وخطوات طلب التسعير.'
    },
    faqs: [
      {
        q: 'ما الفرق بين التكسيات الجدارية MDF وHDF؟',
        a: 'ألواح MDF (متوسطة الكثافة) تتميز بسطح ناعم متجانس مثالي للحفر والتشكيل والدهان في خلفيات التلفاز والبانوهات الكلاسيكية. أما ألواح HDF (عالية الكثافة) فهي أكثر صلابة ومقاومة للصدمات والخدوش، وتناسب الشرائح الرفيعة المضلعة والممرات والمساحات التجارية عالية الاستخدام.'
      },
      {
        q: 'هل يمكنكم تنفيذ ديكور جداري مطابق لصورة مرجعية أو تصميم ثلاثي الأبعاد؟',
        a: 'نعم، يمكنكم إرسال صورة مرجعية أو تصميم 3D جاهز أو مخطط هندسي. يقوم فريقنا بزيارة الموقع وأخذ المقاسات بالليزر لإعادة ضبط نسب الألواح بدقة لتلائم عرض الجدار وارتفاع السقف ومواقع الكهرباء قبل التصنيع والتركيب.'
      },
      {
        q: 'هل تخفي التكسيات الجدارية كابلات التلفاز والأفياش ومحولات الإضاءة؟',
        a: 'نعم، لأن التكسيات تُركّب على هيكل تسوية خلفي، نمدّد قنوات غاطسة لكابلات الطاقة والـ HDMI والإنترنت خلف الألواح، ونضبط مفاتيح الكهرباء على مستوى السطح مع تخصيص منفذ صيانة مخفي لمحولات إنارة الـ LED.'
      },
      {
        q: 'هل ألواح MDF مناسبة للأماكن الرطبة في أبوظبي؟',
        a: 'في الغرف المكيفة وفلل المناطق الساحلية نستخدم ألواح MR-MDF المقاومة للرطوبة الجوية مع عزل كامل للحواف. أما المناطق الرطبة المباشرة مثل أسقف الحمامات والمطابخ التجارية، فننصح وننفّذ فيها ألواح السيليكات الكلسية (Calcium Silicate Board) المقاومة للماء والبخار بنسبة 100%.'
      },
      {
        q: 'كم يستغرق تنفيذ جدار تلفاز أو تكسية جدارية في أبوظبي؟',
        a: 'تعتمد المدة على مساحة الجدران وتعقيد التصميم (شرائح مضلعة أو قص CNC أو بانوهات كلاسيكية) ونوع التشطيب المطلوب وساعات العمل المسموحة في المبنى، ويتم تأكيد الجدول الزمني الدقيق ضمن عرض السعر التفصيلي.'
      },
      {
        q: 'ما المطلوب للحصول على عرض سعر تفصيلي للتكسيات الجدارية؟',
        a: 'يكفي إرسال الصورة المرجعية أو المخططات أو جدول الكميات (BOQ) مع المقاسات التقريبية والموقع في أبوظبي أو الإمارات عبر واتساب (0505334861 971+) أو البريد الإلكتروني (info@nasaqfitout.ae أو ossama@nasaqfitout.ae)، ونرسل لكم عرض السعر خلال 24–48 ساعة.'
      }
    ],
    cta: {
      eyebrow: 'جاهز لتنفيذ الديكورات الجدارية؟',
      h2Html: 'أرسل الصورة أو المخطط<br>أو جدول الكميات.',
      buttonLabel: 'طلب عرض أسعار تفصيلي',
      phoneLabel: 'اتصل بنا: 0505334861 971+ · info@nasaqfitout.ae'
    }
  },

  // -----------------------------------------------------------------------
  // 3. CALCIUM SILICATE BOARD WORKS — ENGLISH
  // -----------------------------------------------------------------------
  {
    lang: 'en',
    path: '/services/calcium-silicate-board-works/',
    enPath: '/services/calcium-silicate-board-works/',
    arPath: '/ar/services/calcium-silicate-board-works/',
    contactHref: '/contact/?service=calcium-silicate-board-works',
    ogImage: 'https://nasaqfitout.ae/assets/gypsum-guide.jpg',
    title: 'Calcium Silicate Board Works Abu Dhabi | Wet & Fire-Rated Ceilings & Partitions | NASAQ',
    metaDescription: 'NASAQ executes calcium silicate board ceilings, partitions, and wall linings in Abu Dhabi — non-combustible, moisture-proof, mold-resistant mineral boards for bathrooms, kitchens, clinics, fire shafts, and semi-exposed soffits. Request a quotation in 24–48 hours.',
    breadcrumbName: 'Calcium Silicate Board Works',
    schemaServiceName: 'Calcium Silicate Board Works for Ceilings, Walls & Partitions in Abu Dhabi',
    schemaServiceType: 'Calcium Silicate Board Ceilings, Wet-Area Wall Linings & Fire-Rated Partitions',
    intro: {
      eyebrow: 'Services / Abu Dhabi',
      h1: 'Calcium silicate board works for ceilings, walls and partitions in Abu Dhabi.',
      lead: 'Non-combustible, 100% moisture-resistant mineral boards engineered for wet zones, bathrooms, commercial kitchens, fire-rated enclosures, clinics, and semi-exposed UAE ceilings.'
    },
    overview: {
      eyebrow: 'Moisture-Proof & Non-Combustible Engineering',
      h2Html: 'When gypsum board is not enough,<br>build with calcium silicate.',
      lead: 'Standard paper-faced gypsum softens, molds, and sags under direct condensation, high steam, and coastal humidity — calcium silicate board does not.',
      paragraphs: [
        'Autoclaved from mineral siliceous and calcareous compounds reinforced with structural fibers, calcium silicate boards contain zero paper liner to blister, rot, or feed mold. They deliver Class A1 non-combustibility, high impact strength, and complete dimensional stability in Abu Dhabi’s toughest wet, coastal, and commercial environments.',
        'As a full fit-out execution contractor — specialists in both precision engineering trades and bespoke architectural finishing — NASAQ supplies and installs complete calcium silicate ceiling grids, wall linings, and partition systems from approved drawings, consultant specs, or BOQs, both directly and as a specialist subcontractor.'
      ],
      ctaLabel: 'Request an itemized quotation'
    },
    applications: {
      eyebrow: 'Where Calcium Silicate Boards Excel',
      h2Html: 'Engineered for high-moisture,<br>fire-rated and high-impact zones.',
      intro: 'Specified across villas, hospitals, commercial kitchens, and coastal developments where ordinary drywall fails prematurely.',
      items: [
        {
          tag: 'Wet Residential & Wellness',
          title: 'Bathrooms, Spas & Indoor Pool Ceilings',
          desc: 'Zero sagging, zero fungal staining, and zero paper peeling under continuous hot-water steam and chilled-water AC condensation in luxury villa bathrooms, salons, and spas.',
          pills: ['100% Moisture-Proof', 'Zero Mold Growth', 'Steam Resistant']
        },
        {
          tag: 'Hospitality & F&B',
          title: 'Commercial Kitchens & Back-of-House',
          desc: 'Heat-, vapor-, and washdown-resistant ceilings and tile-ready wall linings engineered to withstand heavy commercial kitchen heat and hygiene inspections.',
          pills: ['Heat Resistant', 'Washable Substrate', 'Tile-Ready Walls']
        },
        {
          tag: 'Life Safety & Compliance',
          title: 'Fire-Rated Shafts, Risers & Partitions',
          desc: 'Class A1 non-combustible mineral boards installed on heavy-gauge galvanized framing for MEP shafts, service corridors, plant rooms, and Civil Defence fire-separation assemblies.',
          pills: ['Class A1 Non-Combustible', 'MEP Shaft Enclosures', 'ADCD Coordination']
        },
        {
          tag: 'Coastal & Semi-Exposed',
          title: 'Porch Soffits, Balconies & Carport Eaves',
          desc: 'Exterior-grade calcium silicate soffit ceilings built to resist coastal salt humidity and thermal swings on Saadiyat, Yas, Al Reem, and private Abu Dhabi villa entrances.',
          pills: ['Semi-Exposed Soffits', 'Salt-Air Durable', 'Zero Sagging']
        },
        {
          tag: 'Healthcare & Commercial',
          title: 'Clinics, Labs & High-Impact Corridors',
          desc: 'High surface hardness and superior fastener pull-out strength for medical clinics, diagnostic suites, corridors, and rooms supporting wall-mounted cabinets or equipment.',
          pills: ['High Impact Resistance', 'Heavy Screw Holding', 'Hygienic Finish']
        },
        {
          tag: 'Wet-Wall Tiling Base',
          title: 'Porcelain Tile & Stone Backing Boards',
          desc: 'Rigid, non-swelling mineral backing boards behind large-format porcelain tiles and natural stone cladding in shower enclosures, laundry rooms, and wet utility walls.',
          pills: ['Porcelain Backing', 'Zero Swelling', 'Rigid Framing']
        }
      ]
    },
    comparison: {
      eyebrow: 'Engineering Material Comparison',
      h2: 'Calcium Silicate Board vs. Moisture-Resistant (Green) Gypsum vs. Standard Gypsum',
      intro: 'Understanding where each board performs best helps villa owners, consultants, and facility managers prevent recurring ceiling damage and mold.',
      headers: ['Performance Criterion', 'Calcium Silicate Board', 'Moisture-Resistant (Green) Gypsum', 'Standard (White) Gypsum Board'],
      rows: [
        ['Core Composition', 'Autoclaved mineral silica-lime matrix reinforced with structural fibers; zero paper face.', 'Water-repellent gypsum core wrapped in treated green paper liner.', 'Standard calcium sulfate core wrapped in regular paper liner.'],
        ['Direct Steam & Heavy Humidity', 'Unaffected; retains structural strength and dimensional flatness without sagging or delamination.', 'Resists moderate intermittent humidity, but paper face can still blister under persistent condensation.', 'Softens, sags, and stains rapidly in humid or steam-prone rooms.'],
        ['Fire Classification', 'Non-combustible mineral board (Class A1); ideal for fire-rated barriers and heat zones.', 'Limited fire resistance unless specifically paired with certified Type-X / FR assemblies.', 'Standard fire rating only; not for dedicated fire-rated shaft walls.'],
        ['Mold & Rot Resistance', 'Inorganic mineral composition does not rot or support fungal growth.', 'Treated paper delays mold, but prolonged dampness behind tiles or AC ducts can cause staining.', 'Susceptible to mold and paper decay if exposed to leaks or AC sweating.'],
        ['Impact & Tile Load Strength', 'Very high density and impact strength; excels as a rigid porcelain tile substrate and corridor wall.', 'Moderate impact resistance; requires additional reinforcement for heavy wall loads.', 'Low-to-moderate impact resistance; strictly for dry interior walls and ceilings.'],
        ['Best UAE Applications', 'Bathrooms, spas, commercial kitchens, outdoor/semi-exposed eaves, fire shafts, clinics & wet tile backing.', 'Powder rooms, dry kitchen zones, and indoor AC-conditioned living rooms in coastal areas.', 'Dry bedrooms, living rooms, offices, and standard interior bulkheads.']
      ],
      calloutTitle: 'Right Material in the Right Zone — Never Over-Spec, Never Under-Spec',
      calloutBody: 'NASAQ executes standard gypsum, green MR gypsum, pink fire-rated Type-X gypsum, and heavy-duty calcium silicate boards under one roof. We recommend calcium silicate specifically where water, steam, fire ratings, impact, or outdoor humidity demand it — protecting your budget while preventing costly future rework.'
    },
    capabilities: {
      eyebrow: 'NASAQ Site Installation Protocol',
      h2: 'Why framing gauge and joint treatment matter with calcium silicate.',
      intro: 'Calcium silicate boards are denser and stiffer than drywall — improper light framing or ordinary gypsum filler causes premature joint cracks. NASAQ enforces strict installation specs.',
      items: [
        {
          title: 'Thickness Matched to Load & Span',
          desc: 'We specify 6mm–9mm boards for suspended ceilings and semi-exposed eaves, and 9mm–12mm+ heavy-duty boards for fire-rated partitions, impact corridors, and porcelain tile backing.'
        },
        {
          title: 'Heavy-Gauge Galvanized Steel Framing',
          desc: '0.55mm–0.70mm corrosion-resistant GI channels installed at tighter 400mm centers with slab-anchored steel threaded rod hangers engineered for mineral board dead weight.'
        },
        {
          title: 'Corrosion-Resistant Wing-Tip Fasteners',
          desc: 'Self-drilling countersunk anti-rust screws fixed at proper edge distances to prevent corner cracking and rust bleed-through in humid rooms.'
        },
        {
          title: 'Controlled Movement Gaps & Jointing',
          desc: 'Boards are laid with calibrated expansion joints treated with alkali-resistant fiberglass mesh tape and compatible epoxy or elastomeric jointing compounds.'
        },
        {
          title: 'Paint-Ready or Tile-Ready Finishing',
          desc: 'Finished either with moisture-resistant alkali primer and Level-5 architectural paint for flush ceilings, or left properly primed for flexible porcelain tile adhesives.'
        },
        {
          title: 'MEP Access Panels & Service Penetrations',
          desc: 'Neat framing around FCU maintenance hatches, exhaust ducts, sprinklers, and waterproof recessed downlights without compromising ceiling rigidity.'
        }
      ]
    },
    process: {
      eyebrow: 'From Specification to Handover',
      h2: 'A structured 4-stage execution workflow.',
      steps: [
        {
          num: '01',
          title: 'Site Survey & Spec Review',
          desc: 'Review architectural drawings, BOQ, humidity exposure, fire-rating needs, and ceiling/partition spans on site in Abu Dhabi.'
        },
        {
          num: '02',
          title: 'Board & Framing Confirmation',
          desc: 'Confirm board thickness, GI framing gauge, anti-corrosion fasteners, MEP access panel locations, and paint or tile finish readiness.'
        },
        {
          num: '03',
          title: 'Framing & Board Installation',
          desc: 'Install laser-levelled heavy-gauge steel framing, coordinate MEP services, and fix staggered calcium silicate boards with calibrated movement gaps.'
        },
        {
          num: '04',
          title: 'Jointing, Finishing & Handover',
          desc: 'Apply fiberglass mesh reinforcement, moisture-resistant joint compound, primer and final finish (or tile-ready inspection), followed by clean handover.'
        }
      ]
    },
    whyNasaq: {
      eyebrow: 'Why NASAQ · Areas Served',
      h2: 'Specialist execution backed by full fit-out capability.',
      intro: 'Seamless coordination across wet-zone mineral boards, drywall ceilings, joinery, cladding, and finishing under one Abu Dhabi contractor.',
      items: [
        {
          title: 'Complete Multi-Trade Fit-Out Team',
          desc: 'Our in-house craftsmen — backed by 14 years of craft experience (including 11+ continuous years on UAE sites) — execute calcium silicate ceilings and partitions alongside gypsum board works, MDF/HDF cladding, tiling prep, and painting.'
        },
        {
          title: 'Direct, Subcontracting & ADGPG Registration',
          desc: 'Trusted by private villa owners, commercial tenants, facility managers, and main contractors across Abu Dhabi. NASAQ is a registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229).'
        },
        {
          title: 'Abu Dhabi & All Emirates Coverage',
          desc: 'Serving Saadiyat Island, Yas Island, Al Reem Island, Khalifa City, Mohammed Bin Zayed City, Al Bateen, Al Mushrif, Mussafah, and Al Ain, with other Emirates on request.'
        }
      ]
    },
    banner: {
      title: 'Need Calcium Silicate Ceilings, Wet-Area Linings, or Fire-Rated Partitions?',
      body: 'Send your approved drawings, BOQ, or site photos with your Abu Dhabi location. Our engineering team will review the board specification and issue an itemized quotation within 24–48 hours.',
      primaryCta: 'Request an itemized quotation',
      waCta: 'WhatsApp +971 50 533 4861 →',
      waHref: 'https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20would%20like%20an%20itemized%20quotation%20for%20calcium%20silicate%20board%20works%20in%20Abu%20Dhabi.'
    },
    relatedLabel: 'Related Services & Engineering Guides:',
    relatedLinks: [
      { href: '/services/gypsum-board-works/', label: 'Gypsum Board Works' },
      { href: '/services/false-ceilings/', label: 'False Ceilings' },
      { href: '/services/interior-partitions/', label: 'Interior Partitions' },
      { href: '/services/mdf-hdf-wall-cladding/', label: 'MDF & HDF Wall Cladding' },
      { href: '/services/villa-fit-out/', label: 'Villa Fit-Out' },
      { href: '/insights/prevent-gypsum-ceiling-cracks-uae/', label: 'Guide: Preventing Ceiling Cracks in UAE' },
      { href: '/contact/', label: 'Contact & Quotation' }
    ],
    faqSection: {
      eyebrow: 'Frequently Asked Questions',
      h2: 'Technical answers on calcium silicate board works in Abu Dhabi.',
      intro: 'Clear engineering guidance on moisture performance, outdoor eaves, fire safety, tiling, and quotation requirements.'
    },
    faqs: [
      {
        q: 'What is the difference between calcium silicate board and green moisture-resistant gypsum board?',
        a: 'Green MR gypsum board still has a gypsum core and paper face that can soften or grow mold under direct steam or recurring AC condensation. Calcium silicate board is a denser, paper-free mineral board that is 100% moisture-resistant, mold-proof, non-combustible, and stronger under heavy impact or tile loads.'
      },
      {
        q: 'Where should calcium silicate boards be used in Abu Dhabi villas and commercial buildings?',
        a: 'They are ideal for bathroom and shower ceilings, spa and pool rooms, commercial kitchens, laundry rooms, fire-rated MEP shafts, medical clinics, high-impact corridors, tile-backing wet walls, and semi-exposed villa eaves or porch soffits.'
      },
      {
        q: 'Can calcium silicate boards be used for outdoor or semi-exposed ceilings and soffits?',
        a: 'Yes. Exterior-grade calcium silicate boards installed on corrosion-resistant galvanized steel framing with elastomeric jointing perform reliably in covered terraces, villa entrance soffits, balconies, and carport ceilings exposed to coastal Abu Dhabi humidity.'
      },
      {
        q: 'Are calcium silicate boards non-combustible and suitable for fire-rated partitions?',
        a: 'Yes. Calcium silicate boards are inorganic Class A1 non-combustible mineral boards widely specified for fire-rated shaft enclosures, utility rooms, commercial kitchen zones, and Civil Defence compliant dry-lining assemblies when installed with the approved framing and fire-stopping system.'
      },
      {
        q: 'Can porcelain tiles or smooth paint be applied over calcium silicate board?',
        a: 'Yes. For ceilings and dry walls, properly taped and alkali-primed calcium silicate boards accept skim coat and architectural paint cleanly. For wet walls, 9mm–12mm+ calcium silicate boards on close-centered steel framing provide a rigid, non-swelling substrate for ceramic and porcelain wall tiles.'
      },
      {
        q: 'What do you need to give an itemized quotation for calcium silicate board works?',
        a: 'Share your drawings, BOQ, or site photos along with approximate square meterage, application (bathroom ceiling, kitchen wall, fire shaft, or outdoor soffit), and Abu Dhabi/UAE location via WhatsApp (+971 50 533 4861), email (info@nasaqfitout.ae or ossama@nasaqfitout.ae), or our contact page. We provide an itemized quotation in 24–48 hours.'
      }
    ],
    cta: {
      eyebrow: 'Ready to Specify Moisture-Proof Mineral Boards?',
      h2Html: 'Share your drawings,<br>BOQ or site brief.',
      buttonLabel: 'Request an itemized quotation',
      phoneLabel: 'Call +971 50 533 4861 · info@nasaqfitout.ae'
    }
  },

  // -----------------------------------------------------------------------
  // 4. CALCIUM SILICATE BOARD WORKS — ARABIC
  // -----------------------------------------------------------------------
  {
    lang: 'ar',
    path: '/ar/services/calcium-silicate-board-works/',
    enPath: '/services/calcium-silicate-board-works/',
    arPath: '/ar/services/calcium-silicate-board-works/',
    contactHref: '/ar/contact/?service=calcium-silicate-board-works',
    ogImage: 'https://nasaqfitout.ae/assets/gypsum-guide.jpg',
    title: 'أعمال ألواح السيليكات الكلسية (كالسيوم سيليكات) في أبوظبي | أسقف وقواطع ضد الماء والحريق | نسق',
    metaDescription: 'نسق تنفّذ أعمال ألواح السيليكات الكلسية (Calcium Silicate Board) للأسقف المعلقة والقواطع وتكسيات الجدران في أبوظبي — ألواح معدنية غير قابلة للاشتعال ومقاومة للماء والرطوبة والعفن للحمامات والمطابخ والعيادات وممرات الحريق والأسقف شبه الخارجية. اطلب عرض سعر خلال 24–48 ساعة.',
    breadcrumbName: 'أعمال ألواح السيليكات الكلسية',
    schemaServiceName: 'أعمال ألواح السيليكات الكلسية (كالسيوم سيليكات) للأسقف والقواطع في أبوظبي',
    schemaServiceType: 'تركيب ألواح كالسيوم سيليكات للأسقف الرطبة والقواطع المقاومة للحريق والماء',
    intro: {
      eyebrow: 'خدمات الديكور والتنفيذ · أبوظبي',
      h1: 'أعمال ألواح السيليكات الكلسية (كالسيوم سيليكات) للأسقف والقواطع في أبوظبي.',
      lead: 'ألواح معدنية غير قابلة للاشتعال ومقاومة للماء والرطوبة والعفن بنسبة 100% للأسقف والجدران في الحمامات والمطابخ التجارية والعيادات ومناور الحريق والأسقف شبه الخارجية.'
    },
    overview: {
      eyebrow: 'حلول هندسية ضد الماء والحريق',
      h2Html: 'عندما لا يكفي الجبس بورد،<br>ألواح السيليكات الكلسية هي الحل.',
      lead: 'الجبس بورد المغلف بالورق يتأثر بالبخار المستمر وتكثف التكييف والرطوبة الساحلية، أما ألواح السيليكات الكلسية فتحافظ على صلابتها وثباتها دون ترهل أو عفن.',
      paragraphs: [
        'تُصنّع ألواح السيليكات الكلسية (Calcium Silicate Board) من مركّبات معدنية معالجة بالبخار والضغط ومدعّمة بألياف تقوية بدون أي طبقة ورقية قابلة للتقشّر أو التعفّن، مما يمنحها مقاومة فائقة للرطوبة والماء، وتصنيفاً غير قابل للاشتعال (Class A1)، وصلابة عالية ضد الصدمات في مناخ أبوظبي الساحلي.',
        'بصفتنا شركة تنفيذ فيت آوت متكاملة متخصصة في الأعمال الهندسية والديكورات المعمارية، تتولى نسق توريد وتركيب أنظمة ألواح الكالسيوم سيليكات للأسقف والقواطع وتكسيات الجدران وفق المخططات المعتمدة وجداول الكميات (BOQ) سواء بالتعاقد المباشر أو كمقاول باطن تخصصي.'
      ],
      ctaLabel: 'طلب عرض أسعار تفصيلي'
    },
    applications: {
      eyebrow: 'أهم استخدامات ألواح الكالسيوم سيليكات',
      h2Html: 'مثالية للمناطق الرطبة والمقاومة<br>للحريق وعالية التحمل.',
      intro: 'الخيار الهندسي المعتمد في الفلل والعيادات والمطابخ التجارية والمشاريع الساحلية التي لا تصمد فيها ألواح الجبس العادية.',
      items: [
        {
          tag: 'الحمامات ومراكز السبا',
          title: 'أسقف الحمامات والسبا والمسابح الداخلية',
          desc: 'ثبات تام دون ترهل أو بقع عفن أو تقشر ورق تحت بخار الماء الساخن وتكثف أجهزة التكييف في حمامات الفلل والصالونات والسبا.',
          pills: ['مقاوم للرطوبة 100%', 'ضد العفن والفطريات', 'مقاوم للبخار']
        },
        {
          tag: 'المطاعم والضيافة',
          title: 'المطابخ التجارية ومناطق التحضير',
          desc: 'أسقف وتكسيات جدران مقاومة للحرارة والأبخرة والغسيل، وتصلح كقاعدة متينة لتركيب البلاط وفق اشتراطات النظافة والسلامة.',
          pills: ['مقاوم للحرارة', 'سطح قابل للغسيل', 'جاهز لتلبيس البلاط']
        },
        {
          tag: 'السلامة والحماية من الحريق',
          title: 'مناور الخدمات والقواطع المقاومة للحريق',
          desc: 'ألواح معدنية غير قابلة للاشتعال (Class A1) تُركّب على هياكل حديد مجلفن ثقيل لمناور التمديدات وغرف الخدمات ومتطلبات الدفاع المدني.',
          pills: ['غير قابل للاشتعال A1', 'مناور MEP', 'توافق الدفاع المدني']
        },
        {
          tag: 'واجهات وأسقف شبه خارجية',
          title: 'المداخل والشرفات والمظلات الساحلية',
          desc: 'ألواح كالسيوم سيليكات مخصصة للأسقف شبه الخارجية تقاوم الرطوبة الساحلية والملوحة في مداخل الفلل والشرفات في السعديات وياس والريم.',
          pills: ['أسقف شبه خارجية', 'مقاومة رطوبة الساحل', 'بلا ترهل أو تقوس']
        },
        {
          tag: 'العيادات والمباني التجارية',
          title: 'العيادات والمختبرات والممرات عالية الاستخدام',
          desc: 'صلابة سطح عالية وقوة تثبيت ممتازة للبراغي والخزائن الجدارية في العيادات الطبية والممرات والمباني الخدمية.',
          pills: ['مقاومة عالية للصدمات', 'قوة تثبيت عالية', 'تشطيب صحي']
        },
        {
          tag: 'قاعدة لتلبيس البورسلان',
          title: 'ألواح تأسيس خلف البورسلان والحجر',
          desc: 'ألواح معدنية صلبة لا تنتفخ ولا تضعف خلف ألواح البورسلان والسيراميك في مناطق الاستحمام وغرف الغسيل والجدران الرطبة.',
          pills: ['خلف البورسلان', 'بلا انتفاخ', 'هيكل فولاذي متين']
        }
      ]
    },
    comparison: {
      eyebrow: 'مقارنة هندسية دقيقة',
      h2: 'مقارنة بين ألواح السيليكات الكلسية والجبس الأخضر المقاوم للرطوبة والجبس العادي',
      intro: 'معرفة خصائص كل لوح تساعد الملاك والاستشاريين على وضع المادة الصحيحة في المكان الصحيح وتفادي تكاليف الصيانة المتكررة.',
      headers: ['معيار الأداء', 'ألواح السيليكات الكلسية (Calcium Silicate)', 'الجبس بورد الأخضر (MR Gypsum)', 'الجبس بورد العادي (الأبيض)'],
      rows: [
        ['التركيب الداخلي', 'مصفوفة معدنية من السيليكا والجير مدعمة بالألياف بدون أي طبقة ورق.', 'لب جبسي معالج ضد الرطوبة مغلف بورق أخضر مقوّى.', 'لب جبسي قياسي مغلف بطبقة ورقية عادية.'],
        ['مقاومة البخار والرطوبة المباشرة', 'لا يتأثر بالرطوبة المباشرة؛ يحافظ على استوائه وقوته دون ترهل أو تفكك.', 'يقاوم الرطوبة المتوسطة المتقطعة، لكن الورق قد يتأثر مع التكثف المستمر.', 'يلين ويترهل ويتشقق سريعاً في الأماكن الرطبة أو المعرضة للبخار.'],
        ['مقاومة الحريق', 'مادة معدنية غير قابلة للاشتعال (Class A1) ومثالية لحواجز الحريق ومصادر الحرارة.', 'مقاومة حريق محدودة ما لم يُدمج ضمن أنظمة Type-X المعتمدة.', 'مقاومة حريق قياسية فقط؛ غير مخصص لمناور الحريق التخصصية.'],
        ['مقاومة العفن والتعفّن', 'مادة غير عضوية لا تتعفن ولا تسمح بنمو الفطريات.', 'يؤخر الورق المعالج ظهور العفن، لكن الرطوبة المحبوسة خلف التكييف قد تسبب بقعاً.', 'معرّض للعفن وتلف الورق عند أي تسرب أو تكثف تكييف.'],
        ['الصلابة وتحمّل البلاط والصدمات', 'كثافة وصلابة عالية جداً؛ مثالي كقاعدة لتلبيس البورسلان وجدران الممرات.', 'مقاومة متوسطة للصدمات؛ يحتاج تدعيماً إضافياً للأحمال الثقيلة.', 'مقاومة محدودة للصدمات؛ مخصص للأسقف والجدران الجافة فقط.'],
        ['أفضل الاستخدامات في الإمارات', 'الحمامات، السبا، المطابخ التجارية، الأسقف شبه الخارجية، مناور الحريق، العيادات، وخلف البورسلان.', 'حمامات الضيوف قليلة البخار، المطابخ الجافة، والغرف المكيفة الساحلية.', 'غرف النوم والصالات والمكاتب والأسقف الديكورية الجافة.']
      ],
      calloutTitle: 'المادة المناسبة في المكان المناسب — بلا مبالغة وبلا تقصير',
      calloutBody: 'تنفّذ شركة نسق جميع أنظمة الجبس العادي والأخضر المقاوم للرطوبة والوردي المقاوم للحريق وألواح الكالسيوم سيليكات تحت سقف واحد. نوصي بألواح السيليكات الكلسية تحديداً في المواقع التي تفرض فيها الرطوبة أو الحرارة أو الحريق أو الاستخدام الشاق أداءً فائقاً لحماية استثمارك.'
    },
    capabilities: {
      eyebrow: 'بروتوكول التركيب الهندسي لدى نسق',
      h2: 'لماذا تُعدّ سماكة الهيكل ومعالجة الفواصل حاسمة في الكالسيوم سيليكات؟',
      intro: 'ألواح السيليكات الكلسية أثقل وأصلب من الجبس العادي، واستخدام حديد خفيف أو معجون جبس عادي يسبّب شروخاً في الفواصل. نلتزم بمواصفات تركيب صارمة:',
      items: [
        {
          title: 'اختيار السماكة وفق الحمل والاستخدام',
          desc: 'توريد ألواح بسماكة 6–9 ملم للأسقف المعلقة والأسقف شبه الخارجية، وألواح ثقيلة بسماكة 9–12 ملم فأكثر للقواطع ومناور الحريق وقواعد البورسلان.'
        },
        {
          title: 'هيكل فولاذي مجلفن ثقيل ضد الصدأ',
          desc: 'جسور وقنوات مجلفنة بسماكة 0.55–0.70 ملم بمسافات متقاربة (40 سم) مع تيش تعليق فولاذي مثبّت بالسقف الخرساني لتحمل الوزن الأعلى للألواح.'
        },
        {
          title: 'براغي مقاومة للصدأ ذاتية التثقيب',
          desc: 'تثبيت ببراغي غاطسة مقاومة للتآكل بمسافات حافة مدروسة تمنع تكسر الزوايا وظهور بقع الصدأ في الغرف الرطبة.'
        },
        {
          title: 'فواصل تمدد ومعجون مقاوم للقلويات',
          desc: 'ترك فواصل تمدد محسوبة بين الألواح ومعالجتها بشريط فايبر جلاس مقاوم للقلويات ومعجون مرن أو إيبوكسي مخصص لمنع التشققات.'
        },
        {
          title: 'تجهيز للدهان الفاخر أو تلبيس البورسلان',
          desc: 'تأسيس ببرايمر مقاوم للرطوبة وتشطيب دهان Level-5 للأسقف الملساء، أو تجهيز السطح مباشرةً لغراء البورسلان المرن في الجدران الرطبة.'
        },
        {
          title: 'فتحات صيانة التكييف واختراقات الخدمات',
          desc: 'تركيب فتحات صيانة محكمة لوحدات التكييف وتنسيق مخارج الشفط والإضاءة المقاومة للرطوبة بدقة دون إضعاف تماسك السقف.'
        }
      ]
    },
    process: {
      eyebrow: 'من المواصفة حتى التسليم',
      h2: 'مسار تنفيذ منضبط من أربع مراحل.',
      steps: [
        {
          num: '01',
          title: 'معاينة الموقع ومراجعة المواصفات',
          desc: 'فحص المخططات أو جدول الكميات وتقييم مستوى الرطوبة والحرارة ومتطلبات مقاومة الحريق وامتداد الأسقف والقواطع.'
        },
        {
          num: '02',
          title: 'تحديد السماكة والهيكل المعدني',
          desc: 'اعتماد سماكة اللوح وسماكة الحديد المجلفن ونوع البراغي ومواقع فتحات صيانة التكييف ونوع التشطيب النهائي.'
        },
        {
          num: '03',
          title: 'تركيب الهيكل وتثبيت الألواح',
          desc: 'تثبيت الهيكل الفولاذي بميزان الليزر وتنسيق التمديدات ثم تركيب الألواح بأسلوب متبادل مع فواصل التمدد المعتمدة.'
        },
        {
          num: '04',
          title: 'معالجة الفواصل والتشطيب والتسليم',
          desc: 'تطبيق شريط التقوية والمعجون المخصص والبرايمر والدهان النهائي (أو تسليم السطح جاهزاً للبلاط) ثم الفحص والتسليم النظيف.'
        }
      ]
    },
    whyNasaq: {
      eyebrow: 'لماذا نسق · مناطق الخدمة',
      h2: 'تنفيذ تخصصي ضمن منظومة فيت آوت متكاملة.',
      intro: 'تنسيق مباشر بين ألواح الكالسيوم سيليكات والجبس بورد والأسقف والتكسيات والدهانات مع مقاول واحد مسؤول في أبوظبي.',
      items: [
        {
          title: 'فريق تنفيذ داخلي متعدد التخصصات',
          desc: 'فريق حرفي بخبرة 14 عاماً منها أكثر من 11 عاماً متواصلة في مواقع الإمارات، ينفّذ أعمال السيليكات الكلسية بالتكامل مع الجبس بورد والأسقف المعلقة وتكسيات MDF/HDF وتجهيز الأسطح والدهانات.'
        },
        {
          title: 'تعاقد مباشر ومقاولة باطن ومورّد مسجّل',
          desc: 'نخدم ملاك الفلل والمشاريع التجارية ومديري المرافق والمقاولين الرئيسيين. شركة نسق مورّد مسجّل لدى حكومة أبوظبي (رقم المورّد في منصة ADGPG: 208229).'
        },
        {
          title: 'تغطية شاملة لأبوظبي والإمارات',
          desc: 'نغطي جزيرة السعديات، جزيرة ياس، جزيرة الريم، مدينة خليفة، مدينة محمد بن زايد، البطين، المشرف، مصفح، والعين، وبقية الإمارات عند الطلب.'
        }
      ]
    },
    banner: {
      title: 'هل تحتاج أسقفاً أو قواطع بألواح السيليكات الكلسية (كالسيوم سيليكات)؟',
      body: 'أرسل المخططات المعتمدة أو جدول الكميات (BOQ) أو صور الموقع مع المنطقة في أبوظبي، وسيقوم فريقنا بمراجعة المواصفات وإرسال عرض سعر تفصيلي خلال 24–48 ساعة.',
      primaryCta: 'طلب عرض أسعار تفصيلي',
      waCta: 'واتساب 0505334861 971+ ←',
      waHref: 'https://wa.me/971505334861?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%81%D8%B1%D9%8A%D9%82%20%D9%86%D8%B3%D9%82%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%B7%D9%84%D8%A8%20%D8%B9%D8%B1%D8%B6%20%D8%B3%D8%B9%D8%B1%20%D9%84%D8%A3%D8%B9%D9%85%D8%A7%D9%84%20%D8%A3%D9%84%D9%88%D8%A7%D8%AD%20%D8%A7%D9%84%D8%B3%D9%8A%D9%84%D9%8A%D9%83%D8%A7%D8%AA%20%D8%A7%D9%84%D9%83%D9%84%D8%B3%D9%8A%D8%A9%20%D9%81%D9%8A%20%D8%A3%D8%A8%D9%88%D8%B8%D8%A8%D9%8A.'
    },
    relatedLabel: 'خدمات وأدلة هندسية ذات صلة:',
    relatedLinks: [
      { href: '/ar/services/gypsum-board-works/', label: 'أعمال ألواح الجبس بورد' },
      { href: '/ar/services/false-ceilings/', label: 'الأسقف المستعارة والمعلقة' },
      { href: '/ar/services/interior-partitions/', label: 'القواطع الجدارية والجبسية' },
      { href: '/ar/services/mdf-hdf-wall-cladding/', label: 'تكسيات جدارية MDF وHDF' },
      { href: '/ar/services/villa-fit-out/', label: 'فيت آوت الفلل والمجالس' },
      { href: '/ar/insights/prevent-gypsum-ceiling-cracks-uae/', label: 'دليل منع شروخ الأسقف في الإمارات' },
      { href: '/ar/contact/', label: 'اتصل بنا وطلب التسعير' }
    ],
    faqSection: {
      eyebrow: 'الأسئلة الشائعة',
      h2: 'إجابات هندسية حول ألواح السيليكات الكلسية في أبوظبي.',
      intro: 'معلومات واضحة حول مقاومة الماء والحريق والأسقف شبه الخارجية والتلبيس بالبورسلان وخطوات التسعير.'
    },
    faqs: [
      {
        q: 'ما الفرق بين ألواح السيليكات الكلسية والجبس بورد الأخضر المقاوم للرطوبة؟',
        a: 'الجبس الأخضر يظل لوحاً جبسياً مغلفاً بطبقة ورق يمكن أن تتأثر بالبخار المباشر أو تكثف التكييف المستمر. أما لوح السيليكات الكلسية فهو لوح معدني كثيف خالٍ من الورق، مقاوم للماء والعفن بنسبة 100%، غير قابل للاشتعال، وأكثر صلابة لتحمّل الصدمات ووزن البورسلان.'
      },
      {
        q: 'أين يُنصح باستخدام ألواح السيليكات الكلسية في فلل ومباني أبوظبي؟',
        a: 'تُستخدم بشكل مثالي في أسقف الحمامات ومناطق الاستحمام، غرف السبا والمسابح الداخلية، المطابخ التجارية، غرف الغسيل، مناور التمديدات المقاومة للحريق، العيادات الطبية، الممرات عالية الاستخدام، الجدران الرطبة خلف البورسلان، وأسقف المداخل والشرفات شبه الخارجية.'
      },
      {
        q: 'هل تصلح ألواح السيليكات الكلسية للأسقف الخارجية أو شبه الخارجية والمظلات؟',
        a: 'نعم، الألواح المخصصة للاستخدام شبه الخارجي عند تركيبها على هيكل مجلفن ثقيل مقاوم للصدأ ومعالجتها بمعجون فواصل مرن تؤدي بكفاءة عالية في الشرفات المغطاة ومداخل الفلل ومظلات المواقف المعرّضة لرطوبة أبوظبي الساحلية.'
      },
      {
        q: 'هل ألواح السيليكات الكلسية غير قابلة للاشتعال ومناسبة لاشتراطات الحريق؟',
        a: 'نعم، هي ألواح معدنية غير عضوية مصنّفة غير قابلة للاشتعال (Class A1) وتُعتمد على نطاق واسع في تغليف مناور الخدمات وغرف المعدات والمطابخ التجارية والقواطع المقاومة للحريق وفق متطلبات الدفاع المدني عند تركيبها بالنظام المعتمد.'
      },
      {
        q: 'هل يمكن دهان ألواح السيليكات الكلسية أو تركيب البورسلان فوقها؟',
        a: 'نعم، في الأسقف والجدران الملساء تُعالج الفواصل وتُؤسَّس ببرايمر مقاوم للقلويات والرطوبة ثم تُدهن بتشطيب ناعم Level-5. وفي الجدران الرطبة توفر الألواح بسماكة 9–12 ملم فأكثر قاعدة صلبة لا تنتفخ لتركيب السيراميك والبورسلان.'
      },
      {
        q: 'ما المطلوب للحصول على عرض سعر تفصيلي لأعمال ألواح السيليكات الكلسية؟',
        a: 'شاركنا المخططات أو جدول الكميات (BOQ) أو صور الموقع مع المساحة التقريبية ونوع الاستخدام (سقف حمام، جدار مطبخ، منور حريق، أو سقف خارجي) وموقعك في أبوظبي عبر واتساب (0505334861 971+) أو البريد الإلكتروني (info@nasaqfitout.ae أو ossama@nasaqfitout.ae) وسنصدر عرض السعر خلال 24–48 ساعة.'
      }
    ],
    cta: {
      eyebrow: 'جاهز لتنفيذ أسقف وقواطع مقاومة للرطوبة والحريق؟',
      h2Html: 'أرسل المخطط أو جدول الكميات<br>أو تفاصيل الموقع.',
      buttonLabel: 'طلب عرض أسعار تفصيلي',
      phoneLabel: 'اتصل بنا: 0505334861 971+ · info@nasaqfitout.ae'
    }
  }
];

for (const cfg of PAGES) {
  const outDir = path.join(DIST, cfg.path.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  const outFile = path.join(outDir, 'index.html');
  const html = renderServicePage(cfg);
  fs.writeFileSync(outFile, html, 'utf8');
  console.log(`✅ Created: ${path.relative(path.join(__dirname, '..'), outFile)} (${html.length} bytes)`);
}
