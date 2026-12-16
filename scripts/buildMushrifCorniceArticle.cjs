const fs = require('fs');
const path = require('path');

const SLUG = 'al-mushrif-custom-gypsum-cornice-boiserie-mockups-case-study';
const EN_DIR = path.join(__dirname, '..', 'dist', 'insights', SLUG);
const AR_DIR = path.join(__dirname, '..', 'dist', 'ar', 'insights', SLUG);
fs.mkdirSync(EN_DIR, { recursive: true });
fs.mkdirSync(AR_DIR, { recursive: true });

const EN_URL = `https://nasaqfitout.ae/insights/${SLUG}/`;
const AR_URL = `https://nasaqfitout.ae/ar/insights/${SLUG}/`;
const DATE_ISO = '2026-12-16T11:20:00+04:00';

const EN_NAV = '<nav aria-label="Main navigation"><a href="/services/">Services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights</a><a href="/about/">About</a><a href="/contact/">Contact</a></nav>';
const AR_NAV = '<nav aria-label="التنقل الرئيسي"><a href="/ar/services/">الخدمات</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات</a><a href="/ar/about/">من نحن</a><a href="/ar/contact/">اتصل بنا</a></nav>';

const EN_FOOTER = '<footer><div><span class="wordmark">NASAQ <span lang="ar">نسق</span></span><p>Spaces in harmony.</p><p class="small">NASAQ Interior Design Implementation Works – L.L.C – S.P.C<br>Abu Dhabi, United Arab Emirates</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">Instagram · @nasaq.fitout</a><a href="https://www.linkedin.com/company/nasaq-fitout" target="_blank" rel="noopener noreferrer">LinkedIn · NASAQ</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">Google Maps · NASAQ Profile</a></div><div><a href="/services/">Our services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights &amp; Guides</a><a href="/about/">About NASAQ</a><a href="/contact/">Request an itemized quotation</a><p class="small">© 2026 NASAQ</p></div></footer>';
const AR_FOOTER = '<footer><div><span class="wordmark">نسق <span lang="en">NASAQ</span></span><p>تناغم في المساحات.</p><p class="small">شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م<br>أبوظبي، دولة الإمارات العربية المتحدة</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">إنستغرام · @nasaq.fitout</a><a href="https://www.linkedin.com/company/nasaq-fitout" target="_blank" rel="noopener noreferrer">لينكدإن · نسق</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">خرائط Google · ملف نسق</a></div><div><a href="/ar/services/">خدماتنا</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات والأدلة</a><a href="/ar/about/">عن نسق</a><a href="/ar/contact/">طلب عرض أسعار تفصيلي</a><p class="small">© 2026 نسق</p></div></footer>';

const EN_TITLE = 'Custom Hand-Run Gypsum Cornice & Wall Boiserie Mock-Ups in Al Mushrif, Abu Dhabi | NASAQ';
const EN_DESC = 'How NASAQ matched a client reference photo in Al Mushrif, Abu Dhabi by hand-running custom solid fibrous gypsum cornices, 4 bespoke wall boiserie (banoh) profiles from scratch, and 3 live 1:1 ceiling mock-up samples before full villa production.';

const EN_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://nasaqfitout.ae/#business",
      "name": "NASAQ Interior Design Implementation Works – L.L.C – S.P.C",
      "url": "https://nasaqfitout.ae/",
      "logo": "https://nasaqfitout.ae/assets/logo.svg",
      "image": "https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg",
      "telephone": "+971505334861",
      "email": "info@nasaqfitout.ae",
      "priceRange": "$$",
      "address": { "@type": "PostalAddress", "addressLocality": "Abu Dhabi", "addressRegion": "Abu Dhabi", "addressCountry": "AE" },
      "areaServed": ["Al Mushrif", "Al Bateen", "Saadiyat Island", "Yas Island", "Khalifa City", "Mohammed Bin Zayed City", "Abu Dhabi", "Al Ain", "Dubai"]
    },
    {
      "@type": "Article",
      "@id": `${EN_URL}#article`,
      "isPartOf": { "@type": "WebSite", "@id": "https://nasaqfitout.ae/#website", "name": "NASAQ | نسق", "url": "https://nasaqfitout.ae/" },
      "headline": "Bespoke Hand-Run Gypsum Cornices & Wall Boiserie Frames in Al Mushrif, Abu Dhabi",
      "description": EN_DESC,
      "inLanguage": "en",
      "mainEntityOfPage": EN_URL,
      "datePublished": DATE_ISO,
      "dateModified": DATE_ISO,
      "image": [
        "https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg",
        "https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/client-reference-neoclassical-cornice.jpg",
        "https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/four-custom-boiserie-banoh-profiles-scratch.jpg"
      ],
      "author": { "@type": "Organization", "name": "NASAQ Engineering & Craft Team", "url": "https://nasaqfitout.ae/about/" },
      "publisher": { "@type": "Organization", "name": "NASAQ Interior Design Implementation Works – L.L.C – S.P.C", "logo": { "@type": "ImageObject", "url": "https://nasaqfitout.ae/assets/logo.svg" } }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${EN_URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://nasaqfitout.ae/" },
        { "@type": "ListItem", "position": 2, "name": "Insights", "item": "https://nasaqfitout.ae/insights/" },
        { "@type": "ListItem", "position": 3, "name": "Al Mushrif Custom Gypsum Cornice & Boiserie Mock-Ups", "item": EN_URL }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": `${EN_URL}#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can NASAQ replicate a custom gypsum cornice or wall moulding from a single photo in Abu Dhabi?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Rather than limiting homeowners to pre-made warehouse foam catalogues, NASAQ's master plaster artisans cut bespoke metal running templates to reverse-engineer your reference photo and hand-run exact solid fibrous gypsum cornices and wall boiserie (banoh) frames directly on site." }
        },
        {
          "@type": "Question",
          "name": "Does NASAQ install physical 1:1 ceiling cornice samples before producing the full villa?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. As demonstrated at our Al Mushrif villa project in Abu Dhabi, we fabricate multiple custom cornice designs and mount full-scale 1:1 mitered mock-ups directly onto your moisture-resistant green gypsum ceiling corners so you can evaluate scale, proportion, and shadow lines in your actual room lighting before approving mass casting." }
        },
        {
          "@type": "Question",
          "name": "What is the English architectural name for 'corniche' and 'banoh' mouldings?",
          "acceptedAnswer": { "@type": "Answer", "text": "In architectural English, 'corniche' refers to a Gypsum Ceiling Cornice or Crown Moulding (stepped cove, ogee, or cyma-recta profiles joining walls and recessed ceiling trays), while 'banoh' (بانوهات) refers to Wall Boiserie or Architectural Wall Panel Moulding Frames." }
        },
        {
          "@type": "Question",
          "name": "Why is hand-run solid fibrous gypsum better than ready-made foam or hollow PU mouldings in the UAE?",
          "acceptedAnswer": { "@type": "Answer", "text": "Ready-made foam/polystyrene or hollow PU trims shrink and separate at joints under Abu Dhabi's constant HVAC temperature shifts, and lock you into generic shapes. Hand-run solid fibrous gypsum bonds monolithically to plasterboard, delivers razor-sharp stepped shadow lines, resists cracking for decades, and can be sculpted to match any 3D render or photograph." }
        },
        {
          "@type": "Question",
          "name": "Can NASAQ also fabricate custom wall boiserie (banoh) frames from scratch to match the ceiling cornice?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. At our Al Mushrif site we crafted 4 distinct bespoke solid gypsum wall boiserie (banoh) moulding profiles from scratch on the workbench so the client could physically compare stepped, concave, and classical beaded profiles alongside her ceiling cornice mock-ups." }
        }
      ]
    }
  ]
};

