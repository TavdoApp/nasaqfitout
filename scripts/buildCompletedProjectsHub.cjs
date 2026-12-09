/**
 * NASAQ FITOUT - Build Dedicated Bilingual Completed Projects Portfolio Hub
 *
 * - Creates /completed-projects/ and /ar/completed-projects/
 * - Reuses ALL 7 existing case-study URLs (zero URL duplication)
 * - Features Saadiyat Island SDE3 Neoclassical Villa first at the top
 * - Groups all completed work across Neoclassical, Classical, and Modern styles
 * - Clearly distinguishes Completed Projects from /projects/ (Architectural 3D Concepts)
 */

const fs = require('fs');
const path = require('path');

const DIST_DIR = path.join(__dirname, '..', 'dist');
const EN_DIR = path.join(DIST_DIR, 'completed-projects');
const AR_DIR = path.join(DIST_DIR, 'ar', 'completed-projects');

[EN_DIR, AR_DIR].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

const PROJECTS = [
  {
    styleCategory: 'Neoclassical',
    areaEn: 'Saadiyat Island (SDE3), Abu Dhabi',
    areaAr: 'جزيرة السعديات (SDE3)، أبوظبي',
    styleEn: 'Neoclassical & Classical Orders',
    styleAr: 'نيوكلاسيك وطراز كلاسيكي أصيل',
    statusEn: 'Completed & Handed Over · 100-Year Lifespan Spec',
    statusAr: 'مكتمل ومسلم بالكامل · عمر افتراضي +100 عام',
    titleEn: 'Neoclassical Villa Fit-Out on Saadiyat Island (SDE3), Abu Dhabi',
    titleAr: 'تشطيب فيلا نيوكلاسيك في جزيرة السعديات (SDE3)، أبوظبي',
    scopeEn: '100% on-site hand-shaped solid Moroccan fibrous gypsum cornices (dentil & modillion), full fluted Roman columns on structural steel cores, sculpted Corinthian capitals, grand chandelier rosettes, double-height French wall boiserie & Jotun Fenomastic Level-5 matte paint.',
    scopeAr: 'صب ونحت يدوي 100% في الموقع بالجبس المغربي البلدي المصمت، أعمدة رومانية مخددة بهيكل حديدي مخفي، تيجان كورنثية، كرانيش مسننة، صرر أسقف للثريات، بانوهات مزدوجة الارتفاع ودهان جوتن Level-5.',
    img: '/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg',
    altEn: 'Finished site photo of grand chandelier rosette, fluted column and dentil cornice in Saadiyat Island SDE3 villa',
    altAr: 'صورة حقيقية من الموقع لثريا، صرة جبسية، عمود مخدد وكورنيش مسنن في فيلا SDE3 جزيرة السعديات',
    urlEn: '/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
    urlAr: '/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/'
  },
  {
    styleCategory: 'Neoclassical',
    areaEn: 'MBZ City Zone 30 (Z30), Abu Dhabi',
    areaAr: 'مدينة محمد بن زايد (حوض 30)، أبوظبي',
    styleEn: 'Neoclassical Curved Ceilings & Floral Detailing',
    styleAr: 'نيوكلاسيك · أسقف منحنية ونقوش يدوية',
    statusEn: 'Completed 2020 · 7-Year Verified Crack-Free Proof',
    statusAr: 'تم التسليم 2020 · سليم بلا تشققات بعد 7 سنوات',
    titleEn: 'MBZ City Zone 30 Villa Fit-Out & Structural Rectification (Mr. Ali Al Ketbi)',
    titleAr: 'تشطيب فيلا السيد علي الكتبي في مدينة محمد بن زايد (حوض 30)',
    scopeEn: 'Uncovered & rectified concealed masonry wall cracks, installed structural unistrut chandelier mounts bolted into the concrete slab, multi-tiered curved gypsum ceilings, handcrafted floral mouldings & full interior finishing.',
    scopeAr: 'كشف ومعالجة تشققات الجدران الجذرية قبل التكسية، تثبيت هياكل حديدية للثريات الثقيلة بالخرسانة، أسقف جبسية منحنية متعددة المستويات وزخارف نباتية منفذة يدوياً.',
    img: '/assets/alketbi-project/curved-tiered-ceiling-room.jpg',
    altEn: 'Finished site photo of curved multi-tier gypsum ceiling in MBZ City Zone 30 villa still flawless years after handover',
    altAr: 'صورة حقيقية من الموقع لسقف جبس منحني متعدد المستويات في مدينة محمد بن زايد حوض 30',
    urlEn: '/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/',
    urlAr: '/ar/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/'
  },
  {
    styleCategory: 'Classical',
    areaEn: 'Al Bateen, Abu Dhabi',
    areaAr: 'منطقة البطين، أبوظبي',
    styleEn: 'Classical Palatial Architecture',
    styleAr: 'طراز كلاسيكي ملكي (القصور)',
    statusEn: 'Completed 2019 · 7-Year Verified Durability Audit',
    statusAr: 'تم التسليم 2019 · صامد بلا أي تشققات منذ 7+ سنوات',
    titleEn: 'Al Bateen Palatial Villa: Double-Height Foyer & Circular Dome (2019 Handover)',
    titleAr: 'فيلا قصر البطين بأبوظبي: بهو مزدوج الارتفاع وقبة ملكية (تسليم 2019)',
    scopeEn: 'Double-height reception scaffolding, monumental concentric circular ceiling dome, octagonal stepped trays with sculpted cartouches, Corinthian pilasters, arched reveals & Level-5 finishing at direct contractor pricing.',
    scopeAr: 'تنفيذ بهو استقبال بارتفاع مزدوج بسقالات متخصصة، قبة جبسية دائرية عملاقة، أسقف مثمنة متدرجة مع خراطيش زخرفية وأعمدة كورنثية بأسعار مقاول مباشر.',
    img: '/assets/al-bateen-palace/monumental-circular-dome-arched-windows.jpg',
    altEn: 'Finished site photo of monumental circular ceiling dome and arched windows in Al Bateen palatial villa',
    altAr: 'صورة حقيقية من الموقع لقبة جبسية عملاقة ونوافذ مقوسة في فيلا بمنطقة البطين',
    urlEn: '/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/',
    urlAr: '/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/'
  },
  {
    styleCategory: 'Classical',
    areaEn: 'Khalifa City A, Sector 12, Abu Dhabi',
    areaAr: 'مدينة خليفة (أ)، حوض 12، أبوظبي',
    styleEn: 'Classical Emirati Majlis with Antique Gold-Leaf Detailing',
    styleAr: 'كلاسيك ومجالس إماراتية بتذهيب يدوي',
    statusEn: 'Completed & Handed Over · Photo-to-Reality (0 AED 3D Fees)',
    statusAr: 'مكتمل ومسلم بالكامل · تنفيذ من صورة بدون رسوم 3D',
    titleEn: 'Khalifa City A Sector 12 Grand Majlis Fit-Out (Mr. Abdullah Al Ameri)',
    titleAr: 'تشطيب مجلس السيد عبد الله العامري في مدينة خليفة أ (حوض 12)',
    scopeEn: 'Executed from client reference photo plus NASAQ site refinements without external 3D studio charges: deep circular dome tray with crystal chandelier bracing, acanthus friezes & hand-leafed antique gold boiserie panels.',
    scopeAr: 'تنفيذ فوري من صورة مرجعية أحضرها العميل مع إضافات نسق الهندسية وتوفير رسوم 3D: قبة دائرية عميقة مع تدعيم الثريا، إفريزات أوراق الأكانثوس وبانوهات مذهبة يدوياً.',
    img: '/assets/khalifa-city-majlis/grand-khalifa-city-majlis-completed.jpg',
    altEn: 'Finished site photo of completed grand Emirati majlis in Khalifa City A Sector 12 with circular dome ceiling',
    altAr: 'صورة حقيقية من الموقع لمجلس فاخر في مدينة خليفة أ حوض 12 مع قبة جبسية عميقة',
    urlEn: '/insights/khalifa-city-luxury-majlis-al-ameri-case-study/',
    urlAr: '/ar/insights/khalifa-city-luxury-majlis-al-ameri-case-study/'
  },
  {
    styleCategory: 'Modern',
    areaEn: 'Yas North (YN7 — Noya), Yas Island, Abu Dhabi',
    areaAr: 'شمال جزيرة ياس (YN7 — نويا)، أبوظبي',
    styleEn: 'Modern Transitional (Engineer-Supplied Drawings)',
    styleAr: 'مودرن وترانزيشنال (تنفيذ مخططات عميل مهندس)',
    statusEn: 'Completed & Handed Over · MD & MEP Approved',
    statusAr: 'مكتمل ومسلم بالكامل · اعتماد هندسي كامل وملفات MD',
    titleEn: 'Modern Villa Fit-Out on Yas Island (Yas North YN7 — Noya)',
    titleAr: 'تشطيب فيلا حديثة في شمال جزيرة ياس (قطاع YN7 — نويا)',
    scopeEn: 'Full execution from engineer-client CAD drawings and approved Material Dossier (MD file): curved concentric ceiling trays with custom floral rosettes, flush black linear AC slot diffusers with insulated plenum boxes, warm perimeter LED coves & diagonal staircase boiserie.',
    scopeAr: 'تنفيذ مخططات العميل المهندس واعتماد ملفات المواد (MD): أسقف جبسية منحنية، فتحات تكييف خطية سوداء مع صناديق عزل، إضاءات LED مخفية، وبانوهات درج مائلة.',
    img: '/assets/yas-noya-project/curved-ceiling-rosettes-ac-slots.jpg',
    altEn: 'Finished site photo of modern Yas Island Noya YN7 villa ceiling with recessed linear AC diffusers and perimeter coves',
    altAr: 'صورة حقيقية من الموقع لسقف فيلا نويا في جزيرة ياس YN7 مع فتحات تكييف خطية سوداء',
    urlEn: '/insights/yas-island-noya-villa-fitout-yn7-case-study/',
    urlAr: '/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/'
  },
  {
    styleCategory: 'Modern',
    areaEn: 'Al Dhahir, Al Ain (Abu Dhabi Emirate)',
    areaAr: 'منطقة الظاهر، العين (إمارة أبوظبي)',
    styleEn: 'Modern Clean-Line Architectural Fit-Out',
    styleAr: 'مودرن معاصر بإضاءات تراك مخفية',
    statusEn: 'Completed Dec 2023 · Referral Handover',
    statusAr: 'تم التسليم ديسمبر 2023 · توصية من عميل سابق',
    titleEn: 'Al Ain Luxury Villa Fit-Out: Magnetic Track Lighting & Turnkey Interior (Mr. Ahmed Al Kaabi)',
    titleAr: 'تشطيب فيلا السيد أحمد الكعبي بالعين: إضاءات تراك غاطسة وتشطيب مودرن',
    scopeEn: 'Full interior fit-out delivering millimeter-flush recessed 24V/48V magnetic track channels in reinforced gypsum ceilings, clean wall panelling frames & Level-5 Jotun silk finishing across formal and family rooms.',
    scopeAr: 'فيت آوت متكامل للفيلا مع قنوات إنارة ماجنتيك تراك غاطسة بدقة، إطارات جدارية عصرية، وتشطيب دهانات Level-5 لجميع الغرف والمجالس.',
    img: '/assets/alkaabi-project/modern-rectangular-track-boiserie-room.jpg',
    altEn: 'Finished site photo of modern room with recessed magnetic track ceiling lights and wall paneling in Al Dhahir Al Ain villa',
    altAr: 'صورة حقيقية من الموقع لغرفة حديثة مع إنارة تراك غاطسة وإطارات جدارية في فيلا الظاهر بالعين',
    urlEn: '/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/',
    urlAr: '/ar/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/'
  },
  {
    styleCategory: 'Neoclassical',
    areaEn: 'Soho Residence, Saadiyat Island, Abu Dhabi',
    areaAr: 'سوهو ريزيدنس، جزيرة السعديات، أبوظبي',
    styleEn: 'Neoclassical Living Room Wall Mouldings & Media Wall',
    styleAr: 'نيوكلاسيك · بانوهات حائط وجدار تلفاز مضاء',
    statusEn: 'Completed in 72 Hours · 5.0-Star Google Review',
    statusAr: 'مكتمل خلال 72 ساعة · تقييم 5 نجوم من العميلة',
    titleEn: 'Saadiyat Island Soho Residence: 72-Hour Turnkey Transformation (Before & After Proof)',
    titleAr: 'سوهو جزيرة السعديات: تشطيب صالة وبانوهات وجدار تلفاز خلال 72 ساعة',
    scopeEn: 'Constructed from client inspiration photos after discovering NASAQ via ChatGPT: symmetrical HDPS boiserie frames, flush gypsum TV feature wall with concealed HDMI/power conduits, 3000K recessed LED halo, Level-5 painting & HEPA dust-free handover in 3 days.',
    scopeAr: 'تنفيذ من صور مرجعية بعد تعرّف العميلة على نسق عبر ChatGPT: بانوهات فرنسية متناسقة، جدار تلفاز جبسي مع إخفاء الأسلاك، إنارة 3000K مخفية ودهان Level-5 خلال 3 أيام.',
    img: '/assets/saadiyat-project/after-tv-wall-close-up-led.jpg',
    altEn: 'Finished site photo of illuminated TV feature wall with hidden LED lighting and boiserie completed in 72 hours in Saadiyat Island',
    altAr: 'صورة حقيقية من الموقع لجدار تلفاز مضاء بإنارة LED مخفية وبانوهات كلاسيكية في جزيرة السعديات',
    urlEn: '/insights/saadiyat-island-72-hour-fit-out-case-study/',
    urlAr: '/ar/insights/saadiyat-island-72-hour-fit-out-case-study/'
  }
];

