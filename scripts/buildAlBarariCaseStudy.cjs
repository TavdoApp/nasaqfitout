'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

const SLUG = 'al-barari-dubai-luxury-modern-villa-fitout-case-study';
const EN_URL = `https://nasaqfitout.ae/insights/${SLUG}/`;
const AR_URL = `https://nasaqfitout.ae/ar/insights/${SLUG}/`;
const PUB_DATE = '2026-12-19T10:30:00+04:00';
const IMG_BASE = '/assets/al-barari-dubai';
const HERO_IMG = `${IMG_BASE}/al-barari-double-height-living-elevator-cladding.jpg`;
const HERO_ABS = `https://nasaqfitout.ae${HERO_IMG}`;

const EN_FAQS = [
  {
    q: 'What exact interior fit-out scope did NASAQ execute at this Al Barari, Dubai villa?',
    a: 'Working alongside the main construction contractor, NASAQ executed all interior fit-out trades visible across the villa — everything except loose furniture: full double-height fluted and curved MDF/wood wall cladding (with concealed flush doors), complete architectural lighting (recessed trimless pinhole spots, linear tracks, concealed LED coves, backlit arches/panels, and chandelier bracing/installation), curved gypsum ceilings and oval dark-mirror recesses with continuous black shadow gaps, poolside bar and stone TV lounge architectural builds, and complete Level-5 interior painting.'
  },
  {
    q: 'Does NASAQ work as a specialist interior fit-out partner alongside main contractors and design studios in Dubai?',
    a: 'Yes. While NASAQ is headquartered in Abu Dhabi (registered Abu Dhabi Government supplier, ADGPG Supplier No. 208229), our in-house execution teams deliver full interior fit-out packages across Dubai and the wider UAE — working directly for private villa owners as well as on a subcontracting basis alongside main construction contractors, architects, and family-office project managers.'
  },
  {
    q: 'How does NASAQ achieve clean curved edges on double-height MDF/wood wall cladding and gypsum ceilings?',
    a: 'Curved modern luxury interiors require strict millimeter laser setting-out before any framing or joinery is fabricated. Our team templates exact curve radii on site so the curved gypsum ceiling bulkheads, black shadow-gap channels, curved MDF/wood elevator cladding, and recessed linear lighting channels align cleanly across double-height elevations.'
  },
  {
    q: 'Is NASAQ only a classical gypsum specialist, or do you execute ultra-modern luxury villas as well?',
    a: 'NASAQ provides full fit-out execution — specialists in classical and art works, and equally proven in ultra-modern architectural minimalism. This Al Barari, Dubai residence demonstrates the same in-house site discipline applied to curved shadow-gap ceilings, double-height fluted wood cladding, hidden doors, and backlit stone media walls.'
  },
  {
    q: 'What do villa owners, architects, or main contractors need to share for an itemized quotation?',
    a: 'Share your approved 3D designs, CAD shop drawings, consultant BOQ, or reference photos along with your Dubai or Abu Dhabi project location via WhatsApp (+971 50 533 4861), email (info@nasaqfitout.ae or ossama@nasaqfitout.ae), or our contact page. We issue a clear itemized quotation within 24–48 hours. Clients or main contractors arrange required building access or permits while NASAQ focuses on physical site execution.'
  }
];

const AR_FAQS = [
  {
    q: 'ما هو النطاق الدقيق لأعمال الفيت آوت التي نفذتها شركة نسق في فيلا البراري بدبي؟',
    a: 'بالتعاون مع المقاول الرئيسي للمشروع، نفّذت شركة نسق كافة خدمات الفيت آوت والتشطيب الداخلي الظاهرة في الفيلا — كل شيء باستثناء الأثاث المنفصل: التكسيات الجدارية المضلعة والمنحنية من MDF والخشب بارتفاع مزدوج مع الأبواب المخفية، أعمال الإضاءة والإنارة المعمارية الكاملة (سبوت لايت غاطسة بلا إطار، مسارات خطية، إنارة LED مخفية للبار والجدران والأسقف، وتدعيم وتركيب الثريات)، أعمال الجبس والأسقف المنحنية والتجاويف البيضاوية ذات المرايا الداكنة مع قنوات الظل السوداء، البناء المعماري للبار وصالة التلفاز الحجرية، وأعمال الدهانات الداخلية الكاملة بمستوى Level-5.'
  },
  {
    q: 'هل تعمل شركة نسق كشريك تنفيذ تخصصي مع المقاولين الرئيسيين ومكاتب التصميم في دبي؟',
    a: 'نعم. رغم أن مقر شركة نسق في أبوظبي (مورّد مسجّل لدى حكومة أبوظبي — رقم المورّد في منصة ADGPG: 208229)، تنفّذ فرقنا الداخلية حزم الفيت آوت الكاملة في دبي وكافة إمارات الدولة — سواء بالتعاقد المباشر مع ملاك الفلل أو كمقاول باطن تخصصي جنباً إلى جنب مع المقاولين الرئيسيين والمهندسين المعماريين ومديري مشاريع الفلل الفاخرة.'
  },
  {
    q: 'كيف تحقق نسق استقامة وانسيابية الزوايا المنحنية في التكسيات الخشبية والأسقف الجبسية بارتفاع مزدوج؟',
    a: 'تتطلب الفلل المودرن ذات المنحنيات الدقيقة رفعاً ليزرياً بالمليمتر قبل تفصيل الهيكل أو ألواح الخشب. يطابق فريقنا أنصاف أقطار المنحنيات في الموقع لضمان تلاقي تجاويف السقف الجبسي المنحني وقنوات الظل السوداء مع تكسية الـ MDF المنحنية لبئر المصعد والإضاءات الغاطسة بانسيابية تامة عبر الطابقين.'
  },
  {
    q: 'هل تتخصص نسق في الديكور الكلاسيكي فقط أم تنفذ أيضاً الفلل المودرن الفاخرة؟',
    a: 'تقدّم نسق تنفيذ فيت آوت متكامل — متخصصون في الأعمال الكلاسيكية والفنية، وبنفس المستوى من الإتقان في العمارة المودرن الفاخرة. توثّق هذه الفيلا الخاصة في البراري بدبي تطبيق الانضباط الميداني ذاته على الأسقف المنحنية وقنوات الظل والتكسيات المضلعة مزدوجة الارتفاع والأبواب المخفية وجدران التلفاز الحجرية المضاءة.'
  },
  {
    q: 'ما المطلوب من ملاك الفلل أو المقاولين الرئيسيين للحصول على عرض سعر تفصيلي؟',
    a: 'شاركنا التصاميم ثلاثية الأبعاد المعتمدة (3D) أو المخططات التنفيذية أو جدول الكميات (BOQ) أو الصور المرجعية مع موقع المشروع في دبي أو أبوظبي عبر واتساب (0505334861 971+) أو البريد الإلكتروني (info@nasaqfitout.ae أو ossama@nasaqfitout.ae)، لنصدر لكم عرض أسعار تفصيلي خلال 24–48 ساعة. يتولى المالك أو المقاول الرئيسي ترتيب تصاريح الدخول والموافقات اللازمة بينما تركز نسق بالكامل على التنفيذ الميداني.'
  }
];