const EN_HTML = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${EN_TITLE}</title><meta name="description" content="${EN_DESC}"><meta name="theme-color" content="#181918"><link rel="canonical" href="${EN_URL}"><link rel="alternate" hreflang="en" href="${EN_URL}"><link rel="alternate" hreflang="ar" href="${AR_URL}"><link rel="alternate" hreflang="x-default" href="${EN_URL}"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="alternate icon" href="/assets/favicon.png"><link rel="stylesheet" href="/style.css?v=7"><meta name="geo.region" content="AE-AZ"><meta name="geo.placename" content="Al Mushrif, Abu Dhabi"><meta name="geo.position" content="24.4422;54.3836"><meta name="ICBM" content="24.4422, 54.3836"><meta property="og:type" content="article"><meta property="og:site_name" content="NASAQ | نسق"><meta property="og:locale" content="en_AE"><meta property="og:locale:alternate" content="ar_AE"><meta property="og:title" content="${EN_TITLE}"><meta property="og:description" content="${EN_DESC}"><meta property="og:url" content="${EN_URL}"><meta property="og:image" content="https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${EN_TITLE}"><meta name="twitter:description" content="${EN_DESC}"><meta name="twitter:image" content="https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg"><script type="application/ld+json">
${JSON.stringify(EN_SCHEMA, null, 2)}
</script><script src="/app.js?v=2" defer></script></head><body><a class="skip" href="#main">Skip to content</a><header><a class="brand" href="/" aria-label="NASAQ home"><img src="/assets/logo.svg" alt="NASAQ نسق approved logo" width="500" height="500"></a>${EN_NAV}<a class="lang-switch" href="/ar/insights/${SLUG}/" aria-label="النسخة العربية">العربية</a><a class="navcta" href="https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20saw%20your%20Al%20Mushrif%20custom%20gypsum%20cornice%20and%20boiserie%20mock-ups%20and%20would%20like%20an%20itemized%20quotation.">Discuss your project</a><button id="menu" aria-label="Open navigation" aria-expanded="false">Menu</button></header><main id="main"><div class="breadcrumbs"><a href="/">Home</a> / <a href="/insights/">Insights</a> / <span>Al Mushrif Custom Cornice &amp; Boiserie Mock-Ups</span></div><article class="article-container"><div class="article-header"><span class="article-badge">Al Mushrif, Abu Dhabi · Custom Plaster Craft &amp; Live 1:1 Mock-Ups</span><h1>Bespoke Hand-Run Gypsum Cornices &amp; Wall Boiserie Frames in Al Mushrif, Abu Dhabi</h1><div class="article-meta-row"><span>By NASAQ Engineering &amp; Craft Team</span><span>•</span><span>7 min read</span><span>•</span><span>Al Mushrif, Abu Dhabi</span><span>•</span><span>Published Dec 2026</span></div></div><img class="article-featured-img" src="/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg" alt="Live on-site 1:1 custom hand-run solid fibrous gypsum cornice mock-up mounted on moisture-resistant green gypsum ceiling in Al Mushrif Abu Dhabi" width="900" height="1200" style="max-height:560px;object-fit:cover;" loading="eager"><p class="nasaq-hero-caption" style="font-size:13px;color:#62635d;margin:-18px 0 24px 0;line-height:1.55;"><strong>Live Site Mock-Up Photo — Al Mushrif, Abu Dhabi:</strong> Full-scale 1:1 custom hand-run solid fibrous gypsum cornice mitered directly onto the villa's moisture-resistant green gypsum board (MR) ceiling tray and wall perimeter for homeowner approval prior to full production.</p><div class="article-content">

      <!-- Executive Project Summary Card -->
      <div class="callout" style="background:#222321;color:#fff;border-color:var(--bronze);margin-bottom:35px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;border-bottom:1px solid #383a34;padding-bottom:12px;">
          <strong style="color:var(--bronze);font-size:18px;">LIVE CRAFT DOSSIER · AL MUSHRIF VILLA, ABU DHABI</strong>
          <span style="background:var(--bronze);color:#181918;font-size:12px;font-weight:700;padding:3px 10px;border-radius:2px;letter-spacing:0.5px;">CUSTOM FROM SCRATCH · 1:1 CEILING MOCK-UPS</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;font-size:14px;color:#d8d9d0;">
          <div><strong style="color:#fff;">Abu Dhabi Area:</strong> Al Mushrif (المشرف), Abu Dhabi</div>
          <div><strong style="color:#fff;">Design Style:</strong> Neoclassical Stepped Ceiling Cornice (Crown Moulding) &amp; Custom Wall Boiserie (Banoh)</div>
          <div><strong style="color:#fff;">Execution Stage:</strong> On-Site Custom Plaster Fabrication &amp; Full-Scale 1:1 Ceiling Mock-Up Approval</div>
          <div><strong style="color:#fff;">Client Input:</strong> Reference Photograph of Completed Neoclassical Tray Ceiling &amp; Wall Frame</div>
          <div><strong style="color:#fff;">What NASAQ Crafted:</strong> Exact custom cornice match + 2 additional cornice options + 4 bespoke wall boiserie (banoh) frame profiles crafted from scratch + 3 live mitered ceiling mock-ups on MR green gypsum board</div>
          <div><strong style="color:#fff;">Material Standard:</strong> Solid Fiber-Reinforced Cast Gypsum (Zero Foam / Zero Catalogue Shortcuts)</div>
        </div>
      </div>

      <p class="article-lead">Most homeowners in Abu Dhabi who fall in love with a bespoke ceiling design or architectural wall trim face the same frustrating roadblock: conventional interior contractors open a thin catalogue of ready-made foam or hollow polyurethane strips and say, <em>"Pick the closest stock shape we have."</em> At a private villa in <strong>Al Mushrif, Abu Dhabi</strong>, our client brought us a single reference photograph of an exquisite <strong>multi-stepped neoclassical gypsum ceiling cornice (crown moulding) and matching wall boiserie frame (banoh)</strong>—and asked if NASAQ could recreate it faithfully.</p>

      <p>Instead of compromising her vision with factory foam substitutes, NASAQ's master plaster craftsmen cut custom steel running templates from scratch on site, hand-ran <strong>her exact requested cornice design plus multiple refined alternatives</strong>, created <strong>four bespoke wall boiserie (banoh) panel moulding profiles from scratch</strong>, and mounted <strong>three full-scale 1:1 ceiling mock-up samples directly onto her green moisture-resistant gypsum ceiling</strong> so she could judge every shadow line overhead before approving full-villa production.</p>

      <h2>1. From Reference Photo to Physical Reality: Side-by-Side Comparison</h2>
      <p>Architectural crown mouldings behave completely differently at 3.5 meters overhead than they do sitting on a showroom desk. In the client's reference photograph, a crisp stepped classical cornice wraps continuously around both the recessed central ceiling coffer (outer mitered corner) and the perimeter wall-to-ceiling junction (inner mitered corner), paired with a refined wall boiserie frame below. Notice how our on-site craftsmen translated that exact profile geometry directly onto the villa's moisture-resistant green gypsum board (MR Board) structure:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin:24px 0 34px;">
        <div>
          <img src="/assets/al-mushrif-custom-cornice/client-reference-neoclassical-cornice.jpg" alt="Client reference photo showing neoclassical stepped gypsum ceiling cornice and wall boiserie frame" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>Client Reference Photo:</strong> The inspiration image shared by the Al Mushrif homeowner showing stepped classical ceiling cornices (outer coffer + inner wall perimeter) and curved wall boiserie framing.</p>
        </div>
        <div>
          <img src="/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg" alt="NASAQ live on-site 1:1 gypsum cornice mock-up mounted on green moisture-resistant gypsum board ceiling in Al Mushrif Abu Dhabi" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>NASAQ On-Site 1:1 Mock-Up (Al Mushrif):</strong> Hand-run solid fibrous gypsum cornice mitered at both the recessed ceiling tray corner and wall-to-ceiling junction directly onto MR green gypsum board for live visual sign-off.</p>
        </div>
      </div>

      <h2>2. Zero Guesswork: 3 Full-Scale 1:1 Ceiling Mock-Up Samples Installed Overhead</h2>
      <p>A hallmark of NASAQ's <a href="/services/villa-fit-out/" style="color:#764d20;font-weight:600;text-decoration:underline;">Abu Dhabi luxury villa fit-out</a> methodology is eliminating surprise at handover. Rather than asking our Al Mushrif client to commit to a single moulding profile from a sketch, our artisans fabricated and mounted <strong>three distinct full-scale 1:1 cornice mock-ups directly in the ceiling corners</strong>—allowing her to stand in the room and compare depth, cove curvature, step sharpness, and room-height proportions under real daylight before casting the entire villa:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;margin:24px 0 34px;">
        <div>
          <img src="/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg" alt="Al Mushrif ceiling cornice mock-up Option 1 mounted on green gypsum board" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>Ceiling Sample Option 01:</strong> Balanced stepped classical cove matching the client's reference photo across tray and wall corners.</p>
        </div>
        <div>
          <img src="/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-2.jpg" alt="Al Mushrif ceiling cornice mock-up Option 2 deeper cove profile mounted on green gypsum board" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>Ceiling Sample Option 02:</strong> Deeper sculptural cove variation testing softer light transition across the stepped ceiling drop.</p>
        </div>
        <div>
          <img src="/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-3.jpg" alt="Al Mushrif ceiling cornice mock-up Option 3 multi-stepped neoclassical profile mounted on green gypsum board" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>Ceiling Sample Option 03:</strong> Crisp multi-stepped neoclassical cornice variation casting sharper architectural shadow lines.</p>
        </div>
      </div>

      <h2>3. Hand-Run Solid Fibrous Gypsum Craftsmanship on the Villa Workbench</h2>
      <p>Every cornice option shown above was <strong>hand-run from scratch in pure gypsum reinforced with natural fibers</strong>—never lightweight foam or brittle hollow plastic. When you inspect the cut cross-section of our profiles on the site workbench below, you can see the dense solid plaster core and internal reinforcing fibers that lock monolithically to gypsum board and withstand decades of Abu Dhabi air-conditioning cycles without joint shrinkage or hairline cracks:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;margin:24px 0 34px;">
        <div>
          <img src="/assets/al-mushrif-custom-cornice/custom-gypsum-cornice-sample-1-workbench.jpg" alt="Craftsman holding bespoke hand-run stepped cove gypsum cornice sample on site workbench in Al Mushrif" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>Workbench Sample A (Stepped Cove):</strong> Freshly pulled solid gypsum cornice showing clean horizontal shadow grooves and satin-smooth curved sweep.</p>
        </div>
        <div>
          <img src="/assets/al-mushrif-custom-cornice/custom-gypsum-cornice-sample-2-ogee.jpg" alt="Craftsman holding custom ogee and convex torus gypsum cornice moulding profile" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>Workbench Sample B (Ogee &amp; Stepped Torus):</strong> Richer neoclassical curvature pairing a convex torus roll with crisp recessed shadow steps.</p>
        </div>
        <div>
          <img src="/assets/al-mushrif-custom-cornice/custom-gypsum-cornice-sample-3-multistep.jpg" alt="Close-up of multi-stepped fibrous solid gypsum cornice cross-section showing reinforcing fibers" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>Workbench Sample C (Multi-Step Architectural):</strong> Visible reinforcing fibers at the end cut confirming authentic solid fibrous gypsum construction.</p>
        </div>
      </div>

      <h2>4. Four Bespoke Wall Boiserie ("Banoh") Frame Profiles Crafted From Scratch</h2>
      <p>To ensure complete visual harmony between the ceiling cornice and the walls below, NASAQ did not stop at the ceiling. Our craftsmen also designed and hand-ran <strong>four completely original wall boiserie (panel moulding / <em>banoh</em>) frame profiles from scratch</strong> directly on the Al Mushrif site workbench—ranging from clean contemporary stepped profiles to classic concave-and-bead European proportions—so the homeowner could select the exact wall trim that complements her chosen cornice:</p>

      <div style="margin:24px 0 34px;">
        <img src="/assets/al-mushrif-custom-cornice/four-custom-boiserie-banoh-profiles-scratch.jpg" alt="Four bespoke hand-run solid gypsum wall boiserie banoh frame profiles laid side by side on NASAQ workbench in Al Mushrif Abu Dhabi" style="width:100%;max-height:520px;object-fit:cover;border:1px solid var(--line);" loading="lazy">
        <p style="font-size:13px;color:#555;margin-top:8px;line-height:1.55;"><strong>Four Custom Wall Boiserie ("Banoh") Profiles Side-by-Side:</strong> All four wall panel frame profiles were custom-tooled and hand-cast in solid gypsum from scratch on site in Al Mushrif—giving the client tactile comparison of width, bevel depth, and classical curves before wall installation.</p>
      </div>

      <h2>5. Hand-Run Solid Fibrous Gypsum vs. Store-Bought Foam / PU Mouldings</h2>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Comparison Factor</th>
              <th>NASAQ Hand-Run Solid Fibrous Gypsum</th>
              <th>Mass-Produced Foam / Hollow PU Strips</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Custom Photo &amp; 3D Matching</strong></td>
              <td><strong>100% Bespoke:</strong> Custom metal template cut from scratch to match any photo, 3D render, or designer elevation.</td>
              <td><strong>Catalogue-Locked:</strong> Restricted to generic warehouse shapes; cannot match bespoke proportions.</td>
            </tr>
            <tr>
              <td><strong>On-Site 1:1 Ceiling Mock-Ups</strong></td>
              <td>Multiple full-scale mitered samples mounted directly on your ceiling corners before mass production.</td>
              <td>Small loose hand chips; homeowner only discovers proportion errors after full installation.</td>
            </tr>
            <tr>
              <td><strong>UAE HVAC Crack Resistance</strong></td>
              <td>Bonds chemically with plasterboard using identical gypsum paste—monolithic joints resist AC shrinkage for decades.</td>
              <td>Glued plastic/foam expands at a different rate than gypsum board, causing visible miter &amp; seam cracks within 1–3 years.</td>
            </tr>
            <tr>
              <td><strong>Edge Sharpness &amp; Paint Finish</strong></td>
              <td>Razor-sharp stepped architectural fillets sanded to Level-5 silk matte finish with Jotun Fenomastic.</td>
              <td>Soft molded plastic edges that lose crispness after 2–3 coats of wall paint.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <section class="section pale" style="margin-top:50px;padding:35px;border-radius:4px;" id="faq">
        <h3 style="font-size:24px;margin-bottom:24px;color:#181918;">Frequently Asked Questions — Custom Gypsum Cornices &amp; Boiserie in Abu Dhabi</h3>
        <div style="display:flex;flex-direction:column;gap:20px;">
          <article class="faq-card">
            <h4>Can NASAQ replicate a custom gypsum cornice or wall moulding from a single photo?</h4>
            <p>Yes. Rather than limiting homeowners to pre-made warehouse foam catalogues, NASAQ's master plaster artisans cut bespoke steel running templates to reverse-engineer your reference photo and hand-run exact solid fibrous gypsum cornices and wall boiserie (banoh) frames directly on site.</p>
          </article>
          <article class="faq-card">
            <h4>Do you install physical 1:1 ceiling mock-up samples before producing the full villa?</h4>
            <p>Yes. Just like at this Al Mushrif villa in Abu Dhabi, we fabricate multiple cornice designs and mount full-scale 1:1 mitered samples directly onto your moisture-resistant green gypsum ceiling corners so you can check scale, proportions, and lighting shadows before approving full production.</p>
          </article>
          <article class="faq-card">
            <h4>What are "corniche" and "banoh" called in architectural English?</h4>
            <p>"Corniche" (كورنيش) is a <strong>Gypsum Ceiling Cornice</strong> or <strong>Crown Moulding</strong> (such as stepped cove, ogee, or neoclassical multi-stepped profiles), while "banoh" (بانوهات) refers to <strong>Wall Boiserie</strong> or <strong>Architectural Wall Panel Moulding Frames</strong>.</p>
          </article>
          <article class="faq-card">
            <h4>Why use moisture-resistant green gypsum board (MR Board) underneath custom cornices?</h4>
            <p>Abu Dhabi villas experience heavy interior AC condensation differentials. Pairing 12.5mm moisture-resistant green gypsum boards with heavy-gauge galvanized framing and monolithic solid fibrous gypsum cornices prevents moisture warping, sagging, and perimeter hairline cracks.</p>
          </article>
          <article class="faq-card">
            <h4>Can you execute our approved 3D villa design across Al Mushrif, Al Bateen, Saadiyat &amp; Yas Island?</h4>
            <p>Yes. NASAQ takes approved 3D designs, CAD drawings, BOQs, or inspiration photos and executes full modern, neoclassical, and classical villa interiors on site—including custom gypsum cornices, wall boiserie, woodwork, porcelain finishes, and full MEP coordination. <a href="/completed-projects/" style="color:#764d20;font-weight:700;text-decoration:underline;">Browse our completed Abu Dhabi projects →</a></p>
          </article>
        </div>
      </section>

      <!-- CTA Box -->
      <div class="callout" style="margin-top:50px;background:#222321;color:#fff;border-color:var(--bronze);">
        <h4 style="color:var(--bronze);font-size:18px;">Have an Approved 3D Design, Reference Photo, or BOQ for Your Abu Dhabi Villa?</h4>
        <p style="color:#d8d9d0;margin-top:6px;line-height:1.7;">Whether you want custom hand-run gypsum cornices, bespoke wall boiserie (banoh) frames made from scratch with 1:1 ceiling mock-ups, custom woodwork, porcelain finishes, or full turnkey villa execution in Al Mushrif or across Abu Dhabi—share your approved 3D designs, photos, drawings, or BOQ for an itemized quotation within 24–48 hours.</p>
        <div style="margin-top:20px;display:flex;gap:14px;flex-wrap:wrap;">
          <a class="button" href="/contact/">Request an itemized quotation</a>
          <a class="button" href="/completed-projects/" style="background:transparent;color:#fff;border-color:#c39a68;">View completed projects</a>
          <a class="button" href="https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20saw%20your%20Al%20Mushrif%20custom%20gypsum%20cornice%20and%20boiserie%20mock-ups%20and%20would%20like%20an%20itemized%20quotation." style="background:#fff;color:#151613;border-color:#fff;">WhatsApp our craftsmen</a>
        </div>
      </div>

      <!-- Related Case Studies -->
      <div class="related-insights" style="margin-top:60px;border-top:1px solid #e2e3de;padding-top:40px;">
        <h3 style="font-size:24px;margin-bottom:24px;">Related Abu Dhabi Handcrafted Villa Case Studies</h3>
        <div class="insights-grid">
          <a class="article-card" href="/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/">
            <img class="article-card-img" src="/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg" alt="Neoclassical Villa Fit-Out on Saadiyat Island SDE3 Abu Dhabi" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">Saadiyat Island SDE3 · Neoclassical · Completed</span>
              <h4>Neoclassical Villa Fit-Out on Saadiyat Island, Abu Dhabi</h4>
              <p>100% on-site handcrafted solid Moroccan gypsum columns, Corinthian capitals, dentil cornices &amp; double-height boiserie.</p>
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
          <a class="article-card" href="/insights/khalifa-city-luxury-majlis-al-ameri-case-study/">
            <img class="article-card-img" src="/assets/khalifa-city-majlis/grand-khalifa-city-majlis-completed.jpg" alt="Classical Majlis Fit-Out in Khalifa City A Sector 12 Abu Dhabi" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">Khalifa City A · Classical Majlis · Completed</span>
              <h4>Classical Majlis Fit-Out in Khalifa City A, Abu Dhabi</h4>
              <p>Built from client reference photos without 3D redraw fees—circular dome ceiling and hand-leafed gold boiserie.</p>
            </div>
          </a>
        </div>
      </div>

    </div></article></main>${EN_FOOTER}<a class="floating" href="https://wa.me/971505334861?text=Hello%20NASAQ%2C%20I%20saw%20your%20Al%20Mushrif%20custom%20gypsum%20cornice%20and%20boiserie%20mock-ups%20and%20would%20like%20an%20itemized%20quotation." aria-label="Contact NASAQ on WhatsApp">WhatsApp</a></body></html>`;

// ==================== ARABIC VERSION (FULL PARITY) ====================
const AR_TITLE = 'تشكيل كورنيش جبس يدوي وبانوهات جدارية وعينات سقف حية في المشرف، أبوظبي | نسق';
const AR_DESC = 'كيف طابقت شركة نسق صورة مرجعية لعميلة في منطقة المشرف بأبوظبي عبر سحب وتشكيل كورنيش جبس صب يدوي من الصفر، وتصميم 4 أشكال بانوهات جدارية مخصصة، وتركيب 3 عينات حية 1:1 مباشرة على السقف للاختيار قبل التنفيذ.';

const AR_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": "https://nasaqfitout.ae/#business",
      "name": "شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م",
      "url": "https://nasaqfitout.ae/ar/",
      "logo": "https://nasaqfitout.ae/assets/logo.svg",
      "image": "https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg",
      "telephone": "+971505334861",
      "email": "info@nasaqfitout.ae",
      "priceRange": "$$",
      "address": { "@type": "PostalAddress", "addressLocality": "أبوظبي", "addressRegion": "أبوظبي", "addressCountry": "AE" },
      "areaServed": ["المشرف", "البطين", "جزيرة السعديات", "جزيرة ياس", "مدينة خليفة", "مدينة محمد بن زايد", "أبوظبي", "العين", "دبي"]
    },
    {
      "@type": "Article",
      "@id": `${AR_URL}#article`,
      "isPartOf": { "@type": "WebSite", "@id": "https://nasaqfitout.ae/#website", "name": "نسق | NASAQ", "url": "https://nasaqfitout.ae/ar/" },
      "headline": "تشكيل كورنيش جبس يدوي وبانوهات جدارية من الصفر مع عينات سقف حية في المشرف، أبوظبي",
      "description": AR_DESC,
      "inLanguage": "ar",
      "mainEntityOfPage": AR_URL,
      "datePublished": DATE_ISO,
      "dateModified": DATE_ISO,
      "image": [
        "https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg",
        "https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/client-reference-neoclassical-cornice.jpg",
        "https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/four-custom-boiserie-banoh-profiles-scratch.jpg"
      ],
      "author": { "@type": "Organization", "name": "فريق الهندسة والحرفيين في شركة نسق", "url": "https://nasaqfitout.ae/ar/about/" },
      "publisher": { "@type": "Organization", "name": "شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م", "logo": { "@type": "ImageObject", "url": "https://nasaqfitout.ae/assets/logo.svg" } }
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${AR_URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "الرئيسية", "item": "https://nasaqfitout.ae/ar/" },
        { "@type": "ListItem", "position": 2, "name": "المقالات وقصص النجاح", "item": "https://nasaqfitout.ae/ar/insights/" },
        { "@type": "ListItem", "position": 3, "name": "تشكيل كورنيش جبس وبانوهات في المشرف أبوظبي", "item": AR_URL }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": `${AR_URL}#faq`,
      "mainEntity": [
        {
          "@type": "Question",
          "name": "هل يمكن لشركة نسق تنفيذ نفس شكل كورنيش الجبس أو البانوهات من صورة فقط في أبوظبي؟",
          "acceptedAnswer": { "@type": "Answer", "text": "نعم بكل تأكيد. بدلاً من تقييد العميل بأشكال الفوم الجاهزة في الكتالوج، يقوم معلمو الجبس في نسق بقص قوالب سحب معدنية مخصصة لمطابقة صورتك المرجعية وسحب كورنيش جبس صب مصمت وبانوهات جدارية مطابقة تماماً داخل موقع الفيلا." }
        },
        {
          "@type": "Question",
          "name": "هل تركبون عينات حقيقية للكورنيش على السقف قبل اعتماد التنفيذ الكامل للفيلا؟",
          "acceptedAnswer": { "@type": "Answer", "text": "نعم، كما وثّقنا في مشروع فيلا المشرف بأبوظبي؛ نقوم بسحب عدة خيارات تصميمية وتركيب عينات حقيقية بمقياس 1:1 على زوايا السقف الجبسي الأخضر المقاوم للرطوبة ليعاين المالك النسب والظلال على الطبيعة قبل بدء الإنتاج الكامل." }
        },
        {
          "@type": "Question",
          "name": "هل تقومون بتصنيع إطارات البانوهات الجدارية من الصفر لتتطابق مع الكورنيش؟",
          "acceptedAnswer": { "@type": "Answer", "text": "نعم، في مشروع المشرف صنع حرفيونا 4 أشكال مختلفة من إطارات البانوهات الجدارية (Boiserie) من الجبس الصب المصمت من الصفر على طاولة العمل بالموقع لتختار المالك القطاعات المتناسقة تماماً مع كورنيش السقف." }
        },
        {
          "@type": "Question",
          "name": "لماذا يتفوق كورنيش الجبس الصب المدعم بالألياف على قوالب الفوم والبولي يوريثان الجاهزة في الإمارات؟",
          "acceptedAnswer": { "@type": "Answer", "text": "الفوم والبولي يوريثان الجاهز يتمدد وينفصل عند الزوايا مع تكييف الإمارات ويلزمك بأشكال تجارية محدودة، بينما الجبس الصب المدعم بالألياف يندمج ككتلة واحدة مع ألواح الجبس المقاوم للرطوبة ويعطي حواف حادة وظلالاً معمارية خالية من الشروخ لعقود." }
        }
      ]
    }
  ]
};