function renderCard(p, lang) {
  const isAr = lang === 'ar';
  return `
    <article class="article-card">
      <a href="${isAr ? p.urlAr : p.urlEn}" style="display:block;">
        <img class="article-card-img" src="${p.img}" alt="${isAr ? p.altAr : p.altEn}" width="800" height="450" loading="lazy">
      </a>
      <div class="article-card-body">
        <span class="article-badge">${isAr ? p.areaAr : p.areaEn} · ${isAr ? p.styleCategory : p.styleCategory}</span>
        <h3><a href="${isAr ? p.urlAr : p.urlEn}">${isAr ? p.titleAr : p.titleEn}</a></h3>
        <p style="font-size:13px;color:#764d20;font-weight:700;margin-bottom:10px;flex:0;">${isAr ? 'الحالة:' : 'Status:'} ${isAr ? p.statusAr : p.statusEn}</p>
        <p>${isAr ? p.scopeAr : p.scopeEn}</p>
        <div class="article-card-meta" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <a href="${isAr ? p.urlAr : p.urlEn}" style="color:#764d20;font-weight:700;">${isAr ? 'استعرض دراسة الحالة كاملة ←' : 'View Full Case Study →'}</a>
          <a href="${isAr ? '/ar/contact/' : '/contact/'}" style="color:#181918;font-weight:600;border-bottom:1px solid #c39a68;">${isAr ? 'طلب تسعير' : 'Request itemized quote'}</a>
        </div>
      </div>
    </article>`;
}

const enSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'HomeAndConstructionBusiness',
      '@id': 'https://nasaqfitout.ae/#business',
      name: 'NASAQ Interior Design Implementation Works – L.L.C – S.P.C',
      url: 'https://nasaqfitout.ae/',
      logo: 'https://nasaqfitout.ae/assets/logo.svg',
      telephone: '+971505334861',
      email: 'info@nasaqfitout.ae',
      hasMap: 'https://share.google/jD1fYkpZ96pX0pQPN'
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://nasaqfitout.ae/completed-projects/#webpage',
      url: 'https://nasaqfitout.ae/completed-projects/',
      name: 'Completed Luxury Villa Fit-Out Projects in Abu Dhabi | NASAQ',
      description: 'Real completed villa fit-out case studies in Saadiyat Island, Yas Island Noya, Al Bateen, Khalifa City A, MBZ City, and Al Ain covering neoclassical, classical, and modern interiors executed from approved 3D designs and drawings.'
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nasaqfitout.ae/' },
        { '@type': 'ListItem', position: 2, name: 'Completed Projects', item: 'https://nasaqfitout.ae/completed-projects/' }
      ]
    },
    {
      '@type': 'ItemList',
      name: 'Completed Abu Dhabi & Al Ain Villa Fit-Out Projects by NASAQ',
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: p.titleEn,
        url: 'https://nasaqfitout.ae' + p.urlEn
      }))
    }
  ]
};

const arSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'HomeAndConstructionBusiness',
      '@id': 'https://nasaqfitout.ae/#business',
      name: 'شركة نسق لأعمال تنفيذ التصميم الداخلي – ذ.م.م – ش.ش.و',
      url: 'https://nasaqfitout.ae/ar/',
      logo: 'https://nasaqfitout.ae/assets/logo.svg',
      telephone: '+971505334861',
      email: 'info@nasaqfitout.ae',
      hasMap: 'https://share.google/jD1fYkpZ96pX0pQPN'
    },
    {
      '@type': 'CollectionPage',
      '@id': 'https://nasaqfitout.ae/ar/completed-projects/#webpage',
      url: 'https://nasaqfitout.ae/ar/completed-projects/',
      name: 'المشاريع المنفذة للفلل الفاخرة في أبوظبي والعين | نسق',
      description: 'دراسات حالة لمشاريع فلل ومجالس منفذة واقعياً في جزيرة السعديات، جزيرة ياس نويا، البطين، مدينة خليفة، محمد بن زايد والعين عبر الطرز النيوكلاسيك والكلاسيك والمودرن.'
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://nasaqfitout.ae/ar/' },
        { '@type': 'ListItem', position: 2, name: 'المشاريع المنفذة', item: 'https://nasaqfitout.ae/ar/completed-projects/' }
      ]
    },
    {
      '@type': 'ItemList',
      name: 'المشاريع المنفذة في أبوظبي والعين من شركة نسق',
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: p.titleAr,
        url: 'https://nasaqfitout.ae' + p.urlAr
      }))
    }
  ]
};

const heroProj = PROJECTS[0];

const enHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Completed Luxury Villa Fit-Out Projects in Abu Dhabi (Modern, Neoclassical &amp; Classical) | NASAQ</title><meta name="description" content="Explore NASAQ's verified completed villa fit-outs across Saadiyat Island, Yas Island Noya, Al Bateen, Khalifa City A, MBZ City, and Al Ain. Approved 3D designs executed on site with bespoke gypsum, custom woodwork, and Level-5 finishing."><meta name="theme-color" content="#181918"><link rel="canonical" href="https://nasaqfitout.ae/completed-projects/"><link rel="alternate" hreflang="en" href="https://nasaqfitout.ae/completed-projects/"><link rel="alternate" hreflang="ar" href="https://nasaqfitout.ae/ar/completed-projects/"><link rel="alternate" hreflang="x-default" href="https://nasaqfitout.ae/completed-projects/"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="alternate icon" href="/assets/favicon.png"><link rel="stylesheet" href="/style.css?v=7"><meta name="geo.region" content="AE-AZ"><meta name="geo.placename" content="Abu Dhabi"><meta name="geo.position" content="24.4539;54.3773"><meta name="ICBM" content="24.4539, 54.3773"><meta property="og:site_name" content="NASAQ | نسق"><meta property="og:type" content="website"><meta property="og:locale" content="en_AE"><meta property="og:locale:alternate" content="ar_AE"><meta property="og:title" content="Completed Luxury Villa Fit-Out Projects in Abu Dhabi | NASAQ"><meta property="og:description" content="Verified site photography and engineering case studies across Saadiyat Island, Yas Island, Al Bateen, Khalifa City, MBZ City &amp; Al Ain."><meta property="og:url" content="https://nasaqfitout.ae/completed-projects/"><meta property="og:image" content="https://nasaqfitout.ae/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Completed Luxury Villa Fit-Out Projects in Abu Dhabi | NASAQ"><meta name="twitter:description" content="Verified site photography and engineering case studies across Abu Dhabi &amp; Al Ain villas."><meta name="twitter:image" content="https://nasaqfitout.ae/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg"><script type="application/ld+json">${JSON.stringify(enSchema)}</script><script src="/app.js?v=2" defer></script></head><body><a class="skip" href="#main">Skip to content</a><header><a class="brand" href="/" aria-label="NASAQ home"><img src="/assets/logo.svg" alt="NASAQ نسق approved logo" width="500" height="500"></a><nav aria-label="Main navigation"><a href="/services/">Services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights</a><a href="/about/">About</a><a href="/contact/">Contact</a></nav><a class="lang-switch" href="/ar/completed-projects/" aria-label="النسخة العربية">العربية</a><a class="navcta" href="https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20would%20like%20to%20discuss%20an%20interior%20fit-out%20project.">Discuss your project</a><button id="menu" aria-label="Open navigation" aria-expanded="false">Menu</button></header><main id="main">
  <section class="intro">
    <p class="eyebrow">Verified Portfolio · Actual Site Photography</p>
    <h1>Completed Villa &amp; Interior Projects.<br>Abu Dhabi &amp; Al Ain.</h1>
    <p>Every image below documents a real finished site executed by NASAQ’s craftsmen. We take approved 3D designs, CAD drawings, and client reference photos and build them physically on site—delivering hand-shaped gypsum, architectural wall detailing, custom woodwork, porcelain finishes, and full turnkey villa fit-out.</p>
    <div class="actions" style="margin-top:26px;">
      <a class="button" href="/contact/">Request an itemized quotation</a>
      <a class="outline" href="/projects/">Browse 3D Concept Renders</a>
    </div>
  </section>

  <!-- Flagship Saadiyat Villa Spotlight -->
  <section class="section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">Featured Completed Villa · Saadiyat Island, Abu Dhabi</p>
        <h2>${heroProj.titleEn}</h2>
      </div>
      <p>Area: <strong>${heroProj.areaEn}</strong> · Style: <strong>${heroProj.styleEn}</strong> · Status: <strong>Completed &amp; Handed Over</strong></p>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:34px; align-items:center;">
      <div>
        <img src="${heroProj.img}" alt="${heroProj.altEn}" style="width:100%; aspect-ratio:4/3; object-fit:cover; border:1px solid var(--line);" width="1024" height="768" loading="eager">
        <p style="font-size:12.5px; color:#62635d; margin-top:8px;"><strong>Finished Site Photo (Saadiyat SDE3):</strong> Hand-cast grand chandelier medallion, structural fluted Roman column, Corinthian capital &amp; multi-tier dentil cornice executed on site.</p>
      </div>
      <div>
        <div class="callout" style="margin-top:0;">
          <h4>Exact Craft Scope Executed On Site</h4>
          <p>${heroProj.scopeEn}</p>
        </div>
        <ul style="padding-left:20px; font-size:15px; color:#454640; line-height:1.8;">
          <li><strong>Design Approach:</strong> Translated classical architectural proportions onto the site pillars via on-site negative molds &amp; laser surveying.</li>
          <li><strong>Artisanal Longevity:</strong> Solid Moroccan fibrous gypsum anchored mechanically into galvanized steel cores (100+ year design life).</li>
          <li><strong>Surface Finish:</strong> Hand-sanded Level-5 substrate sprayed with Jotun Fenomastic Pure Colours dead-flat matte white.</li>
        </ul>
        <div style="display:flex; gap:14px; flex-wrap:wrap; margin-top:22px;">
          <a class="button" href="${heroProj.urlEn}">Read Saadiyat Case Study →</a>
          <a class="button" href="/contact/" style="background:#222321; color:#fff; border-color:#222321;">Request an itemized quotation</a>
        </div>
      </div>
    </div>
  </section>

  <!-- All Completed Projects Grid -->
  <section class="section pale">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">By Architectural Style · Neoclassical · Classical · Modern</p>
        <h2>All Verified Abu Dhabi &amp; Al Ain Handovers</h2>
      </div>
      <p>Select any project below to inspect finished-site photography, exact material specs, multi-year crack-free audits, and construction workflows.</p>
    </div>
    <div class="insights-grid">
      ${PROJECTS.map(p => renderCard(p, 'en')).join('\n')}
    </div>
  </section>

  <!-- Approved 3D Designs to Site Execution Clarification -->
  <section class="section">
    <div style="background:#222321; color:#f7f4ed; border:1px solid #c39a68; padding:34px; display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:28px; align-items:center;">
      <div>
        <p class="eyebrow" style="color:#c39a68; margin-bottom:10px;">Design-to-Reality Site Execution</p>
        <h2 style="color:#ffffff; font-size:clamp(24px,3vw,36px); margin-bottom:14px;">Already have approved 3D designs, drawings, or BOQ?</h2>
        <p style="color:#d8d9d0; font-size:15px; line-height:1.7; margin-bottom:20px;">Our core specialty is taking approved 3D concepts from any designer or studio and executing them faithfully on site—with master craftsmen hand-shaping gypsum, building architectural wall detailing, custom woodwork, porcelain installation, MEP coordination, and authority permitting across Abu Dhabi.</p>
        <div style="display:flex; gap:14px; flex-wrap:wrap;">
          <a class="button" href="/contact/">Request an itemized quotation</a>
          <a class="button" href="/projects/" style="background:transparent; color:#fff; border-color:#c39a68;">View 3D Concept Renders →</a>
        </div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div>
          <img src="/assets/villa.webp" alt="Illustrative 3D concept render of luxury villa interior" style="width:100%; aspect-ratio:4/3; object-fit:cover; border:1px solid #48483e;" loading="lazy">
          <p style="font-size:11.5px; color:#c8cabf; margin-top:6px;"><strong>Illustrative 3D Concept:</strong> Example 3D design input (<a href="/projects/" style="color:#e1c49f; text-decoration:underline;">Concepts gallery</a>).</p>
        </div>
        <div>
          <img src="/assets/yas-noya-project/sunlit-salon-stepped-ceiling-cove.jpg" alt="Completed finished-site salon built from approved drawings in Yas Island Noya" style="width:100%; aspect-ratio:4/3; object-fit:cover; border:1px solid #48483e;" loading="lazy">
          <p style="font-size:11.5px; color:#c8cabf; margin-top:6px;"><strong>Finished Site Execution:</strong> Yas Island Noya (YN7) built from engineer drawings.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="cta">
    <p class="eyebrow">Share Your Approved 3D Designs, Drawings, or BOQ</p>
    <h2>Request an itemized quotation<br>for your Abu Dhabi villa.</h2>
    <div style="display:flex; gap:14px; justify-content:center; flex-wrap:wrap;">
      <a class="button" href="/contact/">Request an itemized quotation</a>
      <a class="button" href="https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20reviewed%20your%20Completed%20Projects%20and%20would%20like%20to%20share%20our%20approved%203D%20designs%20or%20BOQ%20for%20a%20villa%20quotation." style="background:#262a22; color:#fff; border-color:#c39a68;">Send 3D Designs / BOQ on WhatsApp</a>
    </div>
    <a class="plain" href="tel:+971505334861">Direct Line: +971 50 533 4861</a>
  </section>