function buildEnSchema() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'],
        '@id': 'https://nasaqfitout.ae/#business',
        name: 'NASAQ Interior Design Implementation Works – L.L.C – S.P.C',
        alternateName: ['NASAQ', 'نسق', 'NASAQ Fit-Out Abu Dhabi'],
        url: 'https://nasaqfitout.ae/',
        logo: 'https://nasaqfitout.ae/assets/logo.svg',
        image: HERO_ABS,
        telephone: '+971505334861',
        email: 'info@nasaqfitout.ae',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Abu Dhabi',
          addressRegion: 'Abu Dhabi',
          addressCountry: 'AE'
        },
        hasMap: 'https://share.google/jD1fYkpZ96pX0pQPN',
        sameAs: [
          'https://www.instagram.com/nasaq.fitout/',
          'https://www.linkedin.com/company/nasaq-fitout',
          'https://share.google/jD1fYkpZ96pX0pQPN'
        ],
        areaServed: [
          'Al Barari',
          'Dubai',
          'Saadiyat Island',
          'Yas Island',
          'Khalifa City',
          'Al Bateen',
          'Abu Dhabi',
          'Al Ain',
          'United Arab Emirates'
        ]
      },
      {
        '@type': 'Article',
        '@id': `${EN_URL}#article`,
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://nasaqfitout.ae/#website',
          name: 'NASAQ | نسق',
          url: 'https://nasaqfitout.ae/'
        },
        headline: 'Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai: Full Built Architectural Execution',
        description: 'Private Al Barari, Dubai luxury modern villa case study: NASAQ executed all interior fit-out services alongside the main contractor — wall cladding, complete architectural lighting, curved gypsum ceilings, and full interior painting (everything except loose furniture).',
        inLanguage: 'en',
        mainEntityOfPage: EN_URL,
        datePublished: PUB_DATE,
        dateModified: PUB_DATE,
        image: [
          HERO_ABS,
          `https://nasaqfitout.ae${IMG_BASE}/al-barari-double-height-fluted-wood-tv-wall.jpg`,
          `https://nasaqfitout.ae${IMG_BASE}/al-barari-oval-recessed-gypsum-ceiling-chandelier.jpg`,
          `https://nasaqfitout.ae${IMG_BASE}/al-barari-poolside-bar-backlit-marble-fluted-counter.jpg`,
          `https://nasaqfitout.ae${IMG_BASE}/al-barari-private-lounge-stone-fluted-tv-wall.jpg`
        ],
        author: {
          '@type': 'Organization',
          name: 'NASAQ Engineering & Site Execution Team',
          url: 'https://nasaqfitout.ae/about/'
        },
        publisher: {
          '@type': 'Organization',
          name: 'NASAQ Interior Design Implementation Works – L.L.C – S.P.C',
          logo: {
            '@type': 'ImageObject',
            url: 'https://nasaqfitout.ae/assets/logo.svg'
          }
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${EN_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://nasaqfitout.ae/' },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://nasaqfitout.ae/insights/' },
          { '@type': 'ListItem', position: 3, name: 'Al Barari Dubai Luxury Modern Villa Fit-Out', item: EN_URL }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': `${EN_URL}#faq`,
        mainEntity: EN_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ]
  }, null, 2);
}

function buildArSchema() {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'],
        '@id': 'https://nasaqfitout.ae/#business',
        name: 'شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م',
        alternateName: ['نسق', 'NASAQ', 'شركة نسق للديكور والتشطيبات أبوظبي'],
        url: 'https://nasaqfitout.ae/ar/',
        logo: 'https://nasaqfitout.ae/assets/logo.svg',
        image: HERO_ABS,
        telephone: '+971505334861',
        email: 'info@nasaqfitout.ae',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'أبوظبي',
          addressRegion: 'أبوظبي',
          addressCountry: 'AE'
        },
        hasMap: 'https://share.google/jD1fYkpZ96pX0pQPN',
        sameAs: [
          'https://www.instagram.com/nasaq.fitout/',
          'https://www.linkedin.com/company/nasaq-fitout',
          'https://share.google/jD1fYkpZ96pX0pQPN'
        ],
        areaServed: [
          'البراري',
          'دبي',
          'جزيرة السعديات',
          'جزيرة ياس',
          'مدينة خليفة',
          'البطين',
          'أبوظبي',
          'العين',
          'الإمارات العربية المتحدة'
        ]
      },
      {
        '@type': 'Article',
        '@id': `${AR_URL}#article`,
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://nasaqfitout.ae/#website',
          name: 'نسق | NASAQ',
          url: 'https://nasaqfitout.ae/ar/'
        },
        headline: 'تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي: تشطيب معماري متكامل بالتعاون مع المقاول الرئيسي',
        description: 'دراسة حالة لفيلا مودرن فاخرة خاصة في البراري بدبي: نفّذت شركة نسق كافة خدمات الفيت آوت والتشطيب الداخلي بالتعاون مع المقاول الرئيسي — التكسيات الجدارية، الإضاءة المعمارية، أعمال الجبس والأسقف المنحنية، والدهانات الكاملة (كل شيء باستثناء الأثاث المنفصل).',
        inLanguage: 'ar',
        mainEntityOfPage: AR_URL,
        datePublished: PUB_DATE,
        dateModified: PUB_DATE,
        image: [
          HERO_ABS,
          `https://nasaqfitout.ae${IMG_BASE}/al-barari-double-height-fluted-wood-tv-wall.jpg`,
          `https://nasaqfitout.ae${IMG_BASE}/al-barari-oval-recessed-gypsum-ceiling-chandelier.jpg`,
          `https://nasaqfitout.ae${IMG_BASE}/al-barari-poolside-bar-backlit-marble-fluted-counter.jpg`,
          `https://nasaqfitout.ae${IMG_BASE}/al-barari-private-lounge-stone-fluted-tv-wall.jpg`
        ],
        author: {
          '@type': 'Organization',
          name: 'فريق الهندسة والتنفيذ الميداني في شركة نسق',
          url: 'https://nasaqfitout.ae/ar/about/'
        },
        publisher: {
          '@type': 'Organization',
          name: 'شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م',
          logo: {
            '@type': 'ImageObject',
            url: 'https://nasaqfitout.ae/assets/logo.svg'
          }
        }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${AR_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://nasaqfitout.ae/ar/' },
          { '@type': 'ListItem', position: 2, name: 'المقالات وقصص النجاح', item: 'https://nasaqfitout.ae/ar/insights/' },
          { '@type': 'ListItem', position: 3, name: 'فيلا مودرن فاخرة في البراري دبي', item: AR_URL }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': `${AR_URL}#faq`,
        mainEntity: AR_FAQS.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ]
  }, null, 2);
}

