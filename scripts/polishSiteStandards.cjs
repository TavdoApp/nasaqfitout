/**
 * Sitewide Standards Polish & Case Study Alignment Script
 * - Unifies 6-item navigation links across ALL 68 EN/AR HTML files (Completed Projects + 3D Concepts)
 * - Unifies canonical EN & AR footers (exact legal NAP, +971 50 533 4861, Instagram, LinkedIn, Google Maps, Completed Projects)
 * - Upgrades all stylesheet links to /style.css?v=7 and /app.js?v=2 (inserting app.js where missing)
 * - Fixes white FAQ heading contrast bug on .section.pale pages
 * - Aligns distinct SEO titles, H1s, finished-site captions, style/status fields & itemized quotation CTAs on all 14 case studies
 */
const fs = require('fs');
const path = require('path');

const DIST_DIR = path.join(__dirname, '..', 'dist');

const EN_NAV = '<nav aria-label="Main navigation"><a href="/services/">Services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights</a><a href="/about/">About</a><a href="/contact/">Contact</a></nav>';
const AR_NAV = '<nav aria-label="التنقل الرئيسي"><a href="/ar/services/">الخدمات</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات</a><a href="/ar/about/">من نحن</a><a href="/ar/contact/">اتصل بنا</a></nav>';

const EN_FOOTER = '<footer><div><span class="wordmark">NASAQ <span lang="ar">نسق</span></span><p>Spaces in harmony.</p><p class="small">NASAQ Interior Design Implementation Works – L.L.C – S.P.C<br>Abu Dhabi, United Arab Emirates</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">Instagram · @nasaq.fitout</a><a href="https://www.linkedin.com/company/nasaq-fitout" target="_blank" rel="noopener noreferrer">LinkedIn · NASAQ</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">Google Maps · NASAQ Profile</a></div><div><a href="/services/">Our services</a><a href="/completed-projects/">Completed Projects</a><a href="/projects/">3D Concepts</a><a href="/insights/">Insights &amp; Guides</a><a href="/about/">About NASAQ</a><a href="/contact/">Request an itemized quotation</a><p class="small">© 2026 NASAQ</p></div></footer>';
const AR_FOOTER = '<footer><div><span class="wordmark">نسق <span lang="en">NASAQ</span></span><p>تناغم في المساحات.</p><p class="small">شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م<br>أبوظبي، دولة الإمارات العربية المتحدة</p></div><div><a href="tel:+971505334861">+971 50 533 4861</a><a href="mailto:info@nasaqfitout.ae">info@nasaqfitout.ae</a><a href="mailto:ossama@nasaqfitout.ae">ossama@nasaqfitout.ae</a><a href="https://www.instagram.com/nasaq.fitout/" target="_blank" rel="noopener noreferrer">إنستغرام · @nasaq.fitout</a><a href="https://www.linkedin.com/company/nasaq-fitout" target="_blank" rel="noopener noreferrer">لينكدإن · نسق</a><a href="https://share.google/jD1fYkpZ96pX0pQPN" target="_blank" rel="noopener noreferrer">خرائط Google · ملف نسق</a></div><div><a href="/ar/services/">خدماتنا</a><a href="/ar/completed-projects/">المشاريع المنفذة</a><a href="/ar/projects/">تصاميم 3D</a><a href="/ar/insights/">المقالات والأدلة</a><a href="/ar/about/">عن نسق</a><a href="/ar/contact/">طلب عرض أسعار تفصيلي</a><p class="small">© 2026 نسق</p></div></footer>';