</main><footer><div><span class="wordmark">NASAQ <span lang="ar">نسق</span></span><p>Spaces in harmony.</p><p class="small">NASAQ Interior Design Implementation Works – L.L.C – S.P.C<br>Abu Dhabi, United Arab Emirates</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">Instagram · @nasaq.fitout</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">Google Maps · NASAQ Profile</a></div><div><a href="/services/">Our services</a><a href="/completed-projects/">Completed Projects</a><a href="/insights/">Insights &amp; Guides</a><a href="/contact/">Start a conversation</a><p class="small">© 2026 NASAQ</p></div></footer><a class="floating" href="https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20would%20like%20to%20discuss%20an%20interior%20fit-out%20project." aria-label="Contact NASAQ on WhatsApp">WhatsApp</a></body></html>`;

const arHtml = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>المشاريع المنفذة للفلل الفاخرة في أبوظبي والعين (نيوكلاسيك، كلاسيك، مودرن) | نسق</title><meta name="description" content="استعرض سجل المشاريع المنفذة واقعياً بالصور من شركة نسق في جزيرة السعديات، جزيرة ياس نويا، البطين، مدينة خليفة، محمد بن زايد والعين. ننفذ التصاميم ثلاثية الأبعاد المعتمدة في الموقع بدقة عالية."><meta name="theme-color" content="#181918"><link rel="canonical" href="https://nasaqfitout.ae/ar/completed-projects/"><link rel="alternate" hreflang="ar" href="https://nasaqfitout.ae/ar/completed-projects/"><link rel="alternate" hreflang="en" href="https://nasaqfitout.ae/completed-projects/"><link rel="alternate" hreflang="x-default" href="https://nasaqfitout.ae/completed-projects/"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="alternate icon" href="/assets/favicon.png"><link rel="stylesheet" href="/style.css?v=7"><meta name="geo.region" content="AE-AZ"><meta name="geo.placename" content="أبوظبي"><meta name="geo.position" content="24.4539;54.3773"><meta name="ICBM" content="24.4539, 54.3773"><meta property="og:site_name" content="نسق | NASAQ"><meta property="og:type" content="website"><meta property="og:locale" content="ar_AE"><meta property="og:locale:alternate" content="en_AE"><meta property="og:title" content="المشاريع المنفذة للفلل الفاخرة في أبوظبي والعين | نسق"><meta property="og:description" content="صور حقيقية لمواقع مسلمة ودراسات حالة هندسية لفلل النيوكلاسيك والكلاسيك والمودرن في أبوظبي والعين."><meta property="og:url" content="https://nasaqfitout.ae/ar/completed-projects/"><meta property="og:image" content="https://nasaqfitout.ae/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="المشاريع المنفذة للفلل الفاخرة في أبوظبي والعين | نسق"><meta name="twitter:description" content="صور حقيقية لمواقع مسلمة ودراسات حالة هندسية في أبوظبي والعين."><meta name="twitter:image" content="https://nasaqfitout.ae/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg"><script type="application/ld+json">${JSON.stringify(arSchema)}</script><script src="/app.js?v=2" defer></script></head><body><a class="skip" href="#main">تخطي إلى المحتوى</a><header><a class="brand" href="/ar/" aria-label="الرئيسية نسق"><img src="/assets/logo.svg" alt="شعار شركة نسق لتنفيذ التصميم الداخلي والديكور" width="500" height="500"></a><nav aria-label="التنقل الرئيسي"><a href="/ar/services/">الخدمات</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات</a><a href="/ar/about/">من نحن</a><a href="/ar/contact/">اتصل بنا</a></nav><a class="lang-switch" href="/completed-projects/" aria-label="English Version">English</a><a class="navcta" href="https://wa.me/971505334861?text=مرحباً%20فريق%20نسق%2C%20أود%20مناقشة%20مشروع%20فيت%20آوت%20وديكور.">طلب استشارة</a><button id="menu" aria-label="افتح القائمة" aria-expanded="false">القائمة</button></header><main id="main">
  <section class="intro">
    <p class="eyebrow">سجل الأعمال الموثق · صور مواقع حقيقية</p>
    <h1>مشاريع فلل وديكورات منفذة.<br>أبوظبي والعين.</h1>
    <p>كل صورة في هذه الصفحة توثق مشروعاً فعلياً نفذه حرفيو نسق في الموقع. نستلم التصميم ثلاثي الأبعاد المعتمد (3D Design) أو المخططات الهندسية لنحوّلها على أرض الواقع بأعلى دقة عبر صب وتشكيل الجبس يدوياً، التفاصيل الجدارية، أعمال النجارة، البورسلان والفيت آوت الكامل.</p>
    <div class="actions" style="margin-top:26px;">
      <a class="button" href="/ar/contact/">طلب عرض أسعار تفصيلي</a>
      <a class="outline" href="/ar/projects/">معرض تصاميم 3D الإلهامية</a>
    </div>
  </section>

  <!-- Flagship Saadiyat Villa Spotlight -->
  <section class="section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">المشروع الرئيسي المميز · جزيرة السعديات، أبوظبي</p>
        <h2>${heroProj.titleAr}</h2>
      </div>
      <p>المنطقة: <strong>${heroProj.areaAr}</strong> · الطراز: <strong>${heroProj.styleAr}</strong> · الحالة: <strong>مكتمل ومسلم</strong></p>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:34px; align-items:center;">
      <div>
        <img src="${heroProj.img}" alt="${heroProj.altAr}" style="width:100%; aspect-ratio:4/3; object-fit:cover; border:1px solid var(--line);" width="1024" height="768" loading="eager">
        <p style="font-size:12.5px; color:#62635d; margin-top:8px;"><strong>صورة حقيقية من الموقع (السعديات SDE3):</strong> صرة سقف مركزية منحوتة يدوياً للثريا، عمود روماني مخدد، تاج كورنثي وكورنيش مسنن من الجبس المغربي المصمت.</p>
      </div>
      <div>
        <div class="callout" style="margin-top:0;">
          <h4>نطاق الأعمال الهندسية المنفذة في الموقع</h4>
          <p>${heroProj.scopeAr}</p>
        </div>
        <ul style="padding-right:20px; font-size:15px; color:#454640; line-height:1.8;">
          <li><strong>منهجية التنفيذ:</strong> إسقاط النسب المعمارية بدقة الليزر على أعمدة الفيلا وتنفيذ القوالب والنحت مباشرة داخل الموقع.</li>
          <li><strong>عمر افتراضي +100 عام:</strong> جبس مغربي بلدي مصمت معزز بألياف طبيعية وهياكل حديدية مجلفنة.</li>
          <li><strong>التشطيب النهائي:</strong> صنفرة يدوية بمستوى Level-5 مع دهان جوتن فينوماستيك مطفي ناعم.</li>
        </ul>
        <div style="display:flex; gap:14px; flex-wrap:wrap; margin-top:22px;">
          <a class="button" href="${heroProj.urlAr}">قراءة دراسة حالة فيلا السعديات ←</a>
          <a class="button" href="/ar/contact/" style="background:#222321; color:#fff; border-color:#222321;">طلب عرض أسعار تفصيلي</a>
        </div>
      </div>
    </div>
  </section>

  <!-- All Completed Projects Grid -->
  <section class="section pale">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">تصفح حسب الطراز · نيوكلاسيك · كلاسيك · مودرن</p>
        <h2>جميع المشاريع المسلمة في أبوظبي والعين</h2>
      </div>
      <p>اضغط على أي مشروع لاستعراض صور التنفيذ، تفاصيل المواد المستخدمة، ومراجعات المتانة بعد سنوات من التسليم.</p>
    </div>
    <div class="insights-grid">
      ${PROJECTS.map(p => renderCard(p, 'ar')).join('\n')}
    </div>
  </section>

  <section class="section">
    <div style="background:#222321; color:#f7f4ed; border:1px solid #c39a68; padding:34px; display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:28px; align-items:center;">
      <div>
        <p class="eyebrow" style="color:#c39a68; margin-bottom:10px;">من التصميم ثلاثي الأبعاد إلى التنفيذ الميداني</p>
        <h2 style="color:#ffffff; font-size:clamp(24px,3vw,36px); margin-bottom:14px;">لديك تصميم ثلاثي الأبعاد معتمد (3D) أو مخططات أو جدول كميات؟</h2>
        <p style="color:#d8d9d0; font-size:15px; line-height:1.7; margin-bottom:20px;">تخصصنا الرئيسي هو تنفيذ التصاميم ثلاثية الأبعاد المعتمدة على أرض الواقع بأيدي أمهر الحرفيين: تشكيل الجبس يدوياً، البانوهات الجدارية، النجارة المخصصة، تركيب البورسلان، وأعمال الفيت آوت الكاملة مع التراخيص في أبوظبي.</p>
        <div style="display:flex; gap:14px; flex-wrap:wrap;">
          <a class="button" href="/ar/contact/">طلب عرض أسعار تفصيلي</a>
          <a class="button" href="/ar/projects/" style="background:transparent; color:#fff; border-color:#c39a68;">تصفح تصاميم 3D ←</a>
        </div>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div>
          <img src="/assets/villa.webp" alt="تصور معماري ثلاثي الأبعاد لفيلا سكنية فاخرة" style="width:100%; aspect-ratio:4/3; object-fit:cover; border:1px solid #48483e;" loading="lazy">
          <p style="font-size:11.5px; color:#c8cabf; margin-top:6px;"><strong>تصور ثلاثي الأبعاد (3D):</strong> نموذج تصميمي توضيحي (<a href="/ar/projects/" style="color:#e1c49f; text-decoration:underline;">معرض التصاميم</a>).</p>
        </div>
        <div>
          <img src="/assets/yas-noya-project/sunlit-salon-stepped-ceiling-cove.jpg" alt="صورة موقع حقيقية لصالة منفذة في فيلا نويا بجزيرة ياس" style="width:100%; aspect-ratio:4/3; object-fit:cover; border:1px solid #48483e;" loading="lazy">
          <p style="font-size:11.5px; color:#c8cabf; margin-top:6px;"><strong>تنفيذ حقيقي بالموقع:</strong> فيلا نويا بجزيرة ياس منفذة من مخططات المهندس.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="cta">
    <p class="eyebrow">شاركنا تصاميمك ثلاثية الأبعاد المعتمدة أو جدول الكميات (BOQ)</p>
    <h2>اطلب عرض أسعار تفصيلي<br>لمشروع فيلتك في أبوظبي.</h2>
    <div style="display:flex; gap:14px; justify-content:center; flex-wrap:wrap;">
      <a class="button" href="/ar/contact/">طلب عرض أسعار تفصيلي</a>
      <a class="button" href="https://wa.me/971505334861?text=مرحباً%20فريق%20نسق%2C%20استعرضت%20صفحة%20المشاريع%20المنفذة%20وأود%20مشاركة%20تصاميم%203D%20أو%20جدول%20الكميات%20للتسعير." style="background:#262a22; color:#fff; border-color:#c39a68;">أرسل المخططات عبر واتساب</a>
    </div>
    <a class="plain" href="tel:+971505334861">الخط المباشر: +971 50 533 4861</a>
  </section>
</main><footer><div><span class="wordmark">نسق <span lang="en">NASAQ</span></span><p>تناغم في المساحات.</p><p class="small">شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م<br>أبوظبي، دولة الإمارات العربية المتحدة</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">إنستغرام · @nasaq.fitout</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">خرائط Google · ملف نسق</a></div><div><a href="/ar/services/">خدماتنا</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/insights/">المقالات والأدلة</a><a href="/ar/contact/">ابدأ محادثة</a><p class="small">© 2026 نسق</p></div></footer><a class="floating" href="https://wa.me/971505334861?text=مرحباً%20فريق%20نسق%2C%20أود%20مناقشة%20مشروع%20فيت%20آوت%20وديكور." aria-label="تواصل مع نسق عبر الواتساب">واتساب</a></body></html>`;

fs.writeFileSync(path.join(EN_DIR, 'index.html'), enHtml, 'utf8');
fs.writeFileSync(path.join(AR_DIR, 'index.html'), arHtml, 'utf8');
console.log('✅ Built /completed-projects/ (EN & AR)');