const EN_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai | Full Built Execution | NASAQ</title><meta name="description" content="Private Al Barari, Dubai luxury modern villa case study: NASAQ executed all interior fit-out services alongside the main contractor — wall cladding, complete architectural lighting, curved gypsum ceilings, and full interior painting (everything except loose furniture)."><meta name="theme-color" content="#181918"><link rel="canonical" href="${EN_URL}"><link rel="alternate" hreflang="en" href="${EN_URL}"><link rel="alternate" hreflang="ar" href="${AR_URL}"><link rel="alternate" hreflang="x-default" href="${EN_URL}"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="alternate icon" href="/assets/favicon.png"><link rel="stylesheet" href="/style.css?v=8"><meta name="geo.region" content="AE-DU"><meta name="geo.placename" content="Al Barari, Dubai"><meta name="geo.position" content="25.0972;55.3175"><meta name="ICBM" content="25.0972, 55.3175"><meta property="og:type" content="article"><meta property="og:site_name" content="NASAQ | نسق"><meta property="og:locale" content="en_AE"><meta property="og:locale:alternate" content="ar_AE"><meta property="og:title" content="Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai | Full Built Execution | NASAQ"><meta property="og:description" content="Private Al Barari, Dubai luxury modern villa case study: NASAQ executed all interior fit-out services alongside the main contractor — wall cladding, complete architectural lighting, curved gypsum ceilings, and full interior painting (everything except loose furniture)."><meta property="og:url" content="${EN_URL}"><meta property="og:image" content="${HERO_ABS}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai | Full Built Execution | NASAQ"><meta name="twitter:description" content="Private Al Barari, Dubai luxury modern villa case study: 100% of the built interior fit-out executed by NASAQ alongside the main construction contractor."><meta name="twitter:image" content="${HERO_ABS}"><script type="application/ld+json">
${buildEnSchema()}
</script><script src="/app.js?v=2" defer></script></head><body><a class="skip" href="#main">Skip to content</a><header><a class="brand" href="/" aria-label="NASAQ home"><img src="/assets/logo.svg" alt="NASAQ نسق approved logo" width="500" height="500"></a><nav aria-label="Main navigation"><a href="/services/">Services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights</a><a href="/about/">About</a><a href="/contact/">Contact</a></nav><a class="lang-switch" href="/ar/insights/${SLUG}/" aria-label="النسخة العربية">العربية</a><a class="navcta" href="https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20saw%20your%20Al%20Barari%20Dubai%20modern%20villa%20fit-out%20case%20study%20and%20would%20like%20to%20discuss%20a%20project.">Discuss your project</a><button id="menu" aria-label="Open navigation" aria-expanded="false">Menu</button></header><main id="main"><div class="breadcrumbs"><a href="/">Home</a> / <a href="/insights/">Insights</a> / <span>Al Barari, Dubai Luxury Modern Villa Fit-Out</span></div><article class="article-container"><div class="article-header"><span class="article-badge">Al Barari, Dubai · Ultra-Luxury Modern Villa · Full Built Fit-Out Execution</span><h1>Ultra-Luxury Modern Villa Fit-Out in Al Barari, Dubai: Full Built Architectural Execution</h1><div class="article-meta-row"><span>By NASAQ Engineering &amp; Site Execution Team</span><span>•</span><span>8 min read</span><span>•</span><span>Al Barari, Dubai</span><span>•</span><span>Published Dec 2026</span></div></div><img class="article-featured-img" src="${HERO_IMG}" alt="Completed double-height modern luxury living room in Al Barari Dubai featuring curved fluted wood wall cladding around the elevator core, full-height fluted TV wall, mezzanine void, and sculpted gypsum ceiling" width="900" height="1200" style="max-height:580px;object-fit:cover;" loading="eager"><p class="nasaq-hero-caption" style="font-size:13px;color:#62635d;margin:-18px 0 24px 0;line-height:1.55;"><strong>Completed Site Photo — Private Residence, Al Barari, Dubai:</strong> Double-height living hall showcasing all interior finishing trades executed by NASAQ alongside the main construction contractor — <strong>wall cladding, complete architectural lighting, curved gypsum works, and full interior painting (everything except loose furniture)</strong>.</p><div class="article-content">

      <!-- Executive Project Summary Card -->
      <div class="callout" style="background:#222321;color:#fff;border-color:var(--bronze);margin-bottom:35px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;border-bottom:1px solid #383a34;padding-bottom:12px;">
          <strong style="color:var(--bronze);font-size:18px;">VIP PROJECT DOSSIER · PRIVATE RESIDENCE, AL BARARI, DUBAI</strong>
          <span style="background:var(--bronze);color:#181918;font-size:12px;font-weight:700;padding:3px 10px;border-radius:2px;letter-spacing:0.5px;">COMPLETED · CLIENT PRIVACY PROTECTED</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;font-size:14px;color:#d8d9d0;">
          <div><strong style="color:#fff;">Location:</strong> Al Barari, Dubai, UAE</div>
          <div><strong style="color:#fff;">Architectural Style:</strong> Ultra-Luxury Contemporary / Soft-Curve Minimalism</div>
          <div><strong style="color:#fff;">Contract Structure:</strong> Specialist Fit-Out Execution Alongside Main Construction Contractor</div>
          <div><strong style="color:#fff;">Discretion Policy:</strong> Private Residence (Homeowner &amp; Main Contractor Identities Confidential)</div>
          <div><strong style="color:#fff;">Exact Built Scope:</strong> All interior fit-out services executed on site — <strong>Wall Cladding, Architectural Lighting, Gypsum Works &amp; Full Interior Painting</strong> (everything visible except loose furniture): double-height fluted &amp; curved MDF/wood cladding, concealed doors, sculpted curved gypsum ceilings, oval dark-mirror recesses, black shadow-gap channels, recessed &amp; concealed LED lighting, chandelier bracing, poolside bar build, backlit stone TV lounge &amp; Level-5 painting</div>
          <div><strong style="color:#fff;">Execution Team:</strong> NASAQ team — 11 years experience under Ossama Tbili&#39;s lead · Registered Abu Dhabi Government supplier (ADGPG Supplier No. 208229)</div>
        </div>
      </div>

      <p class="article-lead">In Dubai’s ultra-prime villa communities such as <strong>Al Barari</strong>, luxury is judged by what happens where every finishing trade meets: a curved fluted timber elevation wrapping a double-height elevator core without a single open miter, a razor-thin black shadow gap bending seamlessly around a sculpted gypsum ceiling bulkhead, warm architectural lighting washing across honed stone and curved arches, and flawlessly smooth painted plaster under direct poolside daylight. On this private residence in Al Barari, NASAQ partnered alongside the main construction contractor to execute <strong>all interior fit-out services — wall cladding, complete architectural lighting, curved gypsum works, and full interior painting — everything except loose furniture</strong>.</p>

      <p>NASAQ’s positioning is clear: <strong>full fit-out execution — specialists in classical and art works</strong>. While many Abu Dhabi and Dubai clients first discover NASAQ through our hand-carved Moroccan gypsum columns and classical majlises, this Al Barari villa proves the exact same in-house site craftsmanship applied to <strong>ultra-modern architectural luxury</strong> — executing approved drawings, 3D designs, and BOQ details with millimeter laser discipline from bare structure to spotless handover.</p>

      <h2>1. Double-Height Fluted &amp; Curved MDF / Wood Wall Cladding &amp; Concealed Corridor Doors</h2>
      <p>Modern double-height living spaces magnify every millimeter of installation tolerance. Across the main reception hall, mezzanine gallery, elevator core, and adjoining corridor, NASAQ fabricated and installed full-height <a href="/services/mdf-hdf-wall-cladding/" style="color:#764d20;font-weight:600;text-decoration:underline;">MDF and architectural wood wall cladding</a> combining crisp vertical fluting, smooth curved-radius corners, shadow-divided upper mezzanine panels, and concealed-hinge flush doors that vanish cleanly into the wood elevation:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin:24px 0 34px;">
        <div>
          <img src="${IMG_BASE}/al-barari-double-height-fluted-wood-tv-wall.jpg" alt="Double-height fluted wood and MDF TV feature wall with curved outer edges, floating marble console, and upper mezzanine wood panelling in Al Barari Dubai" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>Double-Height Fluted TV Feature Wall:</strong> Continuous full-height vertical fluted MDF/wood panelling with radiused corners, concealed TV cabling, floating console alignment, and upper mezzanine flat-panel wood cladding.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-curved-mdf-wall-cladding-corridor-doors.jpg" alt="Curved-radius smooth MDF wood wall cladding wrapping corridor columns with concealed flush doors and vertical curved metallic reveal in Al Barari Dubai" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>Curved Corridor Cladding &amp; Flush Doors:</strong> Smooth curved-radius wood wall cladding wrapping structural corners alongside recessed flush doors, a vertical concave metallic niche, and continuous black ceiling shadow gaps.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-double-height-chandelier-mezzanine-panelling.jpg" alt="Upward architectural view of double-height gypsum ceiling void, dark-mirror circular chandelier recess, perimeter shadow gaps, and mezzanine wood wall cladding in Al Barari Dubai" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>Double-Height Void &amp; Mezzanine Elevation:</strong> Structural bracing and circular dark-mirror recess for the cascading double-height chandelier, framed by recessed pinhole downlights, crisp shadow gaps, and shadow-jointed mezzanine cladding.</p>
        </div>
      </div>

      <h2>2. Sculpted Curved Gypsum Ceilings, Oval Dark-Mirror Recesses &amp; Continuous Shadow Gaps</h2>
      <p>Unlike conventional flat plasterboard ceilings with sharp right angles, the architectural language of this Al Barari mansion revolves around <strong>soft curved plaster radii paired with razor-sharp recessed black shadow-gap channels</strong>. NASAQ’s <a href="/services/false-ceilings/" style="color:#764d20;font-weight:600;text-decoration:underline;">false ceiling</a> and <a href="/services/gypsum-board-works/" style="color:#764d20;font-weight:600;text-decoration:underline;">gypsum board execution teams</a> formed multi-level curved bulkheads, elliptical ceiling coves inset with dark tinted mirror panels, trimless pinhole downlight grids, and concealed linear AC slots aligned across the open-plan living, dining, and poolside transitions:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;margin:24px 0 34px;">
        <div>
          <img src="${IMG_BASE}/al-barari-oval-recessed-gypsum-ceiling-chandelier.jpg" alt="Sculpted oval curved gypsum ceiling recess with dark mirror inset, glass chandelier, and crisp black perimeter shadow gap over dining area in Al Barari Dubai" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>Dining Oval Ceiling Recess &amp; Dark Mirror:</strong> Seamless curved gypsum sweep transitioning into a deep oval dark-mirror ceiling cavity with load-braced glass chandelier suspension and fine perimeter black shadow reveal.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-oval-ceiling-recess-shadow-gap-detail.jpg" alt="Close-up architectural detail of curved oval gypsum ceiling cavity, recessed trimless pinhole downlights, and continuous perimeter shadow gap channel" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>Precision Plaster &amp; Shadow-Gap Geometry:</strong> Grazing daylight across the curved gypsum soffit verifies Level-5 skimming smoothness, crisp curved black shadow-gap rails, and trimless recessed lighting apertures.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-curved-gypsum-ceiling-dining-pool.jpg" alt="Open-plan dining and poolside perspective showing curved stepped gypsum ceiling drop, continuous black shadow-gap channels, and oval dining ceiling in Al Barari Dubai" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>Open-Plan Living-to-Pool Ceiling Flow:</strong> Sculpted curved mezzanine drop bulkhead meeting the dining gallery ceiling cleanly along continuous recessed black lighting and shadow-gap tracks.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-curved-mezzanine-ceiling-backlit-panel.jpg" alt="Curved-corner gypsum mezzanine drop soffit with continuous black shadow gap channel and backlit dark feature wall panel in Al Barari Dubai" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>Curved Bulkhead &amp; Backlit Accent Wall:</strong> Tightly radiused curved-corner gypsum soffit tracing the perimeter shadow line directly beside a custom warm-backlit dark accent wall elevation.</p>
        </div>
      </div>

      <h2>3. Poolside Architectural Bar &amp; Backlit Stone-and-Fluted-Wood Private TV Lounge</h2>
      <p>Beyond the main double-height reception, NASAQ executed the bespoke architectural millwork, stone backdrops, concealed LED coves, and precision wall panelling across the villa’s entertainment and private living zones:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin:24px 0 34px;">
        <div>
          <img src="${IMG_BASE}/al-barari-poolside-bar-backlit-marble-fluted-counter.jpg" alt="Poolside luxury bar and pantry built by NASAQ in Al Barari Dubai with curved backlit marble and wood arched niche, floating glass shelves, fluted curved bar island, and curved shadow-gap ceiling" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>Poolside Bar &amp; Entertaining Pantry:</strong> Curved backlit marble backdrop nested inside a wood-clad arch with concealed warm LED cove, floating display shelving, matte cabinetry, a finely fluted curved bar counter with brushed metal trim, and a curved-corner shadow-gap ceiling overhead.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-private-lounge-stone-fluted-tv-wall.jpg" alt="Private modern TV lounge in Al Barari Dubai featuring large-format stone TV feature wall, warm backlit vertical fluted wood panelling, curved dark walnut corner column, and full-height matte wall panelling" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>Private TV Lounge Feature Elevation:</strong> Large-format honed stone/porcelain TV backdrop layered over warm backlit vertical fluted wood panelling, bordered by a curved dark-walnut architectural corner column and full-height matte vertical wall panelling with concealed perimeter grazing light.</p>
        </div>
      </div>

      <h2>4. Complete Architectural Lighting &amp; Level-5 Interior Painting Across Every Zone</h2>
      <p>Delivering an ultra-modern villa without visual clashes requires one accountable team managing <strong>gypsum, wall cladding, lighting, and painting together</strong> rather than splitting trades across disconnected subcontractors. At this Al Barari residence, NASAQ executed the complete architectural lighting integration and full interior painting package from bare plasterboard to final handover:</p>
      <ul style="padding-left:20px;font-size:15.5px;color:#333;line-height:1.85;margin-bottom:28px;">
        <li><strong>Complete Architectural Lighting Execution:</strong> Trimless recessed pinhole ceiling spotlights aligned to exact millimeter grids, continuous black linear shadow-gap lighting channels, concealed warm 2700K/3000K LED coves behind the poolside marble arch, dark hallway accent panel, and private lounge fluted panelling, plus slab-braced suspension and installation for both cascading double-height and sculpted glass dining chandeliers.</li>
        <li><strong>Full Interior Painting &amp; Level-5 Surface Finishing:</strong> Fiberglass mesh joint reinforcement, multi-coat full-surface Level-5 plaster skimming across every curved ceiling soffit, oval recess, bulkhead, and corridor wall, alkali-resistant priming, and uniform sprayed matte architectural paint finishes verified under harsh grazing sunlight from the floor-to-ceiling pool glazing.</li>
      </ul>

      <h2>5. Full Trade Execution Matrix (Al Barari, Dubai Residence)</h2>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Trade / Interior Zone</th>
              <th>All Services Executed by NASAQ (Everything Except Loose Furniture)</th>
              <th>Technical Execution Focus</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Wall Cladding &amp; Concealed Doors</strong></td>
              <td>Double-height fluted &amp; curved MDF/wood TV wall, two-level curved elevator-core cladding, shadow-divided mezzanine panelling, curved corridor cladding &amp; concealed-hinge flush doors.</td>
              <td>Laser plumb alignment across two floor levels, seamless radiused wood corners, and hidden fixings.</td>
            </tr>
            <tr>
              <td><strong>Gypsum Works &amp; Curved Ceilings</strong></td>
              <td>Sculpted curved gypsum bulkheads, elliptical &amp; circular dark-mirror ceiling recesses, continuous curved-corner black shadow-gap channels, recessed curtain pockets &amp; partitions.</td>
              <td>Heavy-gauge galvanized framing, rigid radius templates, and slab-anchored heavy chandelier bracing.</td>
            </tr>
            <tr>
              <td><strong>Architectural Lighting &amp; Concealed LEDs</strong></td>
              <td>Trimless recessed pinhole spotlights, linear shadow-gap tracks, warm backlit LED coves (bar arch, hallway accent wall, fluted TV lounge, ceiling perimeters) &amp; chandelier integration.</td>
              <td>Concealed wiring conduits, accessible hidden LED driver points, and glare-free beam calibration.</td>
            </tr>
            <tr>
              <td><strong>Full Interior Painting &amp; Finishing</strong></td>
              <td>Multi-coat Level-5 plaster skimming, primer sealing, and smooth sprayed matte interior painting across all curved ceilings, walls, shadow reveals, and architectural transitions.</td>
              <td>Zero seam shadows or roller texture under direct natural light from full-height poolside glazing.</td>
            </tr>
            <tr>
              <td><strong>Poolside Bar &amp; Private Stone TV Lounge</strong></td>
              <td>Curved-arch backlit marble &amp; wood bar wall, floating shelves, fluted curved bar island, large-format stone/porcelain lounge TV wall, backlit fluted wood base &amp; curved walnut corner column.</td>
              <td>Tight trade coordination combining joinery, stone, concealed cabling, LED lighting, and paint finishes.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout" style="margin-top:34px;">
        <h4>Partnering With Main Contractors, Architects &amp; VIP Villa Owners</h4>
        <p style="margin-bottom:10px;">On large private mansions in Al Barari, Palm Jumeirah, Emirates Hills, Dubai Hills, Saadiyat Island, and Al Bateen, finishing quality depends on specialist crews who respect structural sequences, MEP rough-ins, and zero-damage site protection. NASAQ works directly for homeowners as well as alongside main construction contractors and architectural consultants — executing approved drawings, 3D designs, BOQs, or reference photos to clean handover. (Clients or main contractors arrange building access and required permits while NASAQ focuses on physical site execution.)</p>
        <p style="margin:0;font-size:14px;color:#454640;"><strong>Written Warranty Standard:</strong> Moroccan-style decorative work warranted for over 50 years. Gypsum board work warranted 5–15 years depending on material quality selected (standard 5–10 years, premium 10–15 years). Exact warranty terms confirmed in writing per project.</p>
      </div>

      <section class="section pale" style="margin-top:46px;padding:35px;border-radius:4px;" id="faq">
        <h3 style="font-size:24px;margin-bottom:24px;color:#181918;">Frequently Asked Questions — Luxury Modern Villa Fit-Out in Dubai &amp; Abu Dhabi</h3>
        <div style="display:flex;flex-direction:column;gap:20px;">
          ${EN_FAQS.map((item) => `<article class="faq-card"><h4>${item.q}</h4><p>${item.a}</p></article>`).join('\n          ')}
        </div>
      </section>

      <!-- CTA Box -->
      <div class="callout" style="margin-top:46px;background:#222321;color:#fff;border-color:var(--bronze);">
        <h4 style="color:var(--bronze);font-size:18px;">Planning a Luxury Modern, Neoclassical, or Classical Villa Fit-Out in Dubai or Abu Dhabi?</h4>
        <p style="color:#d8d9d0;margin-top:6px;line-height:1.7;">Whether you are a private villa owner, architectural studio, family-office engineer, or main construction contractor seeking an in-house specialist execution team for double-height MDF/wood cladding, curved shadow-gap gypsum ceilings, or complete interior fit-out — share your approved 3D designs, CAD drawings, or BOQ for an itemized quotation within 24–48 hours.</p>
        <div style="margin-top:20px;display:flex;gap:14px;flex-wrap:wrap;">
          <a class="button" href="/contact/?service=villa-fit-out">Request an itemized quotation</a>
          <a class="button" href="/services/mdf-hdf-wall-cladding/" style="background:transparent;color:#fff;border-color:#c39a68;">Explore MDF &amp; HDF Wall Cladding</a>
          <a class="button" href="https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20saw%20your%20Al%20Barari%20Dubai%20modern%20villa%20fit-out%20case%20study%20and%20would%20like%20to%20request%20an%20itemized%20quotation." target="_blank" rel="noopener noreferrer" style="background:#fff;color:#151613;border-color:#fff;">WhatsApp +971 50 533 4861</a>
        </div>
      </div>

      <!-- Related Case Studies -->
      <div class="related-insights" style="margin-top:56px;border-top:1px solid #e2e3de;padding-top:38px;">
        <h3 style="font-size:24px;margin-bottom:24px;">More Verified Completed Villa Case Studies (Abu Dhabi &amp; Dubai)</h3>
        <div class="insights-grid">
          <a class="article-card" href="/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/">
            <img class="article-card-img" src="/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg" alt="Neoclassical Villa Fit-Out on Saadiyat Island SDE3 Abu Dhabi" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">Saadiyat Island SDE3 · Neoclassical · Completed</span>
              <h4>Neoclassical Villa Fit-Out on Saadiyat Island, Abu Dhabi</h4>
              <p>100% on-site handcrafted solid Moroccan gypsum columns, Corinthian capitals, dentil cornices &amp; double-height boiserie.</p>
            </div>
          </a>
          <a class="article-card" href="/insights/yas-island-noya-villa-fitout-yn7-case-study/">
            <img class="article-card-img" src="/assets/yas-noya-project/curved-ceiling-rosettes-ac-slots.jpg" alt="Modern Villa Fit-Out on Yas Island Noya YN7 Abu Dhabi" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">Yas Island YN7 · Modern · Completed</span>
              <h4>Modern Villa Fit-Out on Yas Island (Noya YN7), Abu Dhabi</h4>
              <p>Curved concentric gypsum ceilings, flush black linear AC slots, warm LED coves &amp; staircase boiserie built from engineer drawings.</p>
            </div>
          </a>
          <a class="article-card" href="/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/">
            <img class="article-card-img" src="/assets/al-bateen-palace/monumental-circular-dome-arched-windows.jpg" alt="Classical Palatial Villa Fit-Out in Al Bateen Abu Dhabi" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">Al Bateen · Classical · 2019 Handover</span>
              <h4>Classical Palatial Villa Fit-Out in Al Bateen, Abu Dhabi</h4>
              <p>Monumental hand-cast circular ceiling dome &amp; double-height foyer verified crack-free 7+ years after handover.</p>
            </div>
          </a>
        </div>
      </div>

    </div></article></main><footer><div><span class="wordmark">NASAQ <span lang="ar">نسق</span></span><p>Spaces in harmony.</p><p class="small">NASAQ Interior Design Implementation Works – L.L.C – S.P.C<br>Abu Dhabi, United Arab Emirates</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">Instagram · @nasaq.fitout</a><a href="https://www.linkedin.com/company/nasaq-fitout" target="_blank" rel="noopener noreferrer">LinkedIn · NASAQ</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">Google Maps · NASAQ Profile</a></div><div><a href="/services/">Our services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights &amp; Guides</a><a href="/about/">About NASAQ</a><a href="/contact/">Request an itemized quotation</a><p class="small">© 2026 NASAQ</p></div></footer><a class="floating" href="https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20saw%20your%20Al%20Barari%20Dubai%20modern%20villa%20fit-out%20case%20study%20and%20would%20like%20to%20request%20an%20itemized%20quotation." aria-label="Contact NASAQ on WhatsApp">WhatsApp</a></body></html>`;