const CASE_UPDATES = {
  'saadiyat-island-72-hour-fit-out-case-study': {
    en: {
      title: 'Neoclassical Wall Boiserie & 72-Hour Fit-Out on Saadiyat Island, Abu Dhabi | NASAQ',
      h1: 'Neoclassical Wall Boiserie & 72-Hour Fit-Out on Saadiyat Island, Abu Dhabi',
      caption: 'Finished Site Photo — Saadiyat Island (Soho Residence, Block A), Abu Dhabi · Style: Neoclassical Wall Boiserie & Concealed LED Lighting · Status: Completed in 72 Hours · Scope: Gypsum wall build-out, panel mouldings, concealed TV wiring & Level-5 painting.',
      extraSummaryHtml: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid #383a34;font-size:13.5px;color:#d8d9d0;"><div><strong style="color:#fff;">Abu Dhabi Area:</strong> Saadiyat Island (Soho Residence)</div><div><strong style="color:#fff;">Design Style:</strong> Neoclassical Wall Boiserie &amp; Modern Media Feature Wall</div><div><strong style="color:#fff;">Completion Status:</strong> Completed &amp; Handed Over (72 Hours)</div><div><strong style="color:#fff;">Executed Scope:</strong> Gypsum TV build-out, wall mouldings, warm LED coves &amp; Level-5 paint</div></div>',
      ctaTitle: 'Have Approved 3D Designs, Reference Photos, or Drawings for Saadiyat Island?',
      ctaBody: 'Whether converting inspiration photos or executing approved 3D designs, drawings, or BOQs across Saadiyat Island and Abu Dhabi, NASAQ crafts bespoke gypsum, wall detailing, woodwork, and Level-5 finishes on site. Share your approved 3D designs, drawings, or BOQ within 24–48 hours.'
    },
    ar: {
      title: 'تنفيذ بانوهات نيوكلاسيك وجدار ديكوري في جزيرة السعديات (سوهو، أبوظبي) | نسق',
      h1: 'تنفيذ بانوهات نيوكلاسيك وجدار ديكوري في سوهو، جزيرة السعديات، أبوظبي',
      caption: 'صورة حقيقية من الموقع — جزيرة السعديات (سوهو ريزيدنس بلوك A)، أبوظبي · الطراز: بانوهات نيوكلاسيك وجدار شاشة مع إضاءة مخفية · الحالة: مكتمل ومسلم في 72 ساعة · النطاق: جدار جبس بورد، بانوهات جدارية، تأسيس كهرباء مخفي، دهان Level-5.',
      extraSummaryHtml: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:14px;padding-top:14px;border-top:1px solid #383a34;font-size:13.5px;color:#d8d9d0;"><div><strong style="color:#fff;">المنطقة بأبوظبي:</strong> جزيرة السعديات (سوهو ريزيدنس)</div><div><strong style="color:#fff;">الطراز المعماري:</strong> بانوهات نيوكلاسيك مع جدار شاشة حديث</div><div><strong style="color:#fff;">حالة المشروع:</strong> مكتمل ومسلم بالكامل (72 ساعة)</div><div><strong style="color:#fff;">النطاق المنفذ:</strong> تجليد جبس، إطارات جدارية، إضاءة LED مخفية، تأسيس مخفي ودهان Level-5</div></div>',
      ctaTitle: 'هل لديك تصميم ثلاثي الأبعاد معتمد (3D) أو صور مرجعية لفيلا أو شقة في السعديات؟',
      ctaBody: 'نستلم تصاميم 3D المعتمدة والمخططات وجداول الكميات (BOQ) والصور المرجعية وننفذها على أرض الواقع بأيدي حرفيينا في جزيرة السعديات وأبوظبي. شاركنا تصميم 3D المعتمد أو المخططات أو جدول الكميات الآن.'
    }
  },
  'yas-island-noya-villa-fitout-yn7-case-study': {
    en: {
      title: 'Modern Villa Fit-Out on Yas Island (Noya YN7), Abu Dhabi | NASAQ',
      h1: 'Modern Transitional Villa Fit-Out on Yas Island (Noya YN7), Abu Dhabi',
      caption: 'Finished Site Photo — Yas North YN7 (Noya, Yas Island), Abu Dhabi · Style: Modern Transitional · Status: Completed & Handed Over · Scope: Engineer-approved MD submittals, curved concentric ceiling trays, linear AC slot diffusers & diagonal staircase boiserie.',
      metaInsertAfter: '<div><strong style="color:#fff;">Design Style &amp; Status:</strong> Modern Transitional Villa · Completed &amp; Handed Over</div>',
      ctaTitle: 'Have Approved 3D Designs, Engineer Drawings, or BOQ for a Yas Island Villa?',
      ctaBody: 'NASAQ takes approved 3D designs, engineer MD packages, drawings, or BOQs and executes complete villa interiors—gypsum ceilings, architectural wall detailing, custom woodwork, and porcelain finishes—on site across Yas Island and Abu Dhabi.'
    },
    ar: {
      title: 'تشطيب فيلا مودرن في جزيرة ياس (نويا YN7)، أبوظبي | نسق',
      h1: 'تشطيب فيلا مودرن ترانزيشنال في جزيرة ياس (نويا YN7)، أبوظبي',
      caption: 'صورة حقيقية من الموقع — شمال جزيرة ياس YN7 (مجمع نويا)، أبوظبي · الطراز: مودرن ترانزيشنال · الحالة: مكتمل ومسلم · النطاق: اعتماد ملفات MD الهندسية، أسقف جبسية منحنية، مخارج تكييف خطية سوداء، وبانوهات مائلة للدرج.',
      metaInsertAfter: '<div><strong style="color:#fff;">الطراز والحالة:</strong> فيلا مودرن ترانزيشنال · مشروع مكتمل ومسلم بالكامل</div>',
      ctaTitle: 'هل لديك تصميم ثلاثي الأبعاد معتمد (3D) أو مخططات لفيلا في جزيرة ياس (نويا / ياس أيكرز)؟',
      ctaBody: 'ينفذ فريق نسق التصاميم ثلاثية الأبعاد المعتمدة (3D) ومخططات المهندسين وجداول الكميات (BOQ) واقعياً في الموقع: أسقف جبسية، تفاصيل جدارية، نجارة مخصصة وتشطيبات البورسلان. شاركنا تصاميم 3D أو المخططات أو جدول الكميات الآن.'
    }
  },
  'al-bateen-luxury-palatial-villa-fitout-2019-case-study': {
    en: {
      title: 'Classical Palatial Villa Fit-Out in Al Bateen, Abu Dhabi | NASAQ',
      h1: 'Classical Palatial Villa Fit-Out in Al Bateen, Abu Dhabi (2019 Handover)',
      caption: 'Finished Site Photo — Al Bateen, Abu Dhabi · Style: Classical Palatial Architecture · Status: Completed in 2019 (Verified 7+ Years Crack-Free) · Scope: Monumental hand-cast circular dome ceiling, stepped octagonal plaster coffer, Level-5 foyer walls & scaffolding site execution.',
      metaInsertAfter: '<div><strong style="color:#fff;">Design Style &amp; Status:</strong> Classical Palatial Architecture · Completed 2019 (7+ Yrs Crack-Free)</div>',
      ctaTitle: 'Have Approved 3D Designs or Drawings for a Classical or Neoclassical Villa in Abu Dhabi?',
      ctaBody: 'Work directly with NASAQ master craftsmen to turn your approved 3D designs, CAD drawings, or BOQ into enduring on-site gypsum, architectural wall detailing, custom woodwork, and porcelain craftsmanship in Al Bateen and across Abu Dhabi.'
    },
    ar: {
      title: 'تشطيب فيلا كلاسيكية فاخرة في البطين، أبوظبي | نسق',
      h1: 'تشطيب فيلا كلاسيكية فاخرة في البطين، أبوظبي (تسليم 2019)',
      caption: 'صورة حقيقية من الموقع — منطقة البطين، أبوظبي · الطراز: كلاسيكي ملكي فاخر · الحالة: مكتمل منذ 2019 (خالٍ من التشققات بعد 7 سنوات) · النطاق: قبة سقف دائرية عملاقة مصبوبة يدوياً، كرانيش متدرجة، بهو مزدوج الارتفاع، ودهان Level-5.',
      metaInsertAfter: '<div><strong style="color:#fff;">الطراز والحالة:</strong> طراز كلاسيكي ملكي · مكتمل ومسلم منذ 2019</div>',
      ctaTitle: 'هل لديك تصميم ثلاثي الأبعاد معتمد (3D) أو مخططات لقصر أو فيلا كلاسيكية في البطين؟',
      ctaBody: 'تعاقد مباشرة مع مقاول التنفيذ الذي يحول التصاميم ثلاثية الأبعاد المعتمدة (3D) والمخططات وجداول الكميات (BOQ) إلى واقع مبني بإتقان: تشكيل جبس يدوي، تفاصيل جدارية، نجارة مخصصة وبورسلان. شاركنا تصاميمك الآن.'
    }
  },
  'khalifa-city-luxury-majlis-al-ameri-case-study': {
    en: {
      title: 'Classical Majlis Fit-Out in Khalifa City A, Abu Dhabi | NASAQ',
      h1: 'Classical Majlis Fit-Out in Khalifa City A (Sector 12), Abu Dhabi',
      caption: 'Finished Site Photo — Khalifa City A (Sector 12), Abu Dhabi · Style: Classical Emirati Majlis with Antique Gold Accents · Status: Completed & Handed Over · Scope: Circular stepped dome, concrete-braced chandelier medallion, acanthus friezes, fluted pilasters & hand-leafed gold wall boiserie.',
      metaInsertAfter: '<div><strong style="color:#fff;">Design Style &amp; Status:</strong> Classical Majlis with Hand-Leafed Gold · Completed &amp; Handed Over</div>',
      ctaTitle: 'Have Approved 3D Designs or Reference Photos for Your Majlis in Khalifa City A?',
      ctaBody: 'Whether supplying an approved 3D design package, CAD drawings, BOQ, or a single inspiration photo, our craftsmen hand-shape bespoke gypsum, wall detailing, custom woodwork, and fine finishes on site. Share your approved 3D designs, drawings, or BOQ today.'
    },
    ar: {
      title: 'تنفيذ مجلس كلاسيكي فاخر في مدينة خليفة أ، أبوظبي | نسق',
      h1: 'تنفيذ مجلس كلاسيكي فاخر في مدينة خليفة أ (حوض 12)، أبوظبي',
      caption: 'صورة حقيقية من الموقع — مدينة خليفة أ (حوض 12)، أبوظبي · الطراز: مجلس كلاسيكي فاخر بتفاصيل ذهبية · الحالة: مكتمل ومسلم بالكامل · النطاق: قبة دائرية متدرجة، صرة مركزية مثبتة بالخرسانة، كرانيش مسننة وأعمدة وبانوهات مذهبة يدوياً.',
      metaInsertAfter: '<div><strong style="color:#fff;">الطراز والحالة:</strong> مجلس كلاسيكي فخم · مشروع مكتمل ومسلم بالكامل</div>',
      ctaTitle: 'هل لديك تصميم ثلاثي الأبعاد معتمد (3D) أو صور مرجعية لمجلسك في مدينة خليفة أو أبوظبي؟',
      ctaBody: 'سواء قدمت تصميماً ثلاثي الأبعاد معتمداً (3D)، أو مخططات وجدول كميات (BOQ)، أو صورة مرجعية، ينفذ حرفيونا التشكيل اليدوي للجبس والتفاصيل الجدارية والنجارة المخصصة على الواقع. شاركنا تصاميم 3D أو جدول الكميات الآن.'
    }
  },
  'villa-fitout-al-ketbi-mbz-integrity-case-study': {
    en: {
      title: 'Neoclassical Villa Fit-Out in MBZ City (Zone 30), Abu Dhabi | NASAQ',
      h1: 'Neoclassical Villa Fit-Out & Rectification in Mohammed Bin Zayed City (Zone 30), Abu Dhabi',
      caption: 'Finished Site Photo — Mohammed Bin Zayed City (Zone 30), Abu Dhabi · Style: Neoclassical Villa Fit-Out · Status: Completed in 2020 (Verified Crack-Free 7 Years On) · Scope: Structural wall crack remediation, multi-tier handcrafted gypsum ceilings, crystal chandelier bracing, rosettes & Level-5 finishing.',
      metaInsertAfter: '<div><strong style="color:#fff;">Design Style &amp; Status:</strong> Neoclassical Villa Fit-Out · Completed 2020 (7+ Yrs Intact)</div>',
      ctaTitle: 'Have Approved 3D Designs, Drawings, or BOQ for a Villa in MBZ City or Abu Dhabi?',
      ctaBody: 'Partner with an independent implementation contractor who executes approved 3D designs faithfully without hiding structural defects. Share your approved 3D designs, architectural drawings, or BOQ for a transparent itemized quotation within 24–48 hours.'
    },
    ar: {
      title: 'تشطيب فيلا نيوكلاسيك في مدينة محمد بن زايد (حوض 30)، أبوظبي | نسق',
      h1: 'تشطيب فيلا نيوكلاسيك في مدينة محمد بن زايد (حوض 30)، أبوظبي',
      caption: 'صورة حقيقية من الموقع — مدينة محمد بن زايد (حوض 30)، أبوظبي · الطراز: فيلا نيوكلاسيك · الحالة: مكتمل منذ 2020 (خالٍ من التشققات بعد 7 سنوات) · النطاق: معالجة إنشائية للشروخ، أسقف جبسية منحنية متعددة الطبقات، تدعيم ثريات كريستال ودهان Level-5.',
      metaInsertAfter: '<div><strong style="color:#fff;">الطراز والحالة:</strong> فيلا نيوكلاسيك · مكتمل منذ 2020 وبحالة ممتازة</div>',
      ctaTitle: 'هل لديك تصميم ثلاثي الأبعاد معتمد (3D) أو مخططات لفيلا في مدينة محمد بن زايد أو أبوظبي؟',
      ctaBody: 'اختر مقاول تنفيذ يحمي استثمارك وينفذ التصاميم ثلاثية الأبعاد المعتمدة (3D) والمخططات وجداول الكميات (BOQ) بأمانة هندسية مطلقة دون إخفاء أي عيوب إنشائية. شاركنا تصاميم 3D أو جدول الكميات الآن.'
    }
  },
  'al-ain-villa-fitout-al-kaabi-al-dhahir-case-study': {
    en: {
      title: 'Modern Villa Fit-Out in Al Dhahir, Al Ain, Abu Dhabi Emirate | NASAQ',
      h1: 'Modern Villa Fit-Out & Magnetic Track Lighting in Al Dhahir, Al Ain',
      caption: 'Finished Site Photo — Al Dhahir, Al Ain (Abu Dhabi Emirate) · Style: Modern Contemporary with Clean Wall Boiserie · Status: Completed December 2023 · Scope: Flush gypsum ceilings, recessed 48V magnetic LED tracks, slim perimeter mouldings & Jotun Fenomastic Level-5 painting.',
      metaInsertAfter: '<div><strong style="color:#fff;">Design Style &amp; Status:</strong> Modern Contemporary Villa · Completed December 2023</div>',
      ctaTitle: 'Have Approved 3D Designs, Drawings, or BOQ for a Modern Villa in Al Ain or Abu Dhabi?',
      ctaBody: 'Execute your modern villa approved 3D designs cleanly on site—flush ceilings, magnetic tracks, bespoke gypsum, custom woodwork, and porcelain finishes. Share your approved 3D designs, drawings, or BOQ for an itemized quotation within 24–48 hours.'
    },
    ar: {
      title: 'تشطيب فيلا مودرن في منطقة الظاهر، العين، إمارة أبوظبي | نسق',
      h1: 'تشطيب فيلا مودرن وإضاءات ماجنتيك تراك في الظاهر، العين',
      caption: 'صورة حقيقية من الموقع — منطقة الظاهر، العين (إمارة أبوظبي) · الطراز: مودرن معاصر مع بانوهات جدارية أنيقة · الحالة: مكتمل ديسمبر 2023 · النطاق: أسقف جبسية مدمجة، إضاءات ماجنتيك تراك غاطسة، بانوهات ناعمة ودهان جوتن Level-5.',
      metaInsertAfter: '<div><strong style="color:#fff;">الطراز والحالة:</strong> فيلا مودرن معاصرة · مكتمل ومسلم (ديسمبر 2023)</div>',
      ctaTitle: 'هل لديك تصميم ثلاثي الأبعاد معتمد (3D) أو مخططات لفيلا مودرن في العين أو أبوظبي؟',
      ctaBody: 'نفذ تصميمك ثلاثي الأبعاد المعتمد (3D) أو مخططاتك وجدول الكميات (BOQ) في موقع فيلتك بالعين وأبوظبي بأعلى معايير الدقة والأسعار التنافسية. شاركنا تصاميم 3D أو جدول الكميات للحصول على عرض أسعار تفصيلي.'
    }
  }
};