const AR_HTML = `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${AR_TITLE}</title><meta name="description" content="${AR_DESC}"><meta name="theme-color" content="#181918"><link rel="canonical" href="${AR_URL}"><link rel="alternate" hreflang="ar" href="${AR_URL}"><link rel="alternate" hreflang="en" href="${EN_URL}"><link rel="alternate" hreflang="x-default" href="${EN_URL}"><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="alternate icon" href="/assets/favicon.png"><link rel="stylesheet" href="/style.css?v=7"><meta name="geo.region" content="AE-AZ"><meta name="geo.placename" content="المشرف، أبوظبي"><meta name="geo.position" content="24.4422;54.3836"><meta name="ICBM" content="24.4422, 54.3836"><meta property="og:type" content="article"><meta property="og:site_name" content="نسق | NASAQ"><meta property="og:locale" content="ar_AE"><meta property="og:locale:alternate" content="en_AE"><meta property="og:title" content="${AR_TITLE}"><meta property="og:description" content="${AR_DESC}"><meta property="og:url" content="${AR_URL}"><meta property="og:image" content="https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${AR_TITLE}"><meta name="twitter:description" content="${AR_DESC}"><meta name="twitter:image" content="https://nasaqfitout.ae/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg"><script type="application/ld+json">
${JSON.stringify(AR_SCHEMA, null, 2)}
</script><script src="/app.js?v=2" defer></script></head><body><a class="skip" href="#main">تخطي إلى المحتوى</a><header><a class="brand" href="/ar/" aria-label="الرئيسية نسق"><img src="/assets/logo.svg" alt="شعار شركة نسق لتنفيذ التصميم الداخلي والديكور" width="500" height="500"></a>${AR_NAV}<a class="lang-switch" href="/insights/${SLUG}/" aria-label="English Version">English</a><a class="navcta" href="https://wa.me/971505334861?text=مرحباً%20فريق%20نسق%2C%20شاهدت%20عينات%20كورنيش%20وبانوهات%20فيلا%20المشرف%20وأود%20طلب%20عرض%20أسعار%20تفصيلي.">طلب استشارة</a><button id="menu" aria-label="افتح القائمة" aria-expanded="false">القائمة</button></header><main id="main"><div class="breadcrumbs"><a href="/ar/">الرئيسية</a> / <a href="/ar/insights/">المقالات وقصص النجاح</a> / <span>تشكيل كورنيش وبانوهات فيلا المشرف أبوظبي</span></div><article class="article-container"><div class="article-header"><span class="article-badge">منطقة المشرف، أبوظبي · تشكيل جبس يدوي وعينات 1:1 على السقف</span><h1>تشكيل كورنيش جبس يدوي وبانوهات جدارية من الصفر مع عينات سقف حية في المشرف، أبوظبي</h1><div class="article-meta-row"><span>إعداد: فريق الهندسة والحرفيين في نسق</span><span>•</span><span>قراءة 7 دقائق</span><span>•</span><span>المشرف، أبوظبي</span><span>•</span><span>نُشر ديسمبر 2026</span></div></div><img class="article-featured-img" src="/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg" alt="عينة حية بمقياس 1:1 لكورنيش جبس صب يدوي مركب على سقف الجبس بورد الأخضر المقاوم للرطوبة في فيلا بالمشرف أبوظبي" width="900" height="1200" style="max-height:560px;object-fit:cover;" loading="eager"><p class="nasaq-hero-caption" style="font-size:13px;color:#62635d;margin:-18px 0 24px 0;line-height:1.55;"><strong>صورة حقيقية من موقع العمل — المشرف، أبوظبي:</strong> عينة حية بمقياس 1:1 لكورنيش جبس صب مسحوب يدوياً مركب بزوايا 45 درجة مباشرة على سقف الجبس الأخضر المقاوم للرطوبة (MR) لتعاين العميلة الشكل الحقيقي قبل الصب الكامل.</p><div class="article-content">

      <!-- Executive Project Summary Card -->
      <div class="callout" style="background:#222321;color:#fff;border-color:var(--bronze);margin-bottom:35px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;border-bottom:1px solid #383a34;padding-bottom:12px;">
          <strong style="color:var(--bronze);font-size:18px;">توثيق ميداني · فيلا سكنية في منطقة المشرف، أبوظبي</strong>
          <span style="background:var(--bronze);color:#181918;font-size:12px;font-weight:700;padding:3px 10px;border-radius:2px;letter-spacing:0.5px;">تفصيل من الصفر · عينات سقف حية 1:1</span>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(220px, 1fr));gap:16px;font-size:14px;color:#d8d9d0;">
          <div><strong style="color:#fff;">المنطقة بأبوظبي:</strong> المشرف (Al Mushrif)، أبوظبي</div>
          <div><strong style="color:#fff;">الطراز المعماري:</strong> كورنيش جبس نيوكلاسيك متدرج (Cornice) مع بانوهات جدارية مخصصة (Boiserie)</div>
          <div><strong style="color:#fff;">مرحلة التوثيق:</strong> تصنيع القوالب وسحب الجبس بالموقع واعتماد عينات السقف الحية 1:1 قبل الإنتاج الشامل</div>
          <div><strong style="color:#fff;">طلب العميلة:</strong> إحضار صورة فوتوغرافية لتصميم كورنيش وبانوهات مع الرغبة في مطابقتها بدقة</div>
          <div><strong style="color:#fff;">ما نفذته نسق:</strong> مطابقة الكورنيش بالكامل + خيارين إضافيين للكورنيش + تصميم 4 قطاعات بانوهات جدارية من الصفر + تركيب 3 عينات حية على سقف الجبس الأخضر</div>
          <div><strong style="color:#fff;">نوع المادة:</strong> جبس صب مصمت مدعم بالألياف الطبيعية (بدون فوم أو قوالب تجارية)</div>
        </div>
      </div>

      <p class="article-lead">يواجه كثير من ملاك الفلل في أبوظبي مشكلة متكررة عندما يحضرون صورة لتصميم كورنيش سقف أو بانوهات جدارية نالت إعجابهم: إذ يكتفي معظم المقاولين بفتح كتالوج محدود لقوالب الفوم الجاهزة ويقولون <em>"هذا أقرب شكل متوفر في السوق"</em>. أما في مشروعنا بـ <strong>منطقة المشرف في أبوظبي</strong>، فقد أحضرت العميلة صورة لتصميم <strong>كورنيش جبس نيوكلاسيك متدرج للسقف وإطارات بانوهات جدارية</strong> وطلبت تنفيذه بدقة.</p>

      <p>لم نكتفِ في شركة نسق بمطابقة الصورة فحسب؛ بل قام معلمو الجبس لدينا بقص قوالب سحب معدنية مخصصة من الصفر داخل الموقع، وسحبوا <strong>نفس تصميم الكورنيش المطلوب مع تقديم خيارات تصميمية إضافية</strong>، بالإضافة إلى <strong>تشكيل 4 أشكال مخصصة من إطارات البانوهات الجدارية من الصفر</strong>، ثم قاموا بتركيب <strong>3 عينات حقيقية بمقياس 1:1 مباشرة على سقف الجبس الأخضر المقاوم للرطوبة</strong> لتختار العميلة التصميم الأمثل على الطبيعة قبل بدء الإنتاج الكامل للفيلا.</p>

      <h2>1. من صورة العميلة المرجعية إلى عينة حقيقية على سقف المشرف</h2>
      <p>يختلف مظهر الكورنيش الجبسي وهو معلّق على ارتفاع أكثر من 3.5 متر تماماً عن مظهره على طاولة العرض. في الصورة المرجعية التي أحضرتها العميلة، يلتف كورنيش نيوكلاسيك متدرج حول الزاوية الخارجية لتجويف السقف وحول زاوية التقاء السقف بالجدار، مع إطارات بانوهات جدارية متناسقة أسفله. لاحظ التطابق الهندسي بين الصورة المرجعية وأول عينة حية ركبتها نسق مباشرة على ألواح الجبس الخضراء في موقع الفيلا:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px;margin:24px 0 34px;">
        <div>
          <img src="/assets/al-mushrif-custom-cornice/client-reference-neoclassical-cornice.jpg" alt="الصورة المرجعية التي أحضرتها العميلة لتصميم كورنيش سقف نيوكلاسيك متدرج وبانوهات جدارية" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>الصورة المرجعية من العميلة:</strong> التصميم الذي طلبت العميلة مطابقته في فيلا المشرف (كورنيش متدرج حول تجويف السقف ومحيط الجدران مع بانوهات جدارية).</p>
        </div>
        <div>
          <img src="/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg" alt="عينة نسق الحية بمقياس 1:1 لكورنيش الجبس المصمت المركب على سقف الجبس الأخضر في المشرف أبوظبي" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12.5px;color:#555;margin-top:8px;line-height:1.5;"><strong>عينة نسق الحية بالموقع (المشرف):</strong> نفس القطاع الجبسي مسحوب يدوياً بالجبس المصمت ومركب بزاوية 45 دقيقة على تجويف السقف ومحيط الجدار لاعتماده على الواقع.</p>
        </div>
      </div>

      <h2>2. صفر تخمين: تركيب 3 عينات حية 1:1 مباشرة على السقف للاختيار</h2>
      <p>ضمن منهجية نسق في <a href="/ar/services/villa-fit-out/" style="color:#764d20;font-weight:600;text-decoration:underline;">تشطيب وفيت آوت الفلل الفاخرة في أبوظبي</a>، لا نترك المالك يعتمد على التخمين. بل قمنا بسحب وتركيب <strong>ثلاثة خيارات مختلفة للكورنيش مباشرة في زوايا سقف الفيلا</strong> فوق ألواح الجبس الخضراء المقاومة للرطوبة (MR Gypsum Board)، لتتمكن العميلة من الوقوف داخل الغرفة ومقارنة العمق والظلال والنسب مع ارتفاع السقف والإضاءة الطبيعية قبل اعتماد الشكل النهائي:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;margin:24px 0 34px;">
        <div>
          <img src="/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-1.jpg" alt="خيار عينة السقف رقم 1 لكورنيش جبس متدرج مركب في فيلا المشرف" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>عينة السقف — خيار 01:</strong> كورنيش نيوكلاسيك متوازن مطابق للصورة المرجعية على زاوية التجويف وزاوية الجدار.</p>
        </div>
        <div>
          <img src="/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-2.jpg" alt="خيار عينة السقف رقم 2 بتقوس كلاسيكي أعمق مركب على سقف فيلا المشرف" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>عينة السقف — خيار 02:</strong> مقترح إضافي بتقوس أعمق لاختبار نعومة انتقال الضوء والظل في الغرفة.</p>
        </div>
        <div>
          <img src="/assets/al-mushrif-custom-cornice/mushrif-ceiling-mockup-option-3.jpg" alt="خيار عينة السقف رقم 3 لكورنيش نيوكلاسيك متعدد الدرجات في فيلا المشرف" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>عينة السقف — خيار 03:</strong> كورنيش متعدد الدرجات بخطوط معمارية حادة تبرز عمق السقف المتدرج.</p>
        </div>
      </div>

      <h2>3. سحب الجبس الصب المدعم بالألياف يدوياً على طاولة العمل بالموقع</h2>
      <p>تم سحب كافة خيارات الكورنيش يدوياً من <strong>الجبس الطبيعي المصمت المدعم بالألياف (بدون فوم خفيف أو بلاستيك مفرغ)</strong>. توضح الصور الميدانية أدناه دقة الحواف وصلابة المقطع العرضي والألياف الداخلية التي تضمن التحاماً دائماً مع ألواح الجبس دون أي شروخ مستقبلية مع تكييف أبوظبي:</p>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;margin:24px 0 34px;">
        <div>
          <img src="/assets/al-mushrif-custom-cornice/custom-gypsum-cornice-sample-1-workbench.jpg" alt="حرفي نسق يحمل عينة كورنيش جبس مسحوب يدوياً فوق طاولة العمل في المشرف" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>عينة طاولة العمل A:</strong> كورنيش بتجويف ناعم ودرجات جانبية دقيقة مسحوب حديثاً في الموقع.</p>
        </div>
        <div>
          <img src="/assets/al-mushrif-custom-cornice/custom-gypsum-cornice-sample-2-ogee.jpg" alt="عينة كورنيش جبس صب بتشكيل منحني ودرجات كلاسيكية في أبوظبي" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>عينة طاولة العمل B:</strong> قطاع نيوكلاسيك يجمع بين البروز المنحني والخطوط المتدرجة.</p>
        </div>
        <div>
          <img src="/assets/al-mushrif-custom-cornice/custom-gypsum-cornice-sample-3-multistep.jpg" alt="لقطة مقربة لمقطع كورنيش جبس صب متعدد الدرجات تظهر ألياف التدعيم الطبيعية" style="width:100%;aspect-ratio:3/4;object-fit:cover;border:1px solid var(--line);" loading="lazy">
          <p style="font-size:12px;color:#555;margin-top:6px;line-height:1.5;"><strong>عينة طاولة العمل C:</strong> تظهر ألياف التدعيم بوضوح في طرف القطع لتأكيد أصالة الجبس المصمت.</p>
        </div>
      </div>

      <h2>4. تصميم وتشكيل 4 أشكال لإطارات البانوهات الجدارية من الصفر</h2>
      <p>لضمان تناغم تام بين كورنيش السقف وديكور الجدران أسفله، لم تتوقف نسق عند السقف فقط؛ بل صمّم حرفيونا وسحبوا <strong>4 قطاعات مخصصة لإطارات البانوهات الجدارية (Boiserie / Banoh) من الصفر</strong> مباشرة على طاولة العمل في موقع المشرف، مما أتاح للعميلة معاينة سماكة البروز والانحناءات باللمس المباشر قبل التنفيذ على الجدران:</p>

      <div style="margin:24px 0 34px;">
        <img src="/assets/al-mushrif-custom-cornice/four-custom-boiserie-banoh-profiles-scratch.jpg" alt="أربعة أشكال مخصصة لإطارات البانوهات الجدارية من الجبس الصب صنعتها نسق من الصفر في المشرف أبوظبي" style="width:100%;max-height:520px;object-fit:cover;border:1px solid var(--line);" loading="lazy">
        <p style="font-size:13px;color:#555;margin-top:8px;line-height:1.55;"><strong>أربعة قطاعات بانوهات جدارية مصنّعة من الصفر جنباً إلى جنب:</strong> أربعة خيارات متنوعة من إطارات الجبس الصب المصمت لتتناسق بدقة مع كورنيش السقف وتتحمل الاستخدام اليومي لسنوات طويلة.</p>
      </div>

      <h2>5. مقارنة فنية: الجبس الصب اليدوي من نسق مقابل قوالب الفوم الجاهزة</h2>
      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>وجه المقارنة</th>
              <th>الجبس الصب اليدوي المدعم بالألياف (نسق)</th>
              <th>قوالب الفوم والبولي يوريثان الجاهزة</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>مطابقة الصور وتصاميم 3D</strong></td>
              <td><strong>تطابق 100%:</strong> قص قالب سحب معدني مخصص من الصفر لمطابقة أي صورة أو تصميم 3D معتمد.</td>
              <td><strong>مقيد بالكتالوج:</strong> أشكال جاهزة محدودة لا تطابق التفاصيل المعمارية المخصصة.</td>
            </tr>
            <tr>
              <td><strong>عينات السقف الحية 1:1</strong></td>
              <td>سحب وتركيب عدة عينات حقيقية مباشرة على زوايا السقف قبل اعتماد الصب الكامل.</td>
              <td>قطع صغيرة في اليد فقط، ولا يظهر خطأ المقاس إلا بعد التركيب الكامل.</td>
            </tr>
            <tr>
              <td><strong>مقاومة التشققات مع التكييف</strong></td>
              <td>يندمج بنفس خامة الجبس ككتلة واحدة مقاومة للتمدد والشروخ لعشرات السنين.</td>
              <td>غراء وبلاستيك يتمدد بمعامل مختلف عن الجبس فتظهر شروخ الفواصل خلال 1–3 سنوات.</td>
            </tr>
            <tr>
              <td><strong>حدة التفاصيل وجودة الدهان</strong></td>
              <td>زوايا ودرجات حادة كالحجر مع صنفرة Level-5 ودهان جوتن فينوماستيك المطفي.</td>
              <td>حواف لينة تفقد حدتها وتفاصيلها مع طبقات الدهان المتكررة.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <section class="section pale" style="margin-top:50px;padding:35px;border-radius:4px;" id="faq">
        <h3 style="font-size:24px;margin-bottom:24px;color:#181918;">الأسئلة الشائعة حول تشكيل الكورنيش والبانوهات اليدوية في أبوظبي</h3>
        <div style="display:flex;flex-direction:column;gap:20px;">
          <article class="faq-card">
            <h4>هل تستطيع نسق تنفيذ نفس شكل الكورنيش أو البانوهات من صورة واحدة فقط؟</h4>
            <p>نعم بكل تأكيد. بدلاً من تقييد المالك بكتالوجات الفوم التجارية، يصنع حرفيو نسق قوالب سحب مخصصة لمطابقة الصورة المرجعية أو التصميم ثلاثي الأبعاد وتنفيذها بالجبس الصب المصمت داخل موقع الفيلا.</p>
          </article>
          <article class="faq-card">
            <h4>هل تركبون عينات حقيقية على السقف قبل اعتماد التنفيذ الكامل للفيلا؟</h4>
            <p>نعم، كما نفذنا في فيلا المشرف بأبوظبي، نقوم بسحب وتركيب عينات حية 1:1 مباشرة على زوايا سقف الجبس الأخضر المقاوم للرطوبة ليعاين العميل الشكل والظلال على الطبيعة قبل الإنتاج الشامل.</p>
          </article>
          <article class="faq-card">
            <h4>لماذا تستخدم نسق ألواح الجبس الخضراء المقاومة للرطوبة أسفل الكورنيش؟</h4>
            <p>بسبب فروق التبريد والرطوبة في فلل أبوظبي، فإن دمج ألواح الجبس الخضراء (MR Board) سماكة 12.5 ملم مع الهيكل المعدني المجلفن وكورنيش الجبس الصب المدعم بالألياف يمنع الترهل وتشققات الزوايا.</p>
          </article>
          <article class="faq-card">
            <h4>هل تنفذون كامل أعمال الفيلا في المشرف والبطين والسعديات من التصميم ثلاثي الأبعاد؟</h4>
            <p>نعم، ننفذ التصاميم ثلاثية الأبعاد المعتمدة (3D) والمخططات وجداول الكميات بالكامل على الطراز المودرن والنيوكلاسيك والكلاسيك — شاملاً الجبس اليدوي، البانوهات، النجارة المخصصة، البورسلان والفيت آوت المتكامل. <a href="/ar/completed-projects/" style="color:#764d20;font-weight:700;text-decoration:underline;">شاهد مشاريعنا المنفذة ←</a></p>
          </article>
        </div>
      </section>

      <!-- CTA Box -->
      <div class="callout" style="margin-top:50px;background:#222321;color:#fff;border-color:var(--bronze);">
        <h4 style="color:var(--bronze);font-size:18px;">لديك صورة مرجعية أو تصميم ثلاثي الأبعاد معتمد (3D) لفيلتك في المشرف أو أبوظبي؟</h4>
        <p style="color:#d8d9d0;margin-top:6px;line-height:1.7;">سواء كنت تريد تشكيل كورنيش جبس يدوي، تفصيل بانوهات جدارية من الصفر مع عينات حية 1:1 على السقف، أو تشطيب فيلا متكامل من التصميم ثلاثي الأبعاد — شاركنا تصاميم 3D المعتمدة أو الصور أو المخططات أو جدول الكميات (BOQ) للحصول على عرض أسعار تفصيلي خلال 24-48 ساعة.</p>
        <div style="margin-top:20px;display:flex;gap:14px;flex-wrap:wrap;">
          <a class="button" href="/ar/contact/">طلب عرض أسعار تفصيلي</a>
          <a class="button" href="/ar/completed-projects/" style="background:transparent;color:#fff;border-color:#c39a68;">استعرض المشاريع المنفذة</a>
          <a class="button" href="https://wa.me/971505334861?text=مرحباً%20فريق%20نسق%2C%20شاهدت%20عينات%20كورنيش%20وبانوهات%20فيلا%20المشرف%20وأود%20طلب%20عرض%20أسعار%20تفصيلي." style="background:#fff;color:#151613;border-color:#fff;">تواصل عبر واتساب</a>
        </div>
      </div>

      <!-- Related Case Studies -->
      <div class="related-insights" style="margin-top:60px;border-top:1px solid #e2e3de;padding-top:40px;">
        <h3 style="font-size:24px;margin-bottom:24px;">دراسات حالة ومشاريع فلل منفذة في أبوظبي</h3>
        <div class="insights-grid">
          <a class="article-card" href="/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/">
            <img class="article-card-img" src="/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg" alt="تشطيب فيلا نيوكلاسيك في جزيرة السعديات SDE3 أبوظبي" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">جزيرة السعديات SDE3 · نيوكلاسيك · مكتمل</span>
              <h4>تشطيب فيلا نيوكلاسيك في جزيرة السعديات، أبوظبي (SDE3)</h4>
              <p>صب ونحت يدوي 100% للجبس المغربي المصمت، أعمدة رومانية وتيجان كورنثية وبانوهات بارتفاع مزدوج.</p>
            </div>
          </a>
          <a class="article-card" href="/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/">
            <img class="article-card-img" src="/assets/al-bateen-palace/monumental-circular-dome-arched-windows.jpg" alt="تشطيب فيلا كلاسيكية فاخرة في البطين أبوظبي" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">البطين · كلاسيكي · تسليم 2019</span>
              <h4>تشطيب فيلا كلاسيكية فاخرة في البطين، أبوظبي</h4>
              <p>قبة دائرية عملاقة مصبوبة يدوياً وبهو بارتفاع مزدوج خالٍ من التشققات بعد 7+ سنوات.</p>
            </div>
          </a>
          <a class="article-card" href="/ar/insights/khalifa-city-luxury-majlis-al-ameri-case-study/">
            <img class="article-card-img" src="/assets/khalifa-city-majlis/grand-khalifa-city-majlis-completed.jpg" alt="تنفيذ مجلس كلاسيكي فاخر في مدينة خليفة أ حوض 12 أبوظبي" width="600" height="338" loading="lazy">
            <div class="article-card-body">
              <span class="article-badge">مدينة خليفة أ · مجلس كلاسيكي · مكتمل</span>
              <h4>تنفيذ مجلس كلاسيكي فاخر في مدينة خليفة أ، أبوظبي</h4>
              <p>تنفيذ صورة مرجعية إلى مجلس متكامل بدون رسوم 3D مع قبة متدرجة وبانوهات مذهبة يدوياً.</p>
            </div>
          </a>
        </div>
      </div>

    </div></article></main>${AR_FOOTER}<a class="floating" href="https://wa.me/971505334861?text=مرحباً%20فريق%20نسق%2C%20شاهدت%20عينات%20كورنيش%20وبانوهات%20فيلا%20المشرف%20وأود%20طلب%20عرض%20أسعار%20تفصيلي." aria-label="تواصل مع نسق عبر الواتساب">واتساب</a></body></html>`;

fs.writeFileSync(path.join(EN_DIR, 'index.html'), EN_HTML, 'utf8');
fs.writeFileSync(path.join(AR_DIR, 'index.html'), AR_HTML, 'utf8');
console.log('✅ Built EN & AR Al Mushrif Custom Cornice & Boiserie Mock-Ups Case Study pages!');