const AR_HTML = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي | تشطيب معماري متكامل | نسق</title><meta name="description" content="دراسة حالة لفيلا مودرن فاخرة خاصة في البراري بدبي: نفّذت شركة نسق كافة خدمات الفيت آوت والتشطيب الداخلي بالتعاون مع المقاول الرئيسي — التكسيات الجدارية، الإضاءة المعمارية، أعمال الجبس والأسقف المنحنية، والدهانات الكاملة (كل شيء باستثناء الأثاث المنفصل)."><meta name="theme-color" content="#181918"><link rel="canonical" href="${AR_URL}"><link rel="alternate" hreflang="ar" href="${AR_URL}"><link rel="alternate" hreflang="en" href="${EN_URL}"><link rel="alternate" hreflang="x-default" href="${EN_URL}"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="alternate icon" href="/assets/favicon.png"><link rel="stylesheet" href="/style.css?v=8"><meta name="geo.region" content="AE-DU"><meta name="geo.placename" content="البراري، دبي"><meta name="geo.position" content="25.0972;55.3175"><meta name="ICBM" content="25.0972, 55.3175"><meta property="og:type" content="article"><meta property="og:site_name" content="نسق | NASAQ"><meta property="og:locale" content="ar_AE"><meta property="og:locale:alternate" content="en_AE"><meta property="og:title" content="تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي | تشطيب معماري متكامل | نسق"><meta property="og:description" content="دراسة حالة لفيلا مودرن فاخرة خاصة في البراري بدبي: نفّذت شركة نسق كافة خدمات الفيت آوت والتشطيب الداخلي — التكسيات الجدارية، الإضاءة المعمارية، الجبس، والدهانات الكاملة (باستثناء الأثاث المنفصل)."><meta property="og:url" content="${AR_URL}"><meta property="og:image" content="${HERO_ABS}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي | تشطيب معماري متكامل | نسق"><meta name="twitter:description" content="دراسة حالة لفيلا مودرن فاخرة خاصة في البراري بدبي: نفّذت شركة نسق 100% من أعمال الفيت آوت المعماري المبني بالتعاون مع المقاول الرئيسي."><meta name="twitter:image" content="${HERO_ABS}"><script type="application/ld+json">
${buildArSchema()}
</script><script src="/app.js?v=2" defer></script></head><body><a class="skip" href="#main">تخطي إلى المحتوى</a><header><a class="brand" href="/ar/" aria-label="الرئيسية نسق"><img src="/assets/logo.svg" alt="شعار شركة نسق لتنفيذ التصميم الداخلي والديكور" width="500" height="500"></a><nav aria-label="التنقل الرئيسي"><a href="/ar/services/">الخدمات</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات</a><a href="/ar/about/">من نحن</a><a href="/ar/contact/">اتصل بنا</a></nav><a class="lang-switch" href="/insights/${SLUG}/" aria-label="English Version">English</a><a class="navcta" href="https://wa.me/971505334861?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%81%D8%B1%D9%8A%D9%82%20%D9%86%D8%B3%D9%82%D8%8C%20%D8%B4%D8%A7%D9%87%D8%AF%D8%AA%20%D9%85%D8%B4%D8%B1%D9%88%D8%B9%20%D9%81%D9%8A%D9%84%D8%A7%20%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D8%B1%D9%8A%20%D9%81%D9%8A%20%D8%AF%D8%A8%D9%8A%20%D9%88%D8%A3%D9%88%D8%AF%20%D9%85%D9%86%D8%A7%D9%82%D8%B4%D8%A9%20%D9%85%D8%B4%D8%B1%D9%88%D8%B9.">طلب استشارة</a><button id="menu" aria-label="افتح القائمة" aria-expanded="false">القائمة</button></header><main id="main"><div class="breadcrumbs"><a href="/ar/">الرئيسية</a> / <a href="/ar/insights/">المقالات وقصص النجاح</a> / <span>فيلا مودرن فاخرة في البراري، دبي</span></div><article class="article-container"><div class="article-header"><span class="article-badge">البراري، دبي · فيلا مودرن فاخرة · تنفيذ فيت آوت معماري متكامل</span><h1>تنفيذ فيت آوت فيلا مودرن فاخرة في البراري، دبي: تشطيب معماري متكامل بالتعاون مع المقاول الرئيسي</h1><div class="article-meta-row"><span>إعداد فريق الهندسة والتنفيذ في نسق</span><span>•</span><span>قراءة 8 دقائق</span><span>•</span><span>البراري، دبي</span><span>•</span><span>نُشر ديسمبر 2026</span></div></div><img class="article-featured-img" src="${HERO_IMG}" alt="صورة حقيقية لصالة معيشة مودرن فاخرة مزدوجة الارتفاع في البراري بدبي بتكسيات خشبية وMDF مضلعة ومنحنية تحيط ببئر المصعد وجدار تلفاز كامل الارتفاع وأسقف جبسية منحنية" width="900" height="1200" style="max-height:580px;object-fit:cover;" loading="eager"><p class="nasaq-hero-caption" style="font-size:13px;color:#62635d;margin:-18px 0 24px 0;line-height:1.55;"><strong>صورة حقيقية بعد التسليم — فيلا خاصة في البراري، دبي:</strong> صالة استقبال مزدوجة الارتفاع توثّق تنفيذ شركة نسق لكافة أعمال الفيت آوت والتشطيب الداخلي بالتعاون مع المقاول الرئيسي — <strong>التكسيات الجدارية، الإضاءة المعمارية والإنارة المخفية، أعمال الجبس والأسقف المنحنية، والدهانات الكاملة (كل شيء باستثناء الأثاث المنفصل)</strong>.</p><div class="article-content">

      <!-- بطاقة ملخص المشروع -->
      <div class="callout" style="background:#222321;color:#fff;border-color:var(--bronze);margin-bottom:35px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;border-bottom:1px solid #383a34;padding-bottom:12px;">
          <strong style="color:var(--bronze);font-size:18px;">ملف مشروع خاص (VIP) · فيلا سكنية في البراري، دبي</strong>
          <span style="background:var(--bronze);color:#181918;font-size:12px;font-weight:700;padding:3px 10px;border-radius:2px;letter-spacing:0.5px;">مكتمل ومسلّم · خصوصية المالك محفوظة</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;font-size:14px;color:#d8d9d0;">
          <div><strong style="color:#fff;">الموقع:</strong> البراري، دبي، دولة الإمارات العربية المتحدة</div>
          <div><strong style="color:#fff;">الطراز المعماري:</strong> مودرن فائق الفخامة بمنحنيات معمارية ناعمة</div>
          <div><strong style="color:#fff;">طبيعة التعاقد:</strong> تنفيذ فيت آوت تخصصي بالتعاون مع المقاول الرئيسي</div>
          <div><strong style="color:#fff;">سياسة الخصوصية:</strong> مسكن خاص (هوية المالك والمقاول الرئيسي محفوظة بالسرية التامة)</div>
          <div><strong style="color:#fff;">نطاق التنفيذ الدقيق:</strong> تنفيذ كافة خدمات الفيت آوت الداخلي في الموقع — <strong>التكسيات الجدارية، الإضاءة المعمارية، أعمال الجبس، والدهانات الكاملة</strong> (كل ما يظهر في الصور باستثناء الأثاث المنفصل): تكسيات MDF وخشب مضلع ومنحني مزدوج الارتفاع، أبواب مخفية، أسقف جبسية منحنية وتجاويف بيضاوية بمرايا داكنة، قنوات ظل سوداء، إنارات غاطسة ومخفية وتدعيم الثريات، بار المسبح، جدار التلفاز الحجري ودهانات Level-5</div>
          <div><strong style="color:#fff;">فريق التنفيذ:</strong> فريق نسق — خبرة 11 عاماً بقيادة أسامة التبيلي · مورّد مسجّل لدى حكومة أبوظبي (رقم المورّد في منصة ADGPG: 208229)</div>
        </div>
      </div>

      <p class="article-lead">في أرقى مجتمعات الفلل الفاخرة بدبي مثل <strong>البراري (Al Barari)</strong>، تُقاس الفخامة الحقيقية بتكامل كافة بنود التشطيب: تكسية خشبية مضلعة ومنحنية تلتف حول بئر مصعد بارتفاع طابقين دون أي فجوة، قناة ظل سوداء دقيقة (Shadow Gap) تنعطف حول سقف جبسي منحني، إنارة معمارية دافئة تبرز تفاصيل الحجر والأقواس، ودهانات مصقولة بمستوى Level-5 خالية من أي تموّج تحت ضوء النهار المباشر. في هذه الفيلا الخاصة بالبراري، عملت شركة نسق مع المقاول الرئيسي لتنفيذ <strong>كافة خدمات الفيت آوت الداخلي — التكسيات الجدارية، الإضاءة والإنارة المعمارية، أعمال الجبس، والدهانات الكاملة — كل شيء باستثناء الأثاث المنفصل</strong>.</p>

      <p>تقوم هوية شركة نسق على مبدأ واضح: <strong>تنفيذ فيت آوت متكامل — متخصصون في الأعمال الكلاسيكية والفنية</strong>. وإلى جانب تميّزنا المعروف في النحت اليدوي للجبس المغربي والمجالس الكلاسيكية والنيوكلاسيك، يثبت مشروع البراري في دبي تطبيق الانضباط الميداني ذاته على <strong>العمارة المودرن الفائقة</strong> — بتحويل المخططات المعتمدة وتصاميم 3D وجداول الكميات إلى واقع مبني بدقة الليزر حتى التسليم النهائي.</p>

      <h2>1. تكسيات MDF وخشب مضلع ومنحني بارتفاع مزدوج مع أبواب مخفية</h2>
      <p>تُضاعف المساحات ذات الارتفاع المزدوج حساسية أي تفاوت في التركيب. عبر صالة الاستقبال الرئيسية والميزانين وبئر المصعد والممر الجانبي، نفّذت نسق <a href="/ar/services/mdf-hdf-wall-cladding/" style="color:#764d20;font-weight:600;text-decoration:underline;">تكسيات جدارية داخلية MDF وخشب طبيعي</a> تجمع بين الشرائح الطولية المضلعة (Fluted Panels) والحواف المنحنية الناعمة وألواح الميزانين المقسّمة بفواصل ظل، مع دمج أبواب مخفية بمفصلات غاطسة تذوب بالكامل داخل امتداد الجدار:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;margin:24px 0 34px;">
        <div>
          <img src="${IMG_BASE}/al-barari-double-height-fluted-wood-tv-wall.jpg" alt="جدار تلفاز بارتفاع مزدوج بتكسية خشبية وMDF مضلعة وحواف منحنية مع تكسيات الميزانين في البراري دبي" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>جدار التلفاز المضلع بارتفاع مزدوج:</strong> تكسية خشبية وMDF مضلعة متصلة بحواف خارجية منحنية مع إخفاء كامل لكابلات التلفاز ومحاذاة الكونسول المعلق وتكسيات الميزانين العلوية.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-curved-mdf-wall-cladding-corridor-doors.jpg" alt="تكسيات جدارية MDF منحنية الزوايا تلتف حول أعمدة الممر مع أبواب مخفية وتجويف معدني مقوس في البراري دبي" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>تكسيات الممرات المنحنية والأبواب المخفية:</strong> تكسية خشبية ملساء تلتف بانحناء دقيق حول الأعمدة مع أبواب مخفية بمحاذاة السطح وتجويف رأسي مقعّر وقنوات ظل سوداء متصلة.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-double-height-chandelier-mezzanine-panelling.jpg" alt="لقطة معمارية صاعدة لفراغ السقف مزدوج الارتفاع وتجويف الثريا الدائري بمرآة داكنة وتكسيات الميزانين الخشبية في البراري دبي" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>فراغ الارتفاع المزدوج وواجهة الميزانين:</strong> تدعيم إنشائي وتجويف دائري بمرآة داكنة للثريا المتدلية عبر الطابقين مع إنارات غاطسة وفواصل ظل دقيقة وتكسيات جدارية علوية.</p>
        </div>
      </div>

      <h2>2. أسقف جبسية منحنية وتجاويف بيضاوية بمرايا داكنة وقنوات ظل سوداء</h2>
      <p>بعيداً عن الأسقف التقليدية ذات الزوايا القائمة الحادة، تعتمد هوية هذه الفيلا في البراري على <strong>الانحناءات الجبسية المصقولة مع قنوات الظل السوداء الدقيقة (Shadow Gaps)</strong>. نفّذت فرق <a href="/ar/services/false-ceilings/" style="color:#764d20;font-weight:600;text-decoration:underline;">الأسقف المستعارة</a> و<a href="/ar/services/gypsum-board-works/" style="color:#764d20;font-weight:600;text-decoration:underline;">أعمال الجبس بورد</a> في نسق سقوطات جبسية منحنية، وتجاويف بيضاوية غاطسة بمرايا داكنة، وإنارات غاطسة بلا إطار (Trimless Pinhole)، وتجاويف مخفية للستائر ومخارج التكييف عبر المساحات المفتوحة المطلة على المسبح:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;margin:24px 0 34px;">
        <div>
          <img src="${IMG_BASE}/al-barari-oval-recessed-gypsum-ceiling-chandelier.jpg" alt="تجويف سقف جبسي بيضاوي منحني بمرآة داكنة وثريا زجاجية فنية وقناة ظل سوداء فوق صالة الطعام في البراري دبي" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>تجويف سقف صالة الطعام البيضاوي:</strong> انحناء جبسي ناعم يفضي إلى تجويف بيضاوي بمرآة داكنة مع تدعيم مخفي للثريا الزجاجية وقناة ظل سوداء محيطية.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-oval-ceiling-recess-shadow-gap-detail.jpg" alt="تفصيل قريب لانحناء تجويف السقف الجبسي البيضاوي والإنارات الغاطسة وقناة الظل السوداء المتصلة" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>دقة المعجون والانحناءات وقنوات الظل:</strong> يُظهر الضوء الطبيعي المباشر نعومة معجون Level-5 وانسيابية انحناء السقف مع قنوات الظل السوداء وفتحات الإنارة الدقيقة.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-curved-gypsum-ceiling-dining-pool.jpg" alt="منظور مفتوح لصالة الطعام والمسبح يوضح سقوط السقف الجبسي المنحني وقنوات الظل السوداء والتجويف البيضاوي في البراري دبي" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>ترابط الأسقف بين الصالة والمسبح:</strong> التقاء السقوط الجبسي المنحني للميزانين مع سقف صالة الطعام عبر مسارات متصلة للإنارة وقنوات الظل السوداء.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-curved-mezzanine-ceiling-backlit-panel.jpg" alt="سقوط سقف جبسي بزاوية منحنية وقناة ظل سوداء متصلة بجوار جدار ديكوري داكن بإضاءة خلفية مخفية في البراري دبي" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>سقوط الميزانين المنحني والجدار المضاء:</strong> انعطاف دقيق لقناة الظل السوداء حول سقوط السقف المنحني بمحاذاة جدار ديكوري داكن مضاء بإنارة LED مخفية دافئة.</p>
        </div>
      </div>

      <h2>3. البار المطل على المسبح وصالة التلفاز الخاصة بالحجر والخشب المضلع</h2>
      <p>لم يقتصر التنفيذ على الصالة الرئيسية؛ بل شمل البناء المعماري للبار المطل على المسبح وصالة المعيشة الخاصة بما يتضمنه من تكسيات حجرية وخشبية مضلعة، وتجاويف إنارة LED مخفية، وأعمدة زاوية منحنية:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin:24px 0 34px;">
        <div>
          <img src="${IMG_BASE}/al-barari-poolside-bar-backlit-marble-fluted-counter.jpg" alt="بار وبانتري مطل على المسبح من تنفيذ نسق في البراري دبي بتجويف رخامي وخشبي مقوس مضاء ورفوف عائمة وكاونتر بار مضلع منحني" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>البار المطل على المسبح:</strong> خلفية رخامية مقوسة داخل إطار خشبي مضاء بإنارة LED دافئة مخفية مع رفوف عرض عائمة، خزائن مطفية، وكاونتر بار منحني بتكسية مضلعة دقيقة وحافة معدنية، أسفل سقف بقناة ظل منحنية.</p>
        </div>
        <div>
          <img src="${IMG_BASE}/al-barari-private-lounge-stone-fluted-tv-wall.jpg" alt="صالة تلفاز خاصة مودرن في البراري دبي بجدار حجر وبورسلان كبير الحجم وقاعدة خشب مضلع مضاءة وعمود زاوية جوزي منحني وتكسيات جدارية مطفية" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>صالة التلفاز الخاصة:</strong> جدار تلفاز بألواح حجر وبورسلان كبيرة الحجم فوق تكسية خشب مضلع بإضاءة مخفية دافئة، يحدّه عمود زاوية منحني بلون الجوز الداكن وتكسيات جدارية مطفية بارتفاع كامل.</p>
        </div>
      </div>

      <h2>4. أعمال الإضاءة المعمارية الكاملة والدهانات الداخلية بمستوى Level-5</h2>
      <p>يتطلب الوصول إلى تشطيب مودرن فائق الدقة إدارة <strong>الجبس والتكسيات الجدارية والإضاءة والدهانات تحت فريق تنفيذ واحد مترابط</strong> لتفادي أي تعارض بين المقاولين. في فيلا البراري بدبي، نفّذت نسق حزمة الإضاءة المعمارية والدهانات الكاملة من الجبس الخام حتى التسليم النهائي:</p>
      <ul style="padding-right:20px;font-size:15.5px;color:#333;line-height:1.85;margin-bottom:28px;">
        <li><strong>تنفيذ الإضاءة والإنارة المعمارية الكاملة:</strong> تركيب السبوت لايت الغاطسة بلا إطار (Trimless Pinhole) بمحاذاة ليزرية دقيقة، قنوات الإنارة الخطية السوداء المدمجة، شرائط الـ LED الدافئة المخفية خلف قوس الرخام بالبار، وجدار الممر الداكن، وقاعدة التلفاز الخشبية المضلعة، وتجاويف الستائر، بالإضافة إلى التدعيم الإنشائي وتعليق الثريات المتدلية عبر الطابقين وفوق صالة الطعام.</li>
        <li><strong>أعمال الدهانات الكاملة وتشطيب Level-5:</strong> معالجة الفواصل بشريط الفايبر جلاس، وتطبيق عدة طبقات من معجون التسوية الكامل (Level-5) والصنفرة الدقيقة لجميع الأسقف الجبسية المنحنية والتجاويف البيضاوية والجدران والممرات، مع الأساس المقاوم للقلويات ودهان الرش المطفي المتجانس المفحوص تحت إضاءة الشمس الطبيعية القادمة من واجهات المسبح الزجاجية.</li>
      </ul>

      <h2>5. مصفوفة كافة الخدمات المنفذة في الموقع (فيلا البراري، دبي)</h2>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>بند الخدمة / المنطقة</th>
              <th>كافة الأعمال المنفذة من شركة نسق (كل شيء باستثناء الأثاث المنفصل)</th>
              <th>معيار الدقة الميدانية</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>التكسيات الجدارية والأبواب المخفية</strong></td>
              <td>جدار تلفاز MDF وخشب مضلع ومنحني بارتفاع مزدوج، تكسية بئر المصعد لطابقين، ألواح الميزانين، تكسيات الممرات المنحنية والأبواب المخفية بمفصلات غاطسة.</td>
              <td>استقامة ليزرية عبر طابقين، زوايا خشبية منحنية بلا وصلات مكشوفة، وتثبيت مخفي بالكامل.</td>
            </tr>
            <tr>
              <td><strong>أعمال الجبس والأسقف المنحنية</strong></td>
              <td>سقوطات جبسية منحنية، تجاويف سقف دائرية وبيضاوية بمرايا داكنة، قنوات ظل سوداء منحنية الزوايا (Shadow Gaps)، وتجاويف ستائر وقواطع جبسية.</td>
              <td>هياكل مجلفنة ثقيلة، قوالب انحناء محكمة، وتدعيم فولاذي للثريات الثقيلة بالسقف الخرساني.</td>
            </tr>
            <tr>
              <td><strong>الإضاءة المعمارية والإنارة المخفية</strong></td>
              <td>سبوت لايت غاطسة بلا إطار، مسارات خطية، إنارة LED دافئة مخفية (قوس البار، جدار الممر، صالة التلفاز المضلعة، ومحيط الأسقف) وتركيب الثريات.</td>
              <td>إخفاء كامل للتمديدات، منافذ صيانة مخفية لمحولات الـ LED، وتوزيع ضوئي مريح خالٍ من الوهج.</td>
            </tr>
            <tr>
              <td><strong>الدهانات الداخلية الكاملة (Level-5)</strong></td>
              <td>معجون تسوية كامل متعدد الطبقات، عزل بالأساس، ودهان داخلي مطفي بالرش لجميع الأسقف المنحنية والجدران وقنوات الظل والممرات.</td>
              <td>سطح متجانس بلا أي آثار وصلات أو تموّجات تحت الإضاءة الطبيعية المباشرة من واجهات المسبح.</td>
            </tr>
            <tr>
              <td><strong>بار المسبح وصالة التلفاز الحجرية</strong></td>
              <td>تجويف رخامي وخشبي مقوس مضاء، رفوف عائمة، جزيرة بار منحنية مضلعة، جدار تلفاز حجري كبير الحجم، شرائح خشب مضلع مضاءة وعمود زاوية جوزي منحني.</td>
              <td>تكامل هندسي دقيق بين النجارة والرخام والتمديدات المخفية والإضاءة والدهانات النهائية.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout" style="margin-top:34px;">
        <h4>شراكة تنفيذية موثوقة مع المقاولين الرئيسيين ومكاتب التصميم وملاك الفلل الفاخرة</h4>
        <p style="margin-bottom:10px;">في الفلل والقصور الفاخرة بمناطق البراري ونخلة جميرا وتلال الإمارات ودبي هيلز وجزيرة السعديات والبطين، تتوقف جودة التسليم على فرق تنفيذ داخلية تحترم تسلسل الأعمال الميكانيكية (MEP) وتحافظ على حماية الموقع بالكامل. تعمل نسق بالتعاقد المباشر مع الملاك وكذلك كشريك تنفيذ تخصصي مع المقاولين الرئيسيين والاستشاريين لتنفيذ المخططات المعتمدة وتصاميم 3D وجداول الكميات حتى التسليم النهائي. (يتولى المالك أو المقاول الرئيسي ترتيب تصاريح الدخول والموافقات اللازمة بينما تركز نسق على التنفيذ الميداني.)</p>
        <p style="margin:0;font-size:14px;color:#454640;"><strong>الضمان المكتوب:</strong> الأعمال الديكورية بالطراز المغربي مكفولة لأكثر من 50 عاماً. أعمال الجبس بورد مكفولة لمدة 5 إلى 15 عاماً حسب جودة المواد المختارة (القياسية 5–10 أعوام، الممتازة 10–15 عاماً). تُؤكَّد شروط الضمان الدقيقة كتابياً لكل مشروع.</p>
      </div>

      <section class="section pale" style="margin-top:46px;padding:35px;border-radius:4px;" id="faq">
        <h3 style="font-size:24px;margin-bottom:24px;color:#181918;">الأسئلة الشائعة — تنفيذ فيت آوت الفلل المودرن الفاخرة في دبي وأبوظبي</h3>
        <div style="display:flex;flex-direction:column;gap:20px;">
          ${AR_FAQS.map((item) => `<article class="faq-card"><h4>${item.q}</h4><p>${item.a}</p></article>`).join('\n          ')}
        </div>
      </section>

      <!-- صندوق التواصل -->
      <div class="callout" style="margin-top:46px;background:#222321;color:#fff;border-color:var(--bronze);">
        <h4 style="color:var(--bronze);font-size:18px;">تخطط لتنفيذ فيلا مودرن أو نيوكلاسيك أو كلاسيك فاخرة في دبي أو أبوظبي؟</h4>
        <p style="color:#d8d9d0;margin-top:6px;line-height:1.7;">سواء كنت مالك فيلا خاصة، أو مكتب تصميم معماري، أو مقاولاً رئيسياً تبحث عن فريق تنفيذ داخلي لتكسيات الـ MDF والخشب مزدوجة الارتفاع، والأسقف الجبسية المنحنية بقنوات الظل، وأعمال الفيت آوت المتكاملة — أرسل لنا تصاميم 3D المعتمدة أو المخططات أو جدول الكميات (BOQ) لنصدر لك عرض أسعار تفصيلياً خلال 24–48 ساعة.</p>
        <div style="margin-top:20px;display:flex;gap:14px;flex-wrap:wrap;">
          <a class="button" href="/ar/contact/?service=villa-fit-out">طلب عرض أسعار تفصيلي</a>
          <a class="button" href="/ar/services/mdf-hdf-wall-cladding/" style="background:transparent;color:#fff;border-color:#c39a68;">استعرض خدمة تكسيات MDF وHDF</a>
          <a class="button" href="https://wa.me/971505334861?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%81%D8%B1%D9%8A%D9%82%20%D9%86%D8%B3%D9%82%D8%8C%20%D8%B4%D8%A7%D9%87%D8%AF%D8%AA%20%D9%85%D8%B4%D8%B1%D9%88%D8%B9%20%D9%81%D9%8A%D9%84%D8%A7%20%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D8%B1%D9%8A%20%D9%81%D9%8A%20%D8%AF%D8%A8%D9%8A%20%D9%88%D8%A3%D9%88%D8%AF%20%D8%B7%D9%84%D8%A8%20%D8%B9%D8%B1%D8%B6%20%D8%B3%D8%B9%D8%B1%20%D8%AA%D9%81%D8%B5%D9%8A%D9%84%D9%8A." target="_blank" rel="noopener noreferrer" style="background:#fff;color:#151613;border-color:#fff;">واتساب 0505334861 971+</a>
        </div>
      </div>

      <!-- مشاريع ذات صلة -->
      <div class="related-insights" style="margin-top:56px;border-top:1px solid #e2e3de;padding-top:38px;">
        <h3 style="font-size:24px;margin-bottom:24px;">مشاريع فلل منفذة وموثقة في أبوظبي ودبي</h3>
        <div class="insights-grid">
          <a class="article-card" href="/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/">
            <img class="article-card-img" src="/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg" alt="تشطيب فيلا نيوكلاسيك في جزيرة السعديات SDE3 أبوظبي" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">جزيرة السعديات SDE3 · نيوكلاسيك · مكتمل</span>
              <h4>تشطيب فيلا نيوكلاسيك في جزيرة السعديات، أبوظبي</h4>
              <p>صب ونحت يدوي 100% بالجبس المغربي المصمت، أعمدة رومانية مخددة وتيجان كورنثية وكرانيش مسننة.</p>
            </div>
          </a>
          <a class="article-card" href="/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/">
            <img class="article-card-img" src="/assets/yas-noya-project/curved-ceiling-rosettes-ac-slots.jpg" alt="تشطيب فيلا حديثة في جزيرة ياس نويا YN7 أبوظبي" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">جزيرة ياس YN7 · مودرن · مكتمل</span>
              <h4>تشطيب فيلا حديثة في جزيرة ياس (نويا YN7)، أبوظبي</h4>
              <p>أسقف جبسية منحنية، فتحات تكييف خطية سوداء، إضاءات LED مخفية وبانوهات درج منفذة من مخططات المهندس.</p>
            </div>
          </a>
          <a class="article-card" href="/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/">
            <img class="article-card-img" src="/assets/al-bateen-palace/monumental-circular-dome-arched-windows.jpg" alt="تشطيب فيلا قصر البطين في أبوظبي تسليم 2019" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">البطين · كلاسيك · تسليم 2019</span>
              <h4>تشطيب فيلا قصر البطين في أبوظبي (تسليم 2019)</h4>
              <p>قبة سقف دائرية عملاقة وبهو مزدوج الارتفاع خالٍ من الشروخ بعد أكثر من 7 سنوات على التسليم.</p>
            </div>
          </a>
        </div>
      </div>

    </div></article></main><footer><div><span class="wordmark">نسق <span lang="en">NASAQ</span></span><p>تناغم في المساحات.</p><p class="small">شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م<br>أبوظبي، دولة الإمارات العربية المتحدة</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">إنستغرام · @nasaq.fitout</a><a href="https://www.linkedin.com/company/nasaq-fitout" target="_blank" rel="noopener noreferrer">لينكدإن · نسق</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">خرائط Google · ملف نسق</a></div><div><a href="/ar/services/">خدماتنا</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات والأدلة</a><a href="/ar/about/">عن نسق</a><a href="/ar/contact/">طلب عرض أسعار تفصيلي</a><p class="small">© 2026 نسق</p></div></footer><a class="floating" href="https://wa.me/971505334861?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%20%D9%81%D8%B1%D9%8A%D9%82%20%D9%86%D8%B3%D9%82%D8%8C%20%D8%B4%D8%A7%D9%87%D8%AF%D8%AA%20%D9%85%D8%B4%D8%B1%D9%88%D8%B9%20%D9%81%D9%8A%D9%84%D8%A7%20%D8%A7%D9%84%D8%A8%D8%B1%D8%A7%D8%B1%D9%8A%20%D9%81%D9%8A%20%D8%AF%D8%A8%D9%8A%20%D9%88%D8%A3%D9%88%D8%AF%20%D8%B7%D9%84%D8%A8%20%D8%B9%D8%B1%D8%B6%20%D8%B3%D8%B9%D8%B1%20%D8%AA%D9%81%D8%B5%D9%8A%D9%84%D9%8A." aria-label="تواصل مع نسق عبر الواتساب">واتساب</a></body></html>`;

const enDir = path.join(DIST, 'insights', SLUG);
const arDir = path.join(DIST, 'ar', 'insights', SLUG);
fs.mkdirSync(enDir, { recursive: true });
fs.mkdirSync(arDir, { recursive: true });
fs.writeFileSync(path.join(enDir, 'index.html'), EN_HTML, 'utf8');
fs.writeFileSync(path.join(arDir, 'index.html'), AR_HTML, 'utf8');

console.log('Generated EN case study:', path.join(enDir, 'index.html'));
console.log('Generated AR case study:', path.join(arDir, 'index.html'));
