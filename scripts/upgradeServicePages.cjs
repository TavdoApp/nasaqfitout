/**
 * NASAQ FITOUT - Upgrade All 9 Core Service Pages (EN + AR = 18 Pages)
 *
 * Solves GSC Thin-Content Drops (#45-#99) by transforming 340-word boilerplate templates
 * into 850-1100+ word conversion-engineered authority landing pages patterned on the
 * top-performing wall-mouldings-boiserie service page (#5.7).
 *
 * - Adds real project photography & verified case study links
 * - Adds technical BOQ & specification matrices (ASTM, ADCD, TAMM, Aldar/Provis NOC)
 * - De-cannibalizes /services/interior-partitions/ from /insights/acoustic-drywall-soundproofing-uae/
 * - Safe & idempotent: replaces clean marker block before <section class="section faq-section">
 */

const fs = require('fs');
const path = require('path');

const DIST_DIR = path.join(__dirname, '..', 'dist');
const MARKER_START = '<!-- NASAQ-SERVICE-ENRICHED-V2-START -->';
const MARKER_END = '<!-- NASAQ-SERVICE-ENRICHED-V2-END -->';

const SERVICES_DATA = {
  'villa-fit-out': {
    en: {
      title: 'Luxury Villa Fit-Out in Abu Dhabi (Modern, Neoclassical & Classical) | NASAQ',
      desc: 'Abu Dhabi luxury villa fit-out contractor executing approved 3D designs on site. Hand-shaped bespoke gypsum, architectural wall detailing, custom woodwork, porcelain finishes & full interiors.',
      eyebrowShowcase: 'Completed Abu Dhabi Villas · Modern, Neoclassical & Classical',
      headingShowcase: 'Approved 3D designs & drawings executed on site.',
      subShowcase: 'From hand-shaped bespoke gypsum and architectural wall mouldings to custom woodwork and porcelain finishes—inspect our completed Abu Dhabi & Al Ain villas across all three styles (<a href="/completed-projects/" style="color:#764d20;font-weight:700;text-decoration:underline;">View full portfolio →</a>).',
      photos: [
        { src: '/assets/saadiyat-sde3-project/neoclassical-double-height-boiserie-wall.jpg', alt: 'Completed Saadiyat Island SDE3 neoclassical villa salon with hand-shaped fluted columns and Corinthian capitals', caption: '<strong>Saadiyat Island (SDE3) · Neoclassical · Completed:</strong> Hand-shaped solid Moroccan gypsum columns, Corinthian capitals & double-height boiserie built on site.', link: '/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/', linkText: 'Read Saadiyat SDE3 Case Study →' },
        { src: '/assets/yas-noya-project/curved-ceiling-rosettes-ac-slots.jpg', alt: 'Completed Yas Island Noya YN7 modern villa curved gypsum ceiling and black linear AC diffusers', caption: '<strong>Yas Island Noya (YN7) · Modern Transitional · Completed:</strong> Executed from client engineer MD drawings—curved gypsum ceiling trays, black AC slots & staircase boiserie.', link: '/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'Read Yas Noya Case Study →' },
        { src: '/assets/al-bateen-palace/monumental-circular-dome-arched-windows.jpg', alt: 'Completed Al Bateen classical palatial villa circular hand-cast dome ceiling delivered in 2019', caption: '<strong>Al Bateen, Abu Dhabi · Classical · Completed 2019:</strong> Monumental hand-cast circular ceiling dome & palatial foyer plasterwork—verified crack-free 7+ years on.', link: '/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/', linkText: 'Read Al Bateen Case Study →' },
        { src: '/assets/khalifa-city-majlis/grand-khalifa-city-majlis-completed.jpg', alt: 'Completed Khalifa City A Sector 12 classical majlis with bespoke gilded boiserie and hand-carved acanthus dome', caption: '<strong>Khalifa City A (Sector 12) · Classical Majlis · Completed:</strong> Built directly from client reference photos with bespoke gilded wall detailing & hand-carved ceiling dome.', link: '/insights/khalifa-city-luxury-majlis-al-ameri-case-study/', linkText: 'Read Khalifa City Case Study →' },
        { src: '/assets/alketbi-project/curved-tiered-ceiling-room.jpg', alt: 'Completed MBZ City Zone 30 neoclassical villa ceiling and wall finishing after 7 years', caption: '<strong>MBZ City (Zone 30) · Neoclassical · Completed 2020:</strong> Full interior fit-out delivering structural crack rectification & multi-tier bespoke ceilings lasting 7+ years.', link: '/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/', linkText: 'Read MBZ Zone 30 Case Study →' },
        { src: '/assets/alkaabi-project/magnetic-track-lights-ceiling.jpg', alt: 'Completed Al Ain Al Dhahir modern villa recessed magnetic LED track ceiling and wall mouldings', caption: '<strong>Al Ain (Al Dhahir) · Modern · Completed 2023:</strong> Contemporary recessed magnetic track lighting, Level-5 wall finishing & clean architectural ceiling profiles.', link: '/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/', linkText: 'Read Al Ain Case Study →' }
      ],
      tableHeading: '3D-to-Site Villa Execution Matrix (Modern, Neoclassical & Classical)',
      tableLead: 'Taking your approved 3D renders, CAD drawings, or BOQ to turnkey on-site execution across Abu Dhabi villa communities.',
      headers: ['Villa Style & Scope', 'Craftsmanship, Materials & 3D Execution', 'Typical UAE Rate / Timeline', 'Developer & Authority Approvals'],
      rows: [
        ['Modern & Contemporary Villas (Noya / Yas Acres / Al Ain)', 'Laser-measured site execution of approved 3D designs: shadow-gap flush ceilings, magnetic LED tracks, custom fluted timber woodwork, large-format porcelain slab installation & Jotun Level-5 walls.', 'AED 350 – 850 / sqft · 3 to 6 Weeks', 'Aldar, Provis & Modon Community Gate Passes, MD Submittals & NOCs'],
        ['Neoclassical Villas & Salons (Saadiyat SDE3 / MBZ)', 'On-site bespoke gypsum cornices, double-height wall boiserie detailing, Corinthian pilasters, solid cast plaster panels braced on galvanized frames & porcelain marble-look backdrops.', 'AED 450 – 1,200+ / sqft · 2 to 5 Weeks', 'ADM / TAMM Minor Works, ADCD Fire-Rated Specs & 150 kg Chandelier Bracing'],
        ['Classical Majlis & Palatial Residences (Al Bateen / Khalifa City)', 'Hand-carved domes, Moroccan solid cast plaster (100-year life), gilded acanthus mouldings, custom decorative timber doors/wall panelling & porcelain/marble floor coordination.', 'Itemized BOQ · 3 to 8 Weeks', 'Zero-damage marble site protection & structural crack remediation']
      ],
      calloutTitle: 'Have an Approved 3D Design, Drawings, or BOQ for Your Villa?',
      calloutBody: 'Whether you already hold complete 3D renders from an architectural studio or reference photos for a modern, neoclassical, or classical villa in Abu Dhabi, NASAQ executes the full fit-out on site—hand-shaped gypsum, architectural wall detailing, custom woodwork, and porcelain finishes. Share your approved 3D designs, drawings, or BOQ for an itemized quotation within 24–48 hours.',
      relatedLinks: [
        { href: '/completed-projects/', label: 'View All Completed Projects →' },
        { href: '/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/', label: 'Saadiyat SDE3 Neoclassical Villa' },
        { href: '/insights/yas-island-noya-villa-fitout-yn7-case-study/', label: 'Yas Island Noya Modern Villa' },
        { href: '/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/', label: 'Al Bateen Classical Villa' }
      ]
    },
    ar: {
      title: 'تنفيذ ديكور وفيت آوت الفلل الفاخرة في أبوظبي (مودرن، نيوكلاسيك، كلاسيك) | نسق',
      desc: 'مقاول تنفيذ وتشطيب الفلل الفاخرة في أبوظبي من التصاميم ثلاثية الأبعاد المعتمدة (3D). تشكيل جبس يدوي، تفاصيل جدارية معمارية، نجارة مخصصة، بورسلان، وتشطيب متكامل.',
      eyebrowShowcase: 'فلل منفذة وموثقة في أبوظبي · مودرن، نيوكلاسيك وكلاسيك',
      headingShowcase: 'ننفذ تصاميم 3D المعتمدة والمخططات واقعياً في الموقع.',
      subShowcase: 'من التشكيل اليدوي للجبس والتفاصيل الجدارية إلى النجارة المخصصة وتركيب البورسلان — استعرض فللنا المكتملة في السعديات، ياس نويا، البطين، مدينة خليفة، محمد بن زايد والعين (<a href="/ar/completed-projects/" style="color:#764d20;font-weight:700;text-decoration:underline;">كافة المشاريع المنفذة ←</a>).',
      photos: [
        { src: '/assets/saadiyat-sde3-project/neoclassical-double-height-boiserie-wall.jpg', alt: 'صورة موقع حقيقية لفيلا نيوكلاسيك منفذة في جزيرة السعديات SDE3 بأبوظبي بأعمدة مخددة وجبس مغربي', caption: '<strong>جزيرة السعديات (SDE3) · نيوكلاسيك · مكتمل:</strong> تشكيل يدوي 100% للجبس المغربي المصمت، أعمدة كورنثية وبانوهات بارتفاع مزدوج بالموقع.', link: '/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/', linkText: 'شاهد دراسة حالة السعديات ←' },
        { src: '/assets/yas-noya-project/curved-ceiling-rosettes-ac-slots.jpg', alt: 'صورة موقع حقيقية لفيلا مودرن في جزيرة ياس نويا YN7 بأسقف جبسية منحنية وفتحات تكييف خطية سوداء', caption: '<strong>جزيرة ياس نويا (YN7) · مودرن ترانزيشنال · مكتمل:</strong> تنفيذ مخططات وملفات MD المعتمدة للمهندس: أسقف منحنية، مخارج تكييف خطية وبانوهات درج.', link: '/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'شاهد مشروع ياس نويا ←' },
        { src: '/assets/al-bateen-palace/monumental-circular-dome-arched-windows.jpg', alt: 'صورة موقع حقيقية لقبة جبسية عملاقة منفذة يدوياً في قصر البطين بأبوظبي منذ 2019', caption: '<strong>البطين، أبوظبي · طراز كلاسيكي ملكي · تسليم 2019:</strong> قبة دائرية مصبوبة يدوياً ومدخل بارتفاع مزدوج خالٍ تماماً من الشروخ بعد 7 سنوات.', link: '/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/', linkText: 'شاهد مشروع البطين ←' },
        { src: '/assets/khalifa-city-majlis/grand-khalifa-city-majlis-completed.jpg', alt: 'صورة موقع حقيقية لمجلس كلاسيكي فاخر مكتمل في مدينة خليفة أ حوض 12 بإطارات مذهبة وقبة يدوية', caption: '<strong>مدينة خليفة أ (حوض 12) · مجلس كلاسيكي · مكتمل:</strong> تحويل صورة مرجعية إلى مجلس متكامل مع لمسات مذهبة وقبة جبسية منحوتة يدوياً.', link: '/ar/insights/khalifa-city-luxury-majlis-al-ameri-case-study/', linkText: 'شاهد مجلس مدينة خليفة ←' },
        { src: '/assets/alketbi-project/curved-tiered-ceiling-room.jpg', alt: 'صورة موقع حقيقية لأسقف وتشطيبات فيلا نيوكلاسيك في مدينة محمد بن زايد حوض 30 منذ 2020', caption: '<strong>مدينة محمد بن زايد (حوض 30) · نيوكلاسيك · تسليم 2020:</strong> تشطيب فيلا متكامل ومعالجة إنشائية للجدران لتدوم بجودتها الجديدة لأكثر من 7 سنوات.', link: '/ar/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/', linkText: 'شاهد مشروع محمد بن زايد ←' },
        { src: '/assets/alkaabi-project/magnetic-track-lights-ceiling.jpg', alt: 'صورة موقع حقيقية لإضاءات ماجنتيك تراك حديثة وبانوهات مودرن في فيلا الظاهر بالعين', caption: '<strong>العين (الظاهر) · طراز مودرن · تسليم 2023:</strong> إضاءات ماجنتيك تراك غاطسة، أسقف حديثة نظيفة وبانوهات مودرن بتشطيب فائق النعومة.', link: '/ar/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/', linkText: 'شاهد مشروع العين ←' }
      ],
      tableHeading: 'مصفوفة تنفيذ الفلل من التصميم ثلاثي الأبعاد (مودرن، نيوكلاسيك، كلاسيك)',
      tableLead: 'استلام تصاميم 3D المعتمدة والمخططات وجداول الكميات لتنفيذها بالكامل على أرض الواقع في أبوظبي والعين.',
      headers: ['طراز ونطاق الفيلا', 'الحرفية والمواد وتنفيذ 3D', 'التكلفة التقديرية والمدة', 'التراخيص والمجمعات المشمولة'],
      rows: [
        ['الفلل المودرن والمعاصرة (ياس نويا / ياس أيكرز / العين)', 'تطبيق دقيق لتصاميم 3D المعتمدة بالليزر: أسقف Shadow-Gap، إضاءات ماجنتيك تراك، نجارة خشبية مضلعة، تركيب البورسلان للألواح الكبيرة، ودهانات جوتن Level-5.', '350 – 850 درهم/قدم² · 3 إلى 6 أسابيع', 'تصاريح الدار (Aldar) وبروفيس ومدن وموافقات MD'],
        ['الفلل النيوكلاسيك والصالونات الكبرى (السعديات SDE3 / MBZ)', 'كرانيش جبسية منحوتة بالموقع، بانوهات بارتفاع مزدوج، أعمدة مخددة وتيجان كورنثية، جبس مصمت بهياكل حديدية مجلفنة وتكسيات بورسلان.', '450 – 1,200+ درهم/قدم² · 2 إلى 5 أسابيع', 'بلدية أبوظبي (TAMM) والدفاع المدني وتدعيم الثريات (150 كجم)'],
        ['المجالس الكلاسيكية والقصور (البطين / مدينة خليفة)', 'قباب يدوية محفورة، جبس مغربي بلدي مصمت (عمر +100 عام)، زخارف مذهبة، أبواب وتكسيات خشبية مخصصة وتنسيق أرضيات البورسلان والرخام.', 'حسب جدول الكميات · 3 إلى 8 أسابيع', 'حماية شاملة للرخام ومعالجة الشروخ من الجذور']
      ],
      calloutTitle: 'هل لديك تصميم ثلاثي الأبعاد معتمد (3D) أو مخططات أو جدول كميات لفيلتك؟',
      calloutBody: 'نحول تصميمك ثلاثي الأبعاد المعتمد أو صورك المرجعية إلى واقع مبني على الطراز المودرن أو النيوكلاسيك أو الكلاسيك: تشكيل جبس يدوي، تفاصيل جدارية، نجارة مخصصة وتشطيبات البورسلان. شاركنا تصاميم 3D أو المخططات أو جدول الكميات (BOQ) لطلب عرض أسعار تفصيلي خلال 24-48 ساعة.',
      relatedLinks: [
        { href: '/ar/completed-projects/', label: 'استعرض كافة المشاريع المنفذة ←' },
        { href: '/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/', label: 'فيلا السعديات SDE3 النيوكلاسيك' },
        { href: '/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/', label: 'فيلا ياس نويا المودرن' },
        { href: '/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/', label: 'قصر البطين الكلاسيكي' }
      ]
    }
  },

  'interior-fit-out': {
    en: {
      title: 'Turnkey Interior Fit-Out Contractor Abu Dhabi & Dubai | NASAQ',
      desc: 'Authorized Interior Design Implementation & Fit-Out Contractor in Abu Dhabi & UAE. Turning CAD blueprints, 3D renders, or inspiration photos into TAMM/ADCD-approved spaces.',
      eyebrowShowcase: 'Execution Proof Across All Project Types',
      headingShowcase: 'From 3D concepts & photos to laser-precise handovers.',
      subShowcase: 'Whether managing complete Material Dossier (MD) engineering submittals in Yas Island or 72-hour apartment builds in Saadiyat, NASAQ bridges design intent and site reality.',
      photos: [
        { src: '/assets/yas-noya-project/sunlit-salon-stepped-ceiling-cove.jpg', alt: 'Sunlit salon in Yas North YN7 Noya villa with stepped ceiling cove and concealed curtain pockets', caption: 'Yas Island Noya (YN7) — Complete CAD execution, MD submittals & sunlit perimeter coves.', link: '/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'Inspect Yas Noya Project →' },
        { src: '/assets/saadiyat-project/after-tv-wall-close-up-led.jpg', alt: 'Illuminated TV feature wall with hidden LED lighting and boiserie completed in 72 hours in Saadiyat Island', caption: 'Saadiyat Island Soho — Photo-to-reality living room transformation delivered in 72 hours.', link: '/insights/saadiyat-island-72-hour-fit-out-case-study/', linkText: 'Inspect 72-Hour Case Study →' },
        { src: '/assets/alkaabi-project/modern-rectangular-track-boiserie-room.jpg', alt: 'Modern villa room in Al Ain Al Dhahir featuring flush magnetic tracks and painted wall frames', caption: 'Al Ain Al Dhahir — Turnkey villa fit-out combining sleek lighting tracks & crisp boiserie.', link: '/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/', linkText: 'Inspect Al Ain Handover →' }
      ],
      tableHeading: 'Complete Fit-Out Implementation & Approval Workflow',
      tableLead: 'How NASAQ delivers predictable quality without contractor delays or hidden BOQ variations.',
      headers: ['Implementation Stage', 'NASAQ Site Deliverable', 'Technical Standard Enforced', 'Timeline Benchmark'],
      rows: [
        ['1. Site Audit & Shop Drawings', '3D laser millimeter scan, MEP clash check & itemized Material Dossier (MD file) submittal.', 'Zero spatial tolerance errors; full alignment with structural beams & chilled water risers.', '24 – 48 Hours'],
        ['2. Permits & Authority NOCs', 'Landlord gate passes, ADM / TAMM minor works permitting & Civil Defence (ADCD) coordination.', 'Compliant Type-X fire separation, sprinkler spacing & emergency egress sign-off.', '3 – 7 Working Days'],
        ['3. Core Fit-Out & Finishing', '0.6mm galvanized framing, Knauf gypsum, Rockwool acoustics, MEP mods, Jotun Level-5 paint.', 'Anti-crack fiberglass mesh tape, laser elevation checks & HEPA dust-free cleaning.', '3 Days (Suites) to 6 Weeks (Full)']
      ],
      calloutTitle: 'Turn Any Inspiration Photo or Consultant Drawing into Reality',
      calloutBody: 'Many clients get overcharged when consultants outsource site work to sub-tier crews. Hire NASAQ directly for transparent BOQ pricing, full engineering advocacy, and zero compromises on site materials.',
      relatedLinks: [
        { href: '/insights/interior-design-vs-fit-out-implementation/', label: 'Design Consultant vs. Fit-Out Contractor Guide' },
        { href: '/insights/abu-dhabi-fit-out-approvals-noc-guide/', label: 'TAMM, ADM & ADCD Approvals Manual' },
        { href: '/insights/best-interior-design-companies-uae/', label: 'Top Fit-Out Contractors & UAE Cost Benchmarks' }
      ]
    },
    ar: {
      title: 'مقاول فيت آوت وتنفيذ التصميم الداخلي المتكامل في أبوظبي والإمارات | نسق',
      desc: 'شركة تنفيذ تصميم داخلي ومقاول فيت آوت معتمد في أبوظبي ودبي. نحول المخططات الهندسية، تصاميم 3D، أو الصور الملهمة إلى واقع مطابق لموافقات بلدية أبوظبي والدفاع المدني.',
      eyebrowShowcase: 'إثبات التنفيذ الفعلي عبر الإمارات',
      headingShowcase: 'من المخططات ثلاثية الأبعاد والصور إلى التسليم النهائي الدقيق.',
      subShowcase: 'سواء من خلال إدارة ملفات اعتماد المواد (MD) لمهندسين في جزيرة ياس أو تسليم مشاريع السعديات خلال 72 ساعة، نضمن تطابق الواقع مع المخطط.',
      photos: [
        { src: '/assets/yas-noya-project/sunlit-salon-stepped-ceiling-cove.jpg', alt: 'صالة فيلا مشمسة في نويا جزيرة ياس مع أسقف متدرجة وإضاءة مخفية وصناديق ستائر', caption: 'جزيرة ياس نويا (YN7) — تنفيذ مخططات المهندس الكاملة واعتماد ملفات المواد (MD).', link: '/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'شاهد مشروع نويا ياس ←' },
        { src: '/assets/saadiyat-project/after-tv-wall-close-up-led.jpg', alt: 'جدار تلفاز مضاء بإضاءة LED مخفية وبانوهات كلاسيكية في جزيرة السعديات خلال 72 ساعة', caption: 'سوهو جزيرة السعديات — تحويل صور الإلهام إلى واقع مكتمل خلال 3 أيام فقط.', link: '/ar/insights/saadiyat-island-72-hour-fit-out-case-study/', linkText: 'شاهد دراسة حالة 72 ساعة ←' },
        { src: '/assets/alkaabi-project/modern-rectangular-track-boiserie-room.jpg', alt: 'تشطيب حديث للغرف بإضاءات الماجنتيك تراك وبانوهات الجدران في الظاهر بالعين', caption: 'منطقة الظاهر بالعين — فيت آوت متكامل يدمج الإضاءة الحديثة مع دهانات Level-5.', link: '/ar/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/', linkText: 'شاهد مشروع العين ←' }
      ],
      tableHeading: 'مسار تنفيذ الفيت آوت والاعتمادات الهندسية في الإمارات',
      tableLead: 'كيف تضمن نسق تسليماً منضبطاً بدون تأخير المقاولين أو فواتير إضافية مفاجئة.',
      headers: ['مرحلة التنفيذ', 'مخرجات نسق في الموقع', 'المعيار الهندسي المعتمد', 'الجدول الزمني'],
      rows: [
        ['1. المسح بالليزر واعتماد المواد', 'رفع مقاسات بالليزر، فحص تعارضات MEP، وتقديم ملف اعتماد المواد (MD Submittal).', 'تطابق مليمتري للأبعاد مع الكمرات الخرسانية وتمديدات المياه والتكييف.', '24 – 48 ساعة'],
        ['2. التصاريح وشهادات عدم الممانعة', 'تصاريح دخول المجمع، موافقات الأعمال البسيطة عبر منصة تم (TAMM)، والدفاع المدني.', 'التزام تام بألواح الحريق المعتمدة Type-X واشتراطات السلامة.', '3 – 7 أيام عمل'],
        ['3. التنفيذ الميداني والتسليم', 'هياكل مجلفنة 0.6 ملم، جبس كناوف، عزل صوتي، دهانات جوتن Level-5 وتنظيف HEPA.', 'معالجة الشروخ بشريط الفايبر جلاس وتسليم خالٍ من الملاحظات والغبار.', '3 أيام (غرف) إلى 6 أسابيع']
      ],
      calloutTitle: 'حوّل أي صورة إلهام أو مخطط تصميم إلى حقيقة ملموسة',
      calloutBody: 'يتضرر الكثير من الملاك عندما يسند المكتب المصمم أعمال الموقع لمقاولي باطن عشوائيين. تعاقد مباشرة مع مقاول التنفيذ المعتمد (نسق) لضمان الشفافية وجودة كل مسمار ولوح جبس.',
      relatedLinks: [
        { href: '/ar/insights/interior-design-vs-fit-out-implementation/', label: 'الفرق بين المصمم الداخلي ومقاول التنفيذ' },
        { href: '/ar/insights/abu-dhabi-fit-out-approvals-noc-guide/', label: 'دليل تصاريح منصة تم والدفاع المدني في أبوظبي' },
        { href: '/ar/insights/best-interior-design-companies-uae/', label: 'دليل أفضل شركات الفيت آوت والأسعار 2026' }
      ]
    }
  },

  'gypsum-board-works': {
    en: {
      title: 'Architectural Gypsum Board Works Contractor Abu Dhabi & UAE | NASAQ',
      desc: 'ASTM C1396 gypsum board contractor in Abu Dhabi & Dubai. Moisture-resistant wet-zone ceilings, Level-5 anti-crack jointing, fluted columns & bespoke plaster cornices built to last decades.',
      eyebrowShowcase: 'Multi-Year Anti-Crack Craftsmanship',
      headingShowcase: 'Gypsum installations still flawless 7+ years after handover.',
      subShowcase: 'Cheap gypsum sags and cracks within months under UAE AC humidity shifts. See our field-proven structural gypsum work in Al Bateen, MBZ City, and Yas Island.',
      photos: [
        { src: '/assets/al-bateen-palace/artisans-hand-crafting-circular-dome.jpg', alt: 'NASAQ master gypsum artisans constructing monumental circular ceiling dome in Al Bateen', caption: 'Al Bateen Villa (2019) — Double-layer reinforced dome and handcrafted perimeter moldings.', link: '/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/', linkText: 'Read Al Bateen 7-Year Proof →' },
        { src: '/assets/alketbi-project/curved-tiered-ceiling-room.jpg', alt: 'Multi-tiered curved gypsum ceiling in MBZ City Zone 30 still crisp after 7 years', caption: 'MBZ City Zone 30 (2020) — Crack-proof framing and moisture-resistant board assembly.', link: '/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/', linkText: 'Read MBZ Zone 30 Story →' },
        { src: '/assets/yas-noya-project/bedroom-boiserie-ceiling-rosette.jpg', alt: 'Master bedroom sculpted floral rosette and cornice molding in Yas Noya YN7', caption: 'Yas Island Noya (YN7) — Precision floral rosettes and perimeter cornice alignment.', link: '/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'Inspect Yas Noya Details →' }
      ],
      tableHeading: 'Gypsum Board Material & Framing Specifications',
      tableLead: 'Why NASAQ gypsum installations withstand thermal expansion and HVAC condensation without hairline cracks.',
      headers: ['Gypsum System Component', 'NASAQ Mandatory Specification', 'Cheap Contractor Trap', 'Why It Matters in the UAE'],
      rows: [
        ['Board Grade & Core', 'Knauf / USG Boral ASTM C1396 12.5mm–15mm Regular, Green MR (Wet Areas) & Pink FR (Fire).', 'Thin 9mm off-brand standard boards in humid baths & AC plenums.', 'Prevents moisture sagging, mold growth, and delamination.'],
        ['Galvanized Steel Sub-Frame', '0.55mm – 0.70mm heavy-duty GI channels @ 400mm centers + threaded slab rod hangers.', 'Ultra-thin 0.35mm C-studs hung with bendable tie wires.', 'Eliminates ceiling waves, bowing, and anchor pull-out.'],
        ['Joint & Surface Finish', 'Alkali-resistant fiberglass mesh tape + 3 skim coats (ASTM C840 Level-5) + Jotun primer.', 'Paper-free filler smeared in 1 pass directly under gloss spotlights.', 'Zero visible seams under grazing linear LED lights.']
      ],
      calloutTitle: 'Save Existing Homes from Bad Contractor Gypsum Failures',
      calloutBody: 'On our MBZ Zone 30 handover, previous contractors asked us to cover cracked walls with drywall instead of fixing structural joints—we refused and protected the client. Expect that exact integrity on your site.',
      relatedLinks: [
        { href: '/insights/prevent-gypsum-ceiling-cracks-uae/', label: 'Engineering Guide: Preventing Gypsum Cracks in UAE' },
        { href: '/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/', label: 'Saadiyat SDE3 Solid Plaster & Cornice Case Study' },
        { href: '/services/false-ceilings/', label: 'Explore False Ceiling Systems' }
      ]
    },
    ar: {
      title: 'مقاول أعمال الجبس بورد والديكورات الجبسية في أبوظبي والإمارات | نسق',
      desc: 'مقاول متخصص في تنفيذ ألواح الجبس بورد المعتمدة المقاومة للرطوبة والحريق في أبوظبي ودبي. هياكل معدنية سميكة 0.6 ملم وتشطيب Level-5 مقاوم للتشققات يدوم 7+ سنوات.',
      eyebrowShowcase: 'جودة جبس تصمد أكثر من 7 سنوات',
      headingShowcase: 'أسقف وأعمال جبس بورد بلا شرخ واحد بعد 7 سنوات.',
      subShowcase: 'الجبس الرخيص يتقوس ويتشقق خلال أشهر بسبب فروق حرارة التكييف والرطوبة. شاهد مشاريعنا القائمة في البطين، مدينة محمد بن زايد، وجزيرة ياس.',
      photos: [
        { src: '/assets/al-bateen-palace/artisans-hand-crafting-circular-dome.jpg', alt: 'فنيو نسق يشكلون قبة جبسية دائرية متقنة في قصر بالبطين بأبوظبي', caption: 'فيلا البطين (منذ 2019) — قبة جبسية مدعمة بهيكل مزدوج متماسك منذ 7 سنوات.', link: '/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/', linkText: 'شاهد إثبات البطين ←' },
        { src: '/assets/alketbi-project/curved-tiered-ceiling-room.jpg', alt: 'سقف جبس بورد متدرج ومنحني في مدينة محمد بن زايد حوض 30 سليم تماماً منذ 2020', caption: 'محمد بن زايد حوض 30 (2020) — هياكل مجلفنة ثقيلة وألواح كناوف ضد الرطوبة.', link: '/ar/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/', linkText: 'شاهد قصة نجاح حوض 30 ←' },
        { src: '/assets/yas-noya-project/bedroom-boiserie-ceiling-rosette.jpg', alt: 'صرة جبسية زخرفية وكورنيش سقف في غرفة نوم رئيسية بجزيرة ياس نويا', caption: 'جزيرة ياس نويا (YN7) — صرر زخرفية دقيقة وتنفيذ متناسق للكرانيش.', link: '/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'شاهد تفاصيل ياس نويا ←' }
      ],
      tableHeading: 'مقارنة مواصفات الجبس بورد: معايير نسق مقابل الأعمال التجارية الرخيصة',
      tableLead: 'كيف تتحمل أسقف نسق تغيرات الرطوبة والضغط الحراري في الإمارات دون أي تشققات.',
      headers: ['عنصر نظام الجبس', 'مواصفات نسق الإلزامية', 'فخ المقاول الرخيص', 'الأثر الميداني في مناخ الإمارات'],
      rows: [
        ['نوع وسماكة الألواح', 'ألواح كناوف / يو إس جي بسماكة 12.5–15 ملم، مقاومة للرطوبة (أخضر) والحريق (وردي).', 'ألواح تجارية رقيقة 9 ملم غير مقاومة لرطوبة المكيفات.', 'منع تقوس السقف والعفن وتلف الطبقات الداخلية.'],
        ['الهيكل المعدني المجلفن', 'جسور وأوميجا 0.55–0.70 ملم بمسافات 40 سم + تيش تعليق فولاذي بالسقف.', 'حديد خفيف 0.35 ملم مع أسلاك تعليق قابلة للانثناء.', 'سطح مستوٍ تماماً بدون تموجات أو هبوط مستقبلي.'],
        ['المعجون وتشطيب الفواصل', 'شريط فايبر جلاس ضد التمدد + 3 طبقات معجون Level-5 + أساس جوتن.', 'معجون عادي بدون شريط تقوية وبمرور واحد فقط.', 'اختفاء الفواصل نهائياً تحت إضاءات الليد الخطية المباشرة.']
      ],
      calloutTitle: 'احمِ منزلك من أخطاء الجبس المتكررة وإخفاء العيوب',
      calloutBody: 'في مشروع محمد بن زايد حوض 30، رفضنا طلب المقاول السابق إخفاء شروخ الجدران بألواح الجبس وكشفناها للمالك. هذه هي الأمانة الهندسية التي تلتزم بها نسق في كل موقع.',
      relatedLinks: [
        { href: '/ar/insights/prevent-gypsum-ceiling-cracks-uae/', label: 'الدليل الهندسي لمنع شروخ الأسقف الجبسية' },
        { href: '/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/', label: 'مشروع السعديات SDE3 للجبس الصب المتقن' },
        { href: '/ar/services/false-ceilings/', label: 'استكشف خدمات الأسقف المعلقة' }
      ]
    }
  },

  'false-ceilings': {
    en: {
      title: 'Architectural False Ceilings & LED Cove Contractor Abu Dhabi | NASAQ',
      desc: 'False ceiling installation in Abu Dhabi & Dubai. Shadow gaps, curved stepped bulkheads, magnetic track channels, AC linear slot diffusers & 150 kg chandelier steel framing.',
      eyebrowShowcase: 'Precision Ceiling Architecture',
      headingShowcase: 'Concealed AC slots, shadow gaps & lighting built as one system.',
      subShowcase: 'Our site teams coordinate suspended ceilings directly against HVAC ducting, fire sprinklers, and structural load brackets—delivering hotel-grade geometry across Abu Dhabi villas and offices.',
      photos: [
        { src: '/assets/yas-noya-project/curved-ceiling-rosettes-ac-slots.jpg', alt: 'Concentric curved false ceiling tray with black linear AC slots in Yas Island Noya', caption: 'Yas Island Noya (YN7) — Concentric curved gypsum trays recessed cleanly with acoustic AC plenums.', link: '/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'Inspect Yas Noya Ceilings →' },
        { src: '/assets/alkaabi-project/magnetic-track-lights-ceiling.jpg', alt: 'Flush architectural magnetic LED track lighting installed in gypsum false ceiling in Al Ain', caption: 'Al Ain Al Dhahir — Millimeter-flush magnetic lighting track channels with Level-5 skimming.', link: '/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/', linkText: 'Inspect Al Ain Lighting →' },
        { src: '/assets/al-bateen-palace/octagonal-stepped-ceiling-cartouches.jpg', alt: 'Octagonal stepped chandelier false ceiling in Al Bateen palatial villa', caption: 'Al Bateen Villa — Heavy-duty structural chandelier steel backing supporting multi-tier lighting.', link: '/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/', linkText: 'Inspect Al Bateen Villa →' }
      ],
      tableHeading: 'False Ceiling Systems & MEP Coordination Standards',
      tableLead: 'Built to house HVAC linear diffusers, access trapdoors, curtain pockets, and architectural illumination.',
      headers: ['False Ceiling Type', 'Engineering & MEP Integration', 'Finish Precision', 'Typical UAE Rate'],
      rows: [
        ['Stepped Bulkheads & LED Coves', 'Aluminum heat-sink 3000K LED channels + hidden serviceable transformer access hatches.', 'Zero glare shadow-gap reveals; crisp 90° crisp corner beads.', 'AED 95 – 185 / sqm'],
        ['HVAC Linear Slot & Plenum Boxes', 'Custom thermally insulated acoustic plenum drops aligned with recessed black single/double slots.', 'Zero air whistling; seamless frame perimeter plaster blending.', 'Included in Villa Ceiling Scope'],
        ['Flush Magnetic Track & Moisture MR Ceilings', 'Reinforced ceiling furring + Knauf Green moisture-resistant boards for bathrooms & kitchens.', 'Level-5 spray finish tested under grazing directional track beams.', 'AED 110 – 210 / sqm']
      ],
      calloutTitle: 'Never Hang Heavy Chandeliers from Standard Drywall',
      calloutBody: 'Many villa ceilings suffer structural sagging because heavy crystal chandeliers are anchored straight into thin gypsum. NASAQ welds and bolts dedicated galvanized unistrut steel frames directly into the concrete slab, load-rated up to 150 kg.',
      relatedLinks: [
        { href: '/insights/prevent-gypsum-ceiling-cracks-uae/', label: 'How We Prevent UAE Ceiling Cracks' },
        { href: '/services/gypsum-board-works/', label: 'Gypsum Board & Framing Standards' },
        { href: '/insights/interior-fit-out-cost-uae-guide/', label: 'Abu Dhabi & Dubai Ceiling Cost Guide' }
      ]
    },
    ar: {
      title: 'مقاول أسقف مستعارة ومعلقة وإضاءات مخفية في أبوظبي والإمارات | نسق',
      desc: 'تركيب الأسقف المستعارة والمعلقة في أبوظبي ودبي: أسقف جبسية متدرجة، إضاءات ماجنتيك تراك، تجاويف ستائر، فتحات تكييف خطية، وتدعيم فولاذي للثريات حتى 150 كجم.',
      eyebrowShowcase: 'هندسة الأسقف المعمارية المتكاملة',
      headingShowcase: 'تنسيق مثالي بين السقف المعلق والتكييف والإنارة المخفية.',
      subShowcase: 'ننسق مناسيب الأسقف المستعارة بدقة مع مجاري التكييف ورشاشات الحريق ومصادر الإضاءة لتنفيذ هندسي بمستوى الفنادق الفاخرة في فلل ومكاتب أبوظبي.',
      photos: [
        { src: '/assets/yas-noya-project/curved-ceiling-rosettes-ac-slots.jpg', alt: 'سقف جبس منحني متدرج مع فتحات تكييف خطية في فيلا نويا جزيرة ياس', caption: 'جزيرة ياس نويا (YN7) — صواني جبسية منحنية مندمجة مع فتحات التكييف الخطية السوداء.', link: '/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'شاهد أسقف ياس نويا ←' },
        { src: '/assets/alkaabi-project/magnetic-track-lights-ceiling.jpg', alt: 'تركيب إنارة ماجنتيك تراك غاطسة في السقف الجبسي في الظاهر بالعين', caption: 'منطقة الظاهر بالعين — إضاءات ماجنتيك تراك غاطسة بمستوى السقف تماماً.', link: '/ar/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/', linkText: 'شاهد أعمال الإضاءة بالعين ←' },
        { src: '/assets/al-bateen-palace/octagonal-stepped-ceiling-cartouches.jpg', alt: 'سقف مثمن متدرج مع ثريا فخمة في قصر بمنطقة البطين', caption: 'فيلا البطين — تدعيم فولاذي مخفي للثريات الكبرى يحفظ سلامة السقف لعشرات السنين.', link: '/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/', linkText: 'شاهد فيلا البطين ←' }
      ],
      tableHeading: 'أنواع الأسقف المعلقة وتكاملها مع الأنظمة الميكانيكية (MEP)',
      tableLead: 'تصميم وتنفيذ دقيق لاستيعاب مخارج التكييف الخطية، فتحات الصيانة، وصناديق الستائر.',
      headers: ['نوع السقف المستعار', 'التنسيق الهندسي وتمديدات التكييف', 'دقة التشطيب النهائي', 'متوسط السعر التقديري'],
      rows: [
        ['أسقف متدرجة وإضاءة ليد مخفية', 'مجاري ألمنيوم لتبريد شرائط LED مع فتحات صيانة مخفية للمحولات.', 'زوايا قائمة حادة وفواصل ظلال (Shadow Gap) بلا أي تسرب ضوئي.', '95 – 185 درهم / م²'],
        ['مخارج تكييف خطية (Linear Diffusers)', 'تفصيل صناديق عزل (Plenum Boxes) مطابقة لمقاسات الفتحات الخطية السوداء.', 'انسيابية هواء هادئة دون صفير واندماج سلس مع معجون الجبس.', 'ضمن حزمة سقف الفيلا'],
        ['ماجنتيك تراك وأسقف مقاومة للرطوبة', 'تدعيم هيكل السقف + ألواح كناوف خضراء مقاومة للرطوبة للحمامات والمطابخ.', 'تشطيب معجون Level-5 ناعم يتحمل الإضاءة الجانبية المسلطة.', '110 – 210 درهم / م²']
      ],
      calloutTitle: 'احذر تعليق الثريات الثقيلة مباشرة على ألواح الجبس',
      calloutBody: 'تتعرض أسقف كثيرة للهبوط والتشقق عند تعليق الثريات الكريستالية على ألواح الجبس العادية. تثبت نسق قواعد حديدية متصلة مباشرة بالسقف الخرساني لتتحمل أوزاناً تصل إلى 150 كجم بأمان تام.',
      relatedLinks: [
        { href: '/ar/insights/prevent-gypsum-ceiling-cracks-uae/', label: 'كيف نحمي الأسقف الجبسية من الشروخ في الإمارات' },
        { href: '/ar/services/gypsum-board-works/', label: 'مواصفات ألواح الجبس بورد المعتمدة' },
        { href: '/ar/insights/interior-fit-out-cost-uae-guide/', label: 'دليل أسعار الأسقف والديكور في الإمارات' }
      ]
    }
  },

  'interior-partitions': {
    en: {
      title: 'Gypsum & Glass Interior Partitions Contractor Abu Dhabi | NASAQ',
      desc: 'Commercial & residential interior partition installation in Abu Dhabi & Dubai. Fire-rated drywall dividers, double-glazed office walls, villa suite partitions & marble-safe tracks.',
      eyebrowShowcase: 'Space Division & Fire-Rated Wall Engineering',
      headingShowcase: 'Precision drywall & glazed walls installed cleanly over finished floors.',
      subShowcase: 'Divide executive suites, expand clinic rooms, or add master suite walk-in closets without structural masonry delays or damage to existing marble flooring.',
      photos: [
        { src: '/assets/office.webp', alt: 'Modern Abu Dhabi office space divided with precision acoustic drywall and framed partitions', caption: 'Executive Offices & Clinics — Fast-track fire-rated drywall and double-glazed space divisions.', link: '/services/office-fit-out/', linkText: 'Explore Office Fit-Out →' },
        { src: '/assets/yas-noya-project/hallway-corridor-boiserie-staircase.jpg', alt: 'Yas Island Noya hallway corridor partition finished with architectural mouldings', caption: 'Yas Island Noya (YN7) — Flush villa partition framing blended with crisp Level-5 mouldings.', link: '/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'See Yas Noya Finish →' }
      ],
      tableHeading: 'Drywall & Office Partition Assemblies',
      tableLead: 'Need detailed dB sound-transmission engineering specs? Read our dedicated Acoustic Drywall Soundproofing Technical Guide.',
      headers: ['Partition Assembly', 'Wall Profile & Infill Specification', 'Key Application', 'Compliance & Floor Protection'],
      rows: [
        ['Single/Double Drywall Room Divider', '70mm–100mm galvanized C-stud frame + Knauf 12.5mm gypsum + acoustic neoprene seal.', 'Villa bedroom extensions, walk-in closets, storage zones.', 'Non-drilling marble floor protection track option'],
        ['Commercial Office & Glass Partitioning', 'Double-glazed tempered aluminum partitions integrated cleanly into drywall bulkheads.', 'Executive suites, Al Maryah / Al Reem financial offices.', 'Rapid TAMM permit & building management coordination'],
        ['Civil Defence 1–2 Hour Fire-Rated Wall', 'Dual-layer 15mm Pink Type-X Fire-Rated boards extended slab-to-slab + intumescent seal.', 'Commercial kitchens, medical clinics, corridor fire breaks.', 'Full Abu Dhabi Civil Defence (ADCD) inspection compliance']
      ],
      calloutTitle: 'Engineering High-Privacy Soundproof Rooms? (STC 50–55dB)',
      calloutBody: 'For confidential conference rooms, medical consultation suites, or home cinemas requiring maximum sound isolation, explore our specialized engineering manual on Acoustic Drywall & Rockwool Soundproofing.',
      relatedLinks: [
        { href: '/insights/acoustic-drywall-soundproofing-uae/', label: 'Read Acoustic Drywall Soundproofing Guide (STC 50–55dB) →' },
        { href: '/services/office-fit-out/', label: 'Corporate Office Fit-Out Packages' },
        { href: '/services/gypsum-board-works/', label: 'ASTM Gypsum Board Specifications' }
      ]
    },
    ar: {
      title: 'مقاول قواطع جبس بورد وقواطع مكاتب وغرف في أبوظبي والإمارات | نسق',
      desc: 'تنفيذ القواطع الجدارية والجبسية في أبوظبي ودبي: تقسيم المكاتب والغرف، قواطع زجاجية مزدوجة، جدران مقاومة للحريق من الدفاع المدني، وتثبيت يحمي أرضيات الرخام.',
      eyebrowShowcase: 'تقسيم المساحات الذكي والجدران المعتمدة',
      headingShowcase: 'قواطع جبسية وزجاجية دقيقة مع حماية كاملة للرخام القائم.',
      subShowcase: 'أنشئ غرف نوم إضافية، أجنحة ملابس، أو مكاتب إدارية وعيادات طبية دون أعمال هدم وبناء تقليدية ودون المساس بسلامة الأرضيات.',
      photos: [
        { src: '/assets/office.webp', alt: 'تقسيم مكاتب تنفيذية حديثة في أبوظبي بقواطع جبسية وزجاجية عازلة', caption: 'المكاتب والعيادات — قواطع مقاومة للحريق ومجهزة لتمرير التمديدات الكهربائية.', link: '/ar/services/office-fit-out/', linkText: 'استكشف فيت آوت المكاتب ←' },
        { src: '/assets/yas-noya-project/hallway-corridor-boiserie-staircase.jpg', alt: 'ممر علوي في فيلا نويا جزيرة ياس مع قواطع وتشطيب جداري نظيف', caption: 'فيلا نويا ياس (YN7) — تشطيب جدران وممرات متقن بتفاصيل كلاسيكية حديثة.', link: '/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'شاهد مشروع نويا ياس ←' }
      ],
      tableHeading: 'مواصفات أنظمة القواطع الجدارية وتقسيم المكاتب والفلل',
      tableLead: 'تبحث عن دراسة هندسية متخصصة لمعاملات العزل الصوتي (STC)؟ طالع دليل العزل الصوتي الهندسي أدناه.',
      headers: ['نوع القاطع الجداري', 'مواصفات الهيكل والألواح', 'الاستخدام المثالي', 'الحماية والاعتماد'],
      rows: [
        ['قواطع جبس بورد للغرف والفلل', 'هيكل مجلفن 70–100 ملم + ألواح كناوف 12.5 ملم + عازل صوتي مطاطي.', 'تقسيم غرف النوم، غرف الملابس، أو فصل المجالس.', 'خيار التثبيت بدون تخريم أرضيات الرخام'],
        ['قواطع مكاتب وزجاج مزدوج', 'قطاعات ألمنيوم وزجاج سيكوريت مزدوج متداخلة مع قواطع الجبس.', 'المكاتب التنفيذية والشركات في جزيرة الريم والمارية.', 'تنسيق سريع لموافقات إدارة المبنى ومنصة تم'],
        ['جدران مقاومة للحريق (60–120 دقيقة)', 'ألواح جدارية مقاومة للحريق (Type-X) ممتدة للخرسانة + معجون مانع للدخان.', 'العيادات الطبية، المطاعم، والممرات التجارية.', 'مطابقة كاملة لاشتراطات الدفاع المدني (ADCD)']
      ],
      calloutTitle: 'هل تحتاج إلى عزل صوتي فائق لغرف الاجتماعات أو المجالس؟ (STC 50–55dB)',
      calloutBody: 'للمكاتب التنفيذية، العيادات، أو غرف السينما المنزلية التي تتطلب أعلى درجات الخصوصية الصوتية، استعرض دليلنا الهندسي المفصل حول أنظمة العزل بالصوف الصخري، أو تواصل معنا للتسعير الفوري.',
      relatedLinks: [
        { href: '/ar/insights/acoustic-drywall-soundproofing-uae/', label: 'اقرأ دليل القواطع العازلة للصوت (STC 50–55dB) ←' },
        { href: '/ar/services/office-fit-out/', label: 'باقات فيت آوت المكاتب في أبوظبي' },
        { href: '/ar/services/gypsum-board-works/', label: 'مواصفات أعمال الجبس بورد' }
      ]
    }
  },

  'office-fit-out': {
    en: {
      title: 'Commercial Office Fit-Out Contractor Abu Dhabi & UAE | NASAQ',
      desc: 'Turnkey corporate office fit-out in Abu Dhabi (Al Maryah Island, Al Reem, ADGM, Khalifa Park). Fast TAMM permitting, Civil Defence ADCD sign-off, acoustic boardrooms & reception woodwork.',
      eyebrowShowcase: 'Corporate & Workplace Delivery',
      headingShowcase: 'Authority-compliant corporate offices delivered on schedule.',
      subShowcase: 'From Al Reem Island to ADGM and downtown Abu Dhabi, avoid costly rent-free period overruns with fast-track permitting, acoustic partitions, and clean MEP coordination.',
      photos: [
        { src: '/assets/office.webp', alt: 'Modern Abu Dhabi corporate reception desk with architectural walnut paneling and bronze finishes', caption: 'Corporate Reception & Workplaces — Fluted timber walls, custom reception joinery, and architectural lighting.', link: '/insights/best-interior-design-companies-uae/', linkText: 'View Commercial Benchmarks →' },
        { src: '/assets/alkaabi-project/magnetic-track-lights-ceiling.jpg', alt: 'Linear black LED ceiling track installation suitable for modern offices and boardrooms', caption: 'Executive Suites & Meeting Rooms — Flush linear lighting, acoustic ceiling grids, and concealed AV conduits.', link: '/insights/acoustic-drywall-soundproofing-uae/', linkText: 'View Office Soundproofing Guide →' }
      ],
      tableHeading: 'Office Fit-Out Scope, Rent-Free Deadlines & Authority Readiness',
      tableLead: 'Engineered for corporate tenants relocating under tight landlord handover schedules.',
      headers: ['Workplace Zone', 'Turnkey Deliverable', 'Typical Cost Range (UAE)', 'Statutory Sign-Off'],
      rows: [
        ['Shell & Core Commercial Suite', 'Complete acoustic drywall, glazed fronts, raised/porcelain floors, MEP ducts & ceiling grid.', 'AED 250 – 550 / sqft · 4 to 7 Weeks', 'TAMM Commercial Building Permit + ADCD Fire Sign-Off'],
        ['Fitted Office Reconfiguration', 'Adding private manager cabins, STC 50+ confidential boardrooms & reception upgrade.', 'Itemized BOQ · 1 to 2 Weeks (After-Hours Available)', 'Landlord Building Management NOC & Gate Pass'],
        ['Boardroom & Executive Zone', 'Dual-layer acoustic partitions, hidden screen wiring, custom timber wall cladding & lighting.', 'AED 350 – 650 / sqft', 'ADCD Sprinkler & Smoke Detector Re-Positioning']
      ],
      calloutTitle: 'Fast-Track TAMM & ADCD Approvals Without Lease Delays',
      calloutBody: 'Every extra week waiting on contractor drawings costs commercial rent. Share your office floor plan on WhatsApp (+971 50 533 4861) for a full trade BOQ and realistic execution schedule within 24–48 hours.',
      relatedLinks: [
        { href: '/insights/abu-dhabi-fit-out-approvals-noc-guide/', label: 'TAMM, ADM & ADCD Commercial Approvals Guide' },
        { href: '/insights/acoustic-drywall-soundproofing-uae/', label: 'Executive Boardroom Acoustic Standards' },
        { href: '/services/interior-partitions/', label: 'Office Drywall & Glass Partitions' }
      ]
    },
    ar: {
      title: 'مقاول فيت آوت وتجهيز المكاتب والشركات في أبوظبي والإمارات | نسق',
      desc: 'فيت آوت وتجهيز المكاتب الإدارية في أبوظبي (جزيرة المارية، جزيرة الريم، شارع المطار). إنجاز سريع لتراخيص منصة تم والدفاع المدني، غرف اجتماعات عازلة للصوت، ومكاتب استقبال فاخرة.',
      eyebrowShowcase: 'تجهيز المقرات المؤسسية والشركات',
      headingShowcase: 'مقرات عمل عصرية مطابقة لاشتراطات الدفاع المدني والبلدية.',
      subShowcase: 'من جزيرة المارية والريم إلى وسط أبوظبي ودبي، أنجز تجهيز مكتبك ضمن فترة السماح الإيجارية (Rent-Free Period) بدون غرامات تأخير.',
      photos: [
        { src: '/assets/office.webp', alt: 'مكتب استقبال مؤسسي فاخر بتكسيات خشبية وإضاءة مخفية في أبوظبي', caption: 'واجهات الاستقبال والمكاتب التنفيذية — نجارة مخصصة، تكسيات خشبية، وتوزيع إضاءة احترافي.', link: '/ar/insights/best-interior-design-companies-uae/', linkText: 'مقارنة تكاليف المكاتب بالإمارات ←' },
        { src: '/assets/alkaabi-project/magnetic-track-lights-ceiling.jpg', alt: 'سقف حديث مع إضاءات خطية مناسبة للمكاتب وقاعات الاجتماعات', caption: 'قاعات الاجتماعات ومكاتب الإدارة — عزل صوتي عالي الجودة وإضاءات خطية مدمجة.', link: '/ar/insights/acoustic-drywall-soundproofing-uae/', linkText: 'معايير عزل صوت غرف الاجتماعات ←' }
      ],
      tableHeading: 'نطاق فيت آوت المكاتب وجداول التنفيذ التجارية',
      tableLead: 'حلول مرنة للشركات والمؤسسات في الأبراج الإدارية بأبوظبي.',
      headers: ['منطقة المكتب', 'الأعمال المنفذة', 'التكلفة التقديرية والمدة', 'الاعتمادات والتراخيص'],
      rows: [
        ['تجهيز مكتب عظم (Shell & Core)', 'قواطع عازلة للصوت، واجهات زجاجية، أرضيات، تعديل التكييف، وشبكة الأسقف.', '250 – 550 درهم/قدم² · 4 إلى 7 أسابيع', 'رخصة منصة تم التجارية + فحص الدفاع المدني'],
        ['إعادة تقسيم مكتب قائم', 'إضافة مكاتب مدراء، غرف اجتماعات STC 50+، وتحديث منطقة الاستقبال.', 'حسب جدول الكميات · 1 إلى 2 أسبوع', 'موافقة إدارة البرج والعمل خارج الدوام الرسمي'],
        ['أجنحة الإدارة وقاعات الاجتماعات', 'جدران مزدوجة بالصوف الصخري، تمديد مخفي للشاشات، وتكسيات خشبية راقية.', '350 – 650 درهم/قدم²', 'تعديل مواضع رشاشات الحريق وكواشف الدخان']
      ],
      calloutTitle: 'أنجز تجهيز مكتبك خلال فترة السماح الإيجارية (Rent-Free)',
      calloutBody: 'كل أسبوع تأخير يكلف الشركة إيجاراً إضافياً دون تشغيل. أرسل مخطط المكتب عبر الواتساب لتقييم جدول الكميات وخطة التراخيص خلال 24–48 ساعة.',
      relatedLinks: [
        { href: '/ar/insights/abu-dhabi-fit-out-approvals-noc-guide/', label: 'دليل تراخيص منصة تم والدفاع المدني للمكاتب' },
        { href: '/ar/insights/acoustic-drywall-soundproofing-uae/', label: 'دليل عزل الصوت لقاعات الاجتماعات' },
        { href: '/ar/services/interior-partitions/', label: 'القواطع الجبسية والزجاجية للمكاتب' }
      ]
    }
  },

  'commercial-fit-out': {
    en: {
      title: 'Commercial Fit-Out & Retail Contractor Abu Dhabi & Dubai | NASAQ',
      desc: 'Licensed commercial interior fit-out contractor for retail stores, medical clinics, cafes, restaurants & salons in Abu Dhabi & UAE. Full ADCD & Municipality readiness.',
      eyebrowShowcase: 'Retail, Clinics, Hospitality & Wellness',
      headingShowcase: 'Built for municipal inspection, daily customer traffic & rapid launch.',
      subShowcase: 'Commercial openings succeed on two fronts: eye-catching surface finishing and zero delays during Civil Defence, Department of Health, or mall fit-out handovers.',
      photos: [
        { src: '/assets/office.webp', alt: 'Contemporary commercial interior finish featuring custom joinery and stone surfaces', caption: 'Retail & Boutique Showrooms — Bespoke display joinery, linear architectural lighting & durable stone finishes.', link: '/insights/best-interior-design-companies-uae/', linkText: 'Compare Commercial Delivery Tiers →' },
        { src: '/assets/approvals-guide.jpg', alt: 'Approved Abu Dhabi commercial fit-out blueprints and authority documentation', caption: 'Turnkey Authority Coordination — Full compliance packages aligned with ADCD, ADM & landlord fit-out manuals.', link: '/insights/abu-dhabi-fit-out-approvals-noc-guide/', linkText: 'Read Approvals & NOC Guide →' }
      ],
      tableHeading: 'Commercial Sector Capabilities in Abu Dhabi & UAE',
      tableLead: 'Specialized execution tuned for healthcare, hospitality, retail, and wellness venues.',
      headers: ['Commercial Sector', 'Key Material & Execution Focus', 'Regulatory Authority Alignment', 'Typical Launch Window'],
      rows: [
        ['Medical Clinics & Dental Suites', 'Antimicrobial Level-5 paint, sterile moisture-resistant partitions, medical plumbing points & acoustic rooms.', 'DOH / HAAD layout specs + ADCD Fire/Life Safety', '4 to 6 Weeks'],
        ['Restaurants, Cafes & Hospitality', 'Type-X fire barriers, waterproof ceiling tiles/gypsum in service zones, feature stone walls & banquette joinery.', 'ADFSA Hygiene Standards + Mall / ADCD Clearance', '4 to 8 Weeks'],
        ['Salons, Spas & Boutique Retail', 'High-humidity MR gypsum ceilings, anti-slip porcelain floor fitting, custom illuminated mirror cabinetry.', 'DM / ADM Inspection & Retail Centre Guidelines', '2 to 5 Weeks']
      ],
      calloutTitle: 'Protect Your Lease Launch Date With Licensed Site Execution',
      calloutBody: 'Whether converting a retail unit in Abu Dhabi or expanding a healthcare brand across the UAE, NASAQ handles core fit-out, MEP coordination, and defect-free inspection prep under a single contract.',
      relatedLinks: [
        { href: '/insights/abu-dhabi-fit-out-approvals-noc-guide/', label: 'Complete Abu Dhabi Permitting & NOC Guide' },
        { href: '/insights/interior-fit-out-cost-uae-guide/', label: 'UAE Commercial Fit-Out Cost Benchmarks' },
        { href: '/services/office-fit-out/', label: 'Explore Corporate Office Fit-Out' }
      ]
    },
    ar: {
      title: 'مقاول الفيت آوت التجاري: محلات، عيادات، مطاعم وصالونات في أبوظبي | نسق',
      desc: 'مقاول فيت آوت تجاري مرخص لتجهيز المحلات التجارية، العيادات الطبية، المطاعم والكافيهات، والصالونات في أبوظبي والإمارات وفق اشتراطات الدفاع المدني والبلدية.',
      eyebrowShowcase: 'التجزئة، العيادات الطبية، الضيافة والصالونات',
      headingShowcase: 'تجهيز تجاري جاهز للتفتيش الرسمي وموعد الافتتاح المحدد.',
      subShowcase: 'نجاح أي مشروع تجاري يعتمد على واجهة ديكورية جاذبة للعملاء واجتياز فحوصات الدفاع المدني والبلدية ومراكز التسوق دون أي تأخير.',
      photos: [
        { src: '/assets/office.webp', alt: 'تشطيب تجاري حديث بواجهات ديكورية وأعمال نجارة مخصصة', caption: 'المتاجر وصالات العرض — وحدات عرض مخصصة، إضاءات مدمجة، وأرضيات تتحمل الحركة العالية.', link: '/ar/insights/best-interior-design-companies-uae/', linkText: 'شاهد معايير التسليم التجاري ←' },
        { src: '/assets/approvals-guide.jpg', alt: 'مخططات وتراخيص الفيت آوت المعتمدة في أبوظبي', caption: 'ملفات التراخيص والاعتمادات — إعداد شامل لمتطلبات الدفاع المدني، البلدية، وإدارات المولات.', link: '/ar/insights/abu-dhabi-fit-out-approvals-noc-guide/', linkText: 'دليل الموافقات وشهادات عدم الممانعة ←' }
      ],
      tableHeading: 'القطاعات التجارية التي تنفذها شركة نسق',
      tableLead: 'تنفيذ متخصص يلبي المعايير الصحية والإنشائية لكل نشاط تجاري في الإمارات.',
      headers: ['القطاع التجاري', 'المتطلبات الفنية والمواد المعتمدة', 'التوافق مع الجهات الرقابية', 'مدة التنفيذ المعتادة'],
      rows: [
        ['العيادات والمراكز الطبية', 'دهانات Level-5 مضادة للبكتيريا، قواطع عازلة للصوت، وتأسيس سباكة وكهرباء طبية.', 'اشتراطات دائرة الصحة + موافقات الدفاع المدني', '4 إلى 6 أسابيع'],
        ['المطاعم والمقاهي والضيافة', 'قواطع مقاومة للحريق (Type-X)، أسقف مقاومة للرطوبة، تكسيات حجرية وجلسات خشبية.', 'هيئة الزراعة والسلامة الغذائية + الدفاع المدني', '4 إلى 8 أسابيع'],
        ['الصالونات والسبا ومتاجر التجزئة', 'أسقف مقاومة للرطوبة العالية، أرضيات مانعة للانزلاق، وديكورات مرايا وإضاءة مخصصة.', 'تفتيش بلدية أبوظبي واشتراطات إدارة المركز التجاري', '2 إلى 5 أسابيع']
      ],
      calloutTitle: 'احمِ موعد افتتاح مشروعك التجاري بتنفيذ هندسي مرخص',
      calloutBody: 'تتولى نسق تنفيذ أعمال التشطيب التجاري الكاملة مع تنسيق الكهرباء والمياه والتكييف وتجهيز الموقع لاجتياز التفتيش من المرة الأولى.',
      relatedLinks: [
        { href: '/ar/insights/abu-dhabi-fit-out-approvals-noc-guide/', label: 'دليل التراخيص والموافقات التجارية في أبوظبي' },
        { href: '/ar/insights/interior-fit-out-cost-uae-guide/', label: 'دليل أسعار الفيت آوت التجاري في الإمارات' },
        { href: '/ar/services/office-fit-out/', label: 'خدمات فيت آوت المكاتب والشركات' }
      ]
    }
  },

  'interior-renovation': {
    en: {
      title: 'Dust-Free Interior Renovation & Home Remodelling Abu Dhabi | NASAQ',
      desc: 'Villa and apartment interior renovation contractor in Abu Dhabi & Dubai. Structural ceiling crack repair, living room makeovers, TV walls, lighting & Level-5 repainting without hassle.',
      eyebrowShowcase: 'Occupied Home Refurbishment Proof',
      headingShowcase: 'Upgrade your home in days—or rescue bad past contractor work.',
      subShowcase: 'See how NASAQ upgraded occupied apartments in Saadiyat Island in 72 hours and rescued damaged walls and ceilings for families in Mohammed Bin Zayed City.',
      photos: [
        { src: '/assets/saadiyat-project/after-tv-wall-close-up-led.jpg', alt: 'After renovation: Modern TV wall with LED backlighting and custom wall mouldings in Saadiyat Island', caption: '72-Hour Living Room Makeover — Zero dust left behind, HEPA-cleaned, and instant occupancy in Saadiyat.', link: '/insights/saadiyat-island-72-hour-fit-out-case-study/', linkText: 'See Before & After Photos →' },
        { src: '/assets/alketbi-project/ceiling-chandeliers-rosette.jpg', alt: 'Restored and flawlessly finished ceiling with chandelier rosette in MBZ City Zone 30', caption: 'Structural Crack Remediation — Real masonry & ceiling repairs lasting 7+ years in MBZ City.', link: '/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/', linkText: 'Read Client Rescue Case Study →' },
        { src: '/assets/saadiyat-project/before-tv-wall.jpg', alt: 'Before renovation: Blank living room wall with exposed wiring in Saadiyat Island', caption: 'Before Transformation — Standard handover wall converted without structural mess or moving out.', link: '/services/wall-mouldings-boiserie/', linkText: 'Explore Rapid Wall Upgrades →' }
      ],
      tableHeading: 'Renovation & Remodelling Packages',
      tableLead: 'Disciplined dust containment, surface masking, and transparent pricing for lived-in Abu Dhabi homes.',
      headers: ['Renovation Package', 'Included Works', 'Protection Protocol', 'Handover Speed'],
      rows: [
        ['72-Hour Living Room & TV Wall Refresh', 'HDPS wall mouldings, illuminated gypsum TV feature wall, in-wall conduit chasing & Jotun silk paint.', 'Heavy floor & furniture polythene sealing + HEPA vacuuming.', '72 Hours (3 Days)'],
        ['Full Villa Crack Rectification & Ceiling Re-Build', 'Chasing loose plaster, fiberglass joint reinforcement, replacing sagging gypsum boards & Level-5 skim.', 'Full dust containment barriers; zero shortcuts or hiding cracks.', '1 to 3 Weeks'],
        ['Apartment Remodelling & Lighting Upgrade', 'Replacing outdated ceilings with recessed shadow gaps, magnetic LED tracks, bathroom & wall updates.', 'Routine building management work permits handled end-to-end.', '10 to 21 Days']
      ],
      calloutTitle: 'Do Not Let Another Contractor Simply Paint Over Cracks',
      calloutBody: 'Hiding thermal or structural wall cracks behind thin gypsum or quick putty guarantees they return within 6 months. NASAQ inspects the root cause and rectifies it permanently.',
      relatedLinks: [
        { href: '/insights/saadiyat-island-72-hour-fit-out-case-study/', label: 'Saadiyat Island 72-Hour Before & After Case Study' },
        { href: '/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/', label: 'How We Fixed Contractor & Consultant Defects in MBZ' },
        { href: '/insights/interior-fit-out-cost-uae-guide/', label: 'Room & Foyer Renovation Cost Guide 2026' }
      ]
    },
    ar: {
      title: 'شركة تجديد وترميم الديكور الداخلي بدون غبار في أبوظبي ودبي | نسق',
      desc: 'تجديد وترميم الفلل والشقق في أبوظبي ودبي. معالجة جذرية لشروخ الأسقف والجدران، تجديد غرف المعيشة وجدران التلفاز في 72 ساعة، مع عزل تام للغبار وحماية الأثاث والرخام.',
      eyebrowShowcase: 'إثبات مشاريع التجديد والترميم الميدانية',
      headingShowcase: 'جدّد بيتك في أيام — أو صحّح أخطاء المقاولين السابقين نهائياً.',
      subShowcase: 'شاهد كيف جددت نسق صالة مسكونة في جزيرة السعديات خلال 72 ساعة وكيف أنقذنا فيلا كاملة في مدينة محمد بن زايد من شروخ السقف والجدران.',
      photos: [
        { src: '/assets/saadiyat-project/after-tv-wall-close-up-led.jpg', alt: 'بعد التجديد: جدار تلفاز مضاء وبانوهات فرنسية حديثة في جزيرة السعديات خلال 72 ساعة', caption: 'تجديد صالة خلال 72 ساعة — تسليم نظيف بدون غبار مع حماية كاملة للأرضيات في السعديات.', link: '/ar/insights/saadiyat-island-72-hour-fit-out-case-study/', linkText: 'شاهد صور قبل وبعد ←' },
        { src: '/assets/alketbi-project/ceiling-chandeliers-rosette.jpg', alt: 'معالجة شاملة للأسقف وتشطيب متين خالٍ من الشروخ في مدينة محمد بن زايد', caption: 'معالجة الشروخ من الجذور — جودة معمارية ظلت صلبة 7 سنوات في مدينة محمد بن زايد.', link: '/ar/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/', linkText: 'اقرأ قصة إنقاذ فيلا حوض 30 ←' },
        { src: '/assets/saadiyat-project/before-tv-wall.jpg', alt: 'قبل التجديد: جدار صالة فارغ بأسلاك ظاهرة في شقة بالسعديات', caption: 'قبل التنفيذ — تحويل الجدران القياسية دون فوضى تكسير أو إخلاء المنزل.', link: '/ar/services/wall-mouldings-boiserie/', linkText: 'استكشف باقات تحديث الجدران ←' }
      ],
      tableHeading: 'باقات التجديد والترميم الداخلي للمنازل القائمة',
      tableLead: 'بروتوكول صارم لعزل الغبار وحماية الرخام والمفروشات أثناء العمل.',
      headers: ['باقة التجديد', 'نطاق الأعمال المشمولة', 'بروتوكول الحماية والنظافة', 'سرعة التسليم'],
      rows: [
        ['تجديد الصالة وجدار التلفاز (72 ساعة)', 'بانوهات HDPS، جدار تلفاز بإنارة مخفية، إخفاء الكابلات بالجدار، ودهانات جوتن.', 'تغليف كامل للأرضيات والأثاث + تنظيف بمكنسة HEPA.', '72 ساعة (3 أيام)'],
        ['معالجة شروخ الأسقف وإعادة بناء الجبس', 'إصلاح التلييس والشروخ الهيكلية من الجذور، شبك فايبر جلاس، وتشطيب Level-5.', 'حواجز عازلة للغبار وعدم التستر على أي عيوب قائمة.', '1 إلى 3 أسابيع'],
        ['تحديث الشقق وإعادة توزيع الإنارة', 'تحديث الأسقف لإضاءات ماجنتيك تراك مخفية، فواصل ظلال، وأعمال دهان وتجديد شاملة.', 'إصدار تصاريح إدارة المبنى بالكامل نيابة عن المالك.', '10 إلى 21 يوماً']
      ],
      calloutTitle: 'لا تسمح لأي مقاول بتغطية شروخ الجدران والأسقف بدلاً من إصلاحها',
      calloutBody: 'إخفاء التشققات تحت لوح جبس أو دهان سريع يعني عودتها بعد أشهر قليلة. تفحص نسق السبب الجذري وتعالجه هندسياً لضمان بقاء منزلك خالياً من العيوب لسنوات طويلة.',
      relatedLinks: [
        { href: '/ar/insights/saadiyat-island-72-hour-fit-out-case-study/', label: 'دراسة حالة جزيرة السعديات (قبل وبعد خلال 72 ساعة)' },
        { href: '/ar/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/', label: 'قصة إنقاذ فيلا مدينة محمد بن زايد من الشروخ' },
        { href: '/ar/insights/interior-fit-out-cost-uae-guide/', label: 'دليل تكاليف تجديد الديكور في الإمارات 2026' }
      ]
    }
  },

  'residential-fit-out': {
    en: {
      title: 'Residential Fit-Out Contractor for Townhouses & Apartments Abu Dhabi | NASAQ',
      desc: 'Turnkey apartment, penthouse & townhouse fit-out in Abu Dhabi (Yas Island Noya, Saadiyat, Al Reem, Al Raha). Zero-design-fee photo-to-reality builds, gate passes & 72h options.',
      eyebrowShowcase: 'Townhouses, Apartments & Penthouses',
      headingShowcase: 'Move-in-ready residential craftsmanship in Abu Dhabi’s top communities.',
      subShowcase: 'Newly handed-over townhouses in Noya (Yas Island) or luxury residences on Al Reem and Saadiyat Island benefit from NASAQ’s developer gate-pass handling and direct pricing.',
      photos: [
        { src: '/assets/yas-noya-project/staircase-diagonal-boiserie-mouldings.jpg', alt: 'Diagonal staircase boiserie mouldings fitted in Yas North Noya townhouse villa', caption: 'Yas Island Noya / Noya Viva (YN7) — Diagonal staircase wall mouldings and crisp stairwell finishing.', link: '/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'Read Yas Noya Townhouse Case Study →' },
        { src: '/assets/saadiyat-project/after-sofa-wall.jpg', alt: 'Finished classical French boiserie sofa wall in Saadiyat Island apartment', caption: 'Saadiyat Island Apartment — Classical French boiserie & warm lighting built from client photos.', link: '/insights/saadiyat-island-72-hour-fit-out-case-study/', linkText: 'Read Saadiyat Handover →' },
        { src: '/assets/alkaabi-project/modern-rectangular-track-boiserie-room.jpg', alt: 'Contemporary residential bedroom with wall paneling and linear lighting', caption: 'Master Suites & Family Living — Calm textures, acoustic privacy, and clean architectural joints.', link: '/insights/al-reem-island-luxury-apartment-makeover-guide/', linkText: 'Explore Al Reem Apartment Guide →' }
      ],
      tableHeading: 'Community Handover & Residential Fit-Out Options',
      tableLead: 'Engineered for new keys-in-hand homeowners in Aldar, Modon & Reportage master developments.',
      headers: ['Residence Type', 'High-Impact Scope Included', 'Community Access Handled', 'Turnaround'],
      rows: [
        ['Yas Island Townhouses (Noya / Noya Viva / Noya Luma)', 'Curved/stepped living room ceilings, staircase diagonal boiserie, black AC slots, Jotun paint.', 'Aldar / Provis Resident Portal NOC & Contractor Gate Passes', '2 to 4 Weeks Pre-Move-In'],
        ['Saadiyat & Al Reem Apartments', '72-hour feature TV walls, concealed LED cove profiles, French moulding boxes & curtain pockets.', 'Concierge & Building Management Protection Deposits', '3 Days (72h) to 10 Days'],
        ['Penthouses & Multi-Bedroom Upgrades', 'Soundproof bedroom partitions, master dressing joinery framing & custom decorative wall finishes.', 'Multi-trade scheduling & daily HEPA site clean-up', '2 to 4 Weeks']
      ],
      calloutTitle: 'Just Received Handover Keys? Finish Before Moving Your Furniture In.',
      calloutBody: 'Completing ceiling lighting coves, wall boiserie, and Level-5 painting immediately after key handover avoids moving furniture twice. Message our team with your floor plan for an instant 24-hour move-in estimate.',
      relatedLinks: [
        { href: '/insights/yas-island-noya-villa-fitout-yn7-case-study/', label: 'Yas North YN7 Noya Villa Case Study' },
        { href: '/insights/al-reem-island-luxury-apartment-makeover-guide/', label: 'Al Reem Island Apartment Makeover Guide' },
        { href: '/insights/saadiyat-island-luxury-interior-fitout-guide/', label: 'Saadiyat Island Fit-Out Standards Guide' }
      ]
    },
    ar: {
      title: 'مقاول تشطيب وفيت آوت الشقق والتاون هاوس في أبوظبي والإمارات | نسق',
      desc: 'فيت آوت وتجهيز الشقق، التاون هاوس، والبنتهاوس في أبوظبي (جزيرة ياس نويا، السعديات، الريم، شاطئ الراحة). تصاريح إدارة المجمع، تنفيذ من الصور بدون رسوم تصميم إضافية.',
      eyebrowShowcase: 'الشقق الفاخرة، البنتهاوس، والتاون هاوس',
      headingShowcase: 'تشطيب سكني متقن في أرقى مجمعات أبوظبي السكنية.',
      subShowcase: 'سواء استلمت تاون هاوس جديداً في نويا بجزيرة ياس أو شقة في جزيرة الريم أو السعديات، تتولى نسق تصاريح الدخول والتنفيذ السريع قبل انتقالك للسكن.',
      photos: [
        { src: '/assets/yas-noya-project/staircase-diagonal-boiserie-mouldings.jpg', alt: 'تفصيل بانوهات مائلة على حائط الدرج في تاون هاوس نويا جزيرة ياس', caption: 'جزيرة ياس نويا ونويا فيفا (YN7) — بانوهات مائلة متناسقة مع ميل الدرج وتشطيب ناعم.', link: '/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/', linkText: 'شاهد مشروع نويا جزيرة ياس ←' },
        { src: '/assets/saadiyat-project/after-sofa-wall.jpg', alt: 'جدار أريكة مع بانوهات فرنسية في شقة بجزيرة السعديات', caption: 'شقق جزيرة السعديات — تنفيذ بانوهات وإضاءة مخفية خلال 72 ساعة من صورة العميل.', link: '/ar/insights/saadiyat-island-72-hour-fit-out-case-study/', linkText: 'شاهد تسليم السعديات ←' },
        { src: '/assets/alkaabi-project/modern-rectangular-track-boiserie-room.jpg', alt: 'غرفة سكنية حديثة مع بانوهات وإضاءة مسار خطية', caption: 'غرف النوم الرئيسية والمعيشة — خامات هادئة وعزل صوتي وتشطيب فواصل لا يُرى بالعين.', link: '/ar/insights/al-reem-island-luxury-apartment-makeover-guide/', linkText: 'دليل تشطيب شقق جزيرة الريم ←' }
      ],
      tableHeading: 'خيارات تشطيب التاون هاوس والشقق عند الاستلام',
      tableLead: 'حلول عملية لملاك الوحدات الجديدة في مشاريع الدار ومدن.',
      headers: ['نوع الوحدة السكنية', 'أبرز الأعمال التنفيذية', 'إدارة التصاريح والأمن', 'مدة التنفيذ'],
      rows: [
        ['تاون هاوس ياس (نويا / نويا فيفا / لوما)', 'أسقف متدرجة، بانوهات درج مائلة، فتحات تكييف سوداء، ودهانات جوتن فينوماستيك.', 'استخراج تصاريح الدار وبروفيس ودخول المواد بالكامل', '2 إلى 4 أسابيع قبل السكن'],
        ['شقق جزيرة السعديات والريم وشاطئ الراحة', 'جدران تلفاز بإنارة LED خلال 72 ساعة، بانوهات كلاسيكية، وصناديق ستائر مخفية.', 'التنسيق المباشر مع أمن البرج وإدارة المجمع', '3 أيام إلى 10 أيام'],
        ['شقق البنتهاوس وتوسيع الأجنحة', 'قواطع عازلة للصوت، تفصيل غرف ملابس، وأصباغ ديكورية فاخرة Level-5.', 'حماية المصاعد والممرات وتنظيف يومي بنظام HEPA', '2 إلى 4 أسابيع']
      ],
      calloutTitle: 'استلمت مفاتيح وحدتك الجديدة؟ أنجز الديكور قبل إدخال الأثاث',
      calloutBody: 'إنجاز الأسقف والبانوهات والدهانات فور استلام المفاتيح يوفر عليك عناء نقل الأثاث وتغطيته. أرسل المخطط عبر الواتساب لتسعير باقة ما قبل السكن خلال 24 ساعة.',
      relatedLinks: [
        { href: '/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/', label: 'دراسة حالة تشطيب فيلا نويا جزيرة ياس YN7' },
        { href: '/ar/insights/al-reem-island-luxury-apartment-makeover-guide/', label: 'دليل تجديد شقق جزيرة الريم' },
        { href: '/ar/insights/saadiyat-island-luxury-interior-fitout-guide/', label: 'دليل معايير الفيت آوت في السعديات' }
      ]
    }
  }
};

function buildEnrichmentHtml(slug, lang, data) {
  const isAr = lang === 'ar';
  const contactHref = isAr ? `/ar/contact/?service=${slug}` : `/contact/?service=${slug}`;
  const waMsg = isAr
    ? encodeURIComponent(`مرحباً فريق نسق، شاهدت صفحة خدمة (${data.title}) وأود مناقشة مشروع وطلب تسعير.`)
    : encodeURIComponent(`Hello NASAQ, I viewed your ${slug.replace(/-/g, ' ')} service page and would like a quotation.`);

  const photoCards = data.photos.map(p => `
      <div style="background: var(--paper); border: 1px solid var(--line); display: flex; flex-direction: column;">
        <img src="${p.src}" alt="${p.alt}" style="width:100%; aspect-ratio:16/10; object-fit:cover; display:block; border-bottom:1px solid var(--line);" loading="lazy">
        <div style="padding:18px; display:flex; flex-direction:column; flex:1; justify-content:space-between; gap:10px;">
          <p style="font-size:13.5px; color:#454640; margin:0; line-height:1.6;">${p.caption}</p>
          <a class="textlink" style="margin-top:4px; align-self:flex-start; font-weight:600; color:#764d20;" href="${p.link}">${p.linkText}</a>
        </div>
      </div>`).join('');

  const thCells = data.headers.map(h => `<th>${h}</th>`).join('');
  const trRows = data.rows.map(row => `<tr>${row.map((cell, idx) => idx === 0 ? `<td><strong>${cell}</strong></td>` : `<td>${cell}</td>`).join('')}</tr>`).join('');
  const relLinks = data.relatedLinks.map(l => `<a href="${l.href}" style="display:inline-block; padding:8px 14px; background:#eae6dd; border:1px solid #d6d1c8; color:#181918; font-size:13.5px; font-weight:600;">${l.label}</a>`).join('');

  return `${MARKER_START}
  <section class="section">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${data.eyebrowShowcase}</p>
        <h2>${data.headingShowcase}</h2>
      </div>
      <p>${data.subShowcase}</p>
    </div>
    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:22px; margin-top:30px;">
      ${photoCards}
    </div>
  </section>

  <section class="section pale">
    <div class="sectionhead">
      <div>
        <p class="eyebrow">${isAr ? 'المواصفات الفنية والتكلفة' : 'Technical Matrix & UAE Benchmarks'}</p>
        <h2>${data.tableHeading}</h2>
      </div>
      <p>${data.tableLead}</p>
    </div>
    <div class="data-table-wrap">
      <table class="data-table">
        <thead><tr>${thCells}</tr></thead>
        <tbody>${trRows}</tbody>
      </table>
    </div>
    <div style="background:#222321; color:#f7f4ed; border:1px solid #c39a68; padding:28px 32px; margin-top:34px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px;">
      <div style="max-width:680px;">
        <h3 style="color:#ffffff; margin:0 0 8px 0; font-size:21px; font-weight:600;">${data.calloutTitle}</h3>
        <p style="color:#d8d9d0; margin:0; font-size:14.5px; line-height:1.65;">${data.calloutBody}</p>
      </div>
      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <a class="button" href="${contactHref}">${isAr ? 'طلب عرض أسعار تفصيلي' : 'Request an itemized quotation'}</a>
        <a class="button" href="https://wa.me/971505334861?text=${waMsg}" target="_blank" rel="noopener noreferrer" style="background:#262a22; color:#ffffff; border:1px solid #c39a68;">${isAr ? 'استشارة واتساب فورية ←' : 'WhatsApp Site Engineers →'}</a>
      </div>
    </div>
    <div style="margin-top:26px; display:flex; flex-wrap:wrap; gap:12px; align-items:center;">
      <span style="font-size:13px; font-weight:700; color:#764d20; text-transform:uppercase; letter-spacing:0.06em;">${isAr ? 'أدلة ومشاريع ذات صلة:' : 'Verified References:'}</span>
      ${relLinks}
    </div>
  </section>
${MARKER_END}`;
}

function updateServiceFile(slug, lang, data) {
  const filePath = lang === 'en'
    ? path.join(DIST_DIR, 'services', slug, 'index.html')
    : path.join(DIST_DIR, 'ar', 'services', slug, 'index.html');

  if (!fs.existsSync(filePath)) {
    console.warn(`⚠️ Missing: ${filePath}`);
    return;
  }

  let html = fs.readFileSync(filePath, 'utf8');

  // Update Head Meta Tags cleanly
  html = html.replace(/<title>[^<]+<\/title>/, `<title>${data.title}</title>`);
  html = html.replace(/<meta name="description" content="[^"]+">/, `<meta name="description" content="${data.desc}">`);
  html = html.replace(/<meta property="og:title" content="[^"]+">/, `<meta property="og:title" content="${data.title}">`);
  html = html.replace(/<meta property="og:description" content="[^"]+">/, `<meta property="og:description" content="${data.desc}">`);
  html = html.replace(/<meta name="twitter:title" content="[^"]+">/, `<meta name="twitter:title" content="${data.title}">`);
  html = html.replace(/<meta name="twitter:description" content="[^"]+">/, `<meta name="twitter:description" content="${data.desc}">`);

  // Clean de-cannibalization for interior-partitions H1 & Intro copy, and Villa Fit-Out 3D-to-site positioning
  if (slug === 'villa-fit-out' && lang === 'en') {
    html = html.replace(
      /<h1>[^<]+<\/h1><p>[^<]+<\/p>/,
      '<h1>Luxury Villa Fit-Out in Abu Dhabi.</h1><p>We take your approved 3D design and execute it on site across modern, neoclassical, and classical interiors—with hand-shaped bespoke gypsum, architectural wall detailing, custom woodwork, and porcelain finishes.</p>'
    );
  } else if (slug === 'villa-fit-out' && lang === 'ar') {
    html = html.replace(
      /<h1>[\s\S]*?<\/h1>\s*<p>[\s\S]*?<\/p>/,
      '<h1>تنفيذ ديكور وفيت آوت الفلل الفاخرة في أبوظبي.</h1>\n        <p>نأخذ تصميمك ثلاثي الأبعاد المعتمد وننفذه على أرض الواقع عبر الطرز المودرن والنيوكلاسيك والكلاسيك، مع تشكيل يدوي للجبس، تفاصيل جدارية معمارية، نجارة مخصصة، وتشطيبات البورسلان.</p>'
    );
  } else if (slug === 'interior-partitions' && lang === 'en') {
    html = html.replace(
      /<h1>[^<]+<\/h1><p>[^<]+<\/p>/,
      '<h1>Gypsum &amp; Glazed Interior Partitions.</h1><p>Commercial office glass dividers, fire-rated drywall assemblies, and residential suite divisions installed cleanly across Abu Dhabi &amp; UAE.</p>'
    );
  } else if (slug === 'interior-partitions' && lang === 'ar') {
    html = html.replace(
      /<h1>[\s\S]*?<\/h1>\s*<p>[\s\S]*?<\/p>/,
      '<h1>القواطع الجدارية والجبسية والزجاجية للمكاتب والفلل.</h1>\n        <p>تقسيم هندسي للمكاتب والغرف، جدران مقاومة للحريق معتمدة من الدفاع المدني، وتثبيت يحمي أرضيات الرخام في أبوظبي ودبي.</p>'
    );
  }

  // Strip previous enrichment block if exists (idempotency)
  const stripRegex = new RegExp(`${MARKER_START}[\\s\\S]*?${MARKER_END}\\s*`, 'g');
  html = html.replace(stripRegex, '');

  const enrichmentBlock = buildEnrichmentHtml(slug, lang, data);

  // Insert directly before the FAQ section
  const faqAnchor = '<section class="section faq-section">';
  if (!html.includes(faqAnchor)) {
    throw new Error(`Missing FAQ anchor in ${filePath}`);
  }
  html = html.replace(faqAnchor, `${enrichmentBlock}\n\n      ${faqAnchor}`);

  fs.writeFileSync(filePath, html, 'utf8');
  console.log(`✅ Enriched [${lang.toUpperCase()}]: /services/${slug}/`);
}

console.log('🚀 Upgrading all 18 commercial service pages (EN + AR)...\n');
for (const [slug, langs] of Object.entries(SERVICES_DATA)) {
  updateServiceFile(slug, 'en', langs.en);
  updateServiceFile(slug, 'ar', langs.ar);
}
console.log('\n🎉 All 18 commercial service pages upgraded successfully!');