function walkHtml(dir, list = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkHtml(p, list);
    else if (ent.isFile() && ent.name.endsWith('.html')) list.push(p);
  }
  return list;
}

const files = walkHtml(DIST_DIR);
let globalFixed = 0;

for (const file of files) {
  let html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(DIST_DIR, file).replace(/\\/g, '/');
  const isAr = rel.startsWith('ar/') || rel === 'ar/index.html';
  const orig = html;

  // 1. Canonical 6-item Navigation
  if (isAr) {
    html = html.replace(/<nav aria-label="(?:التنقل الرئيسي|الملاحة الرئيسية)">[\s\S]*?<\/nav>/, AR_NAV);
  } else {
    html = html.replace(/<nav aria-label="Main navigation">[\s\S]*?<\/nav>/, EN_NAV);
  }

  // 2. Canonical Footer
  html = html.replace(/<footer>[\s\S]*?<\/footer>/, isAr ? AR_FOOTER : EN_FOOTER);

  // 3. Cache-busted CSS & JS
  html = html.replace(/\/style\.css(?:\?v=\d+)?/g, '/style.css?v=7');
  if (/<script src="\/app\.js(?:\?v=\d+)?" defer><\/script>/.test(html)) {
    html = html.replace(/<script src="\/app\.js(?:\?v=\d+)?" defer><\/script>/g, '<script src="/app.js?v=2" defer></script>');
  } else if (html.includes('</head>')) {
    html = html.replace('</head>', '<script src="/app.js?v=2" defer></script></head>');
  }

  // 4. Fix white FAQ heading contrast bug inside .section.pale
  html = html.replace(
    /(<section class="section pale"[^>]*id="faq"[^>]*>\s*<h3[^>]*style="[^"]*)color:\s*#fff;?([^"]*")/gi,
    '$1color:#181918;$2'
  );

  // 5. Case study specific updates
  for (const [slug, langs] of Object.entries(CASE_UPDATES)) {
    if (rel === `insights/${slug}/index.html` || rel === `ar/insights/${slug}/index.html`) {
      const lang = rel.startsWith('ar/') ? 'ar' : 'en';
      const cfg = langs[lang];

      html = html.replace(/<title>[^<]+<\/title>/, `<title>${cfg.title}</title>`);
      html = html.replace(/<meta property="og:title" content="[^"]+">/, `<meta property="og:title" content="${cfg.title}">`);
      html = html.replace(/<meta name="twitter:title" content="[^"]+">/, `<meta name="twitter:title" content="${cfg.title}">`);
      html = html.replace(/"headline":\s*"[^"]+"/, `"headline": "${cfg.h1}"`);
      html = html.replace(/"dateModified":\s*"[^"]+"/, `"dateModified": "2026-12-09T18:00:00+04:00"`);
      html = html.replace(/<h1>[\s\S]*?<\/h1>/, `<h1>${cfg.h1}</h1>`);

      // Finished site photo caption right beneath article-featured-img (idempotent via marker class)
      html = html.replace(/<p class="nasaq-hero-caption"[^>]*>[\s\S]*?<\/p>\s*/g, '');
      html = html.replace(
        /(<img[^>]*class="article-featured-img"[^>]*>)/,
        `$1<p class="nasaq-hero-caption" style="font-size:13px;color:#62635d;margin:-18px 0 24px 0;line-height:1.55;">${cfg.caption}</p>`
      );

      // Extra Style / Completion Status summary strip or field (comment-delimited for idempotency)
      html = html.replace(/<!-- NASAQ-EXTRA-SUMMARY-START -->[\s\S]*?<!-- NASAQ-EXTRA-SUMMARY-END -->/g, '');
      if (cfg.extraSummaryHtml) {
        html = html.replace(
          /(<div class="callout"[^>]*margin-bottom:35px;[^>]*>[\s\S]*?<span[^>]*>— [^<]+<\/span>)\s*(<\/div>)/,
          `$1<!-- NASAQ-EXTRA-SUMMARY-START -->${cfg.extraSummaryHtml}<!-- NASAQ-EXTRA-SUMMARY-END -->$2`
        );
      } else if (cfg.metaInsertAfter && !html.includes('Design Style &amp; Status') && !html.includes('الطراز والحالة:')) {
        html = html.replace(
          /(<div style="display:grid;grid-template-columns:repeat\(auto-fit, minmax\(220px, 1fr\)\);gap:16px;font-size:14px;color:#d8d9d0;">)/,
          `$1\n          ${cfg.metaInsertAfter}`
        );
      }

      // Standardize bottom CTA headline, body inviting 3D/drawings/BOQ, and exact button label
      const lastCalloutIdx = html.lastIndexOf('<div class="callout"');
      if (lastCalloutIdx !== -1) {
        const before = html.slice(0, lastCalloutIdx);
        let tail = html.slice(lastCalloutIdx);
        tail = tail.replace(/<h4[^>]*>[\s\S]*?<\/h4>/, `<h4 style="color:var(--bronze);font-size:18px;">${cfg.ctaTitle}</h4>`);
        tail = tail.replace(/<p[^>]*>[\s\S]*?<\/p>/, `<p style="color:#d8d9d0;margin-top:6px;line-height:1.7;">${cfg.ctaBody}</p>`);
        if (lang === 'en') {
          tail = tail.replace(/<a class="button" href="\/contact\/">[^<]+<\/a>/, '<a class="button" href="/contact/">Request an itemized quotation</a>');
        } else {
          tail = tail.replace(/<a class="button" href="\/ar\/contact\/">[^<]+<\/a>/, '<a class="button" href="/ar/contact/">طلب عرض أسعار تفصيلي</a>');
        }
        html = before + tail;
      }
    }
  }

  // 6. Keep OG/Twitter title & desc synced on Homepages + Legal Name consistency sitewide
  if (rel === 'index.html' || rel === 'ar/index.html') {
    const t = (html.match(/<title>([^<]+)<\/title>/) || [])[1];
    const d = (html.match(/<meta name="description" content="([^"]+)">/) || [])[1];
    if (t) {
      html = html.replace(/<meta property="og:title" content="[^"]+">/, `<meta property="og:title" content="${t}">`);
      html = html.replace(/<meta name="twitter:title" content="[^"]+">/, `<meta name="twitter:title" content="${t}">`);
    }
    if (d) {
      html = html.replace(/<meta property="og:description" content="[^"]+">/, `<meta property="og:description" content="${d}">`);
      html = html.replace(/<meta name="twitter:description" content="[^"]+">/, `<meta name="twitter:description" content="${d}">`);
    }
  }
  html = html.replace(/NASAQ Interior Design Implementation Works LLC/g, 'NASAQ Interior Design Implementation Works – L.L.C – S.P.C');
  html = html.replace(/شركة نسق لأعمال تنفيذ التصميم الداخلي ذ\.م\.م/g, 'شركة نسق لأعمال تنفيذ التصميم الداخلي شركة الشخص الواحد ذ.م.م');

  if (html !== orig) {
    fs.writeFileSync(file, html, 'utf8');
    globalFixed++;
  }
}

console.log(`✅ Standardized ${globalFixed} of ${files.length} HTML files across dist/.`);
