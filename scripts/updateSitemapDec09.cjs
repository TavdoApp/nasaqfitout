const fs = require('fs');
const path = require('path');

const SITEMAP_PATH = path.join(__dirname, '..', 'dist', 'sitemap.xml');
let xml = fs.readFileSync(SITEMAP_PATH, 'utf8');

const TODAY = '2026-12-09';

// Strip existing completed-projects <url> blocks if re-running (idempotency)
xml = xml.replace(/\s*<url>\s*<loc>https:\/\/nasaqfitout\.ae\/(?:ar\/)?completed-projects\/<\/loc>[\s\S]*?<\/url>/g, '');

const NEW_URLS = `
  <url>
    <loc>https://nasaqfitout.ae/completed-projects/</loc>
    <xhtml:link rel="alternate" hreflang="en" href="https://nasaqfitout.ae/completed-projects/"/>
    <xhtml:link rel="alternate" hreflang="ar" href="https://nasaqfitout.ae/ar/completed-projects/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://nasaqfitout.ae/completed-projects/"/>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg</image:loc>
      <image:title>Completed Luxury Neoclassical Villa Fit-Out on Saadiyat Island SDE3 Abu Dhabi</image:title>
    </image:image>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/yas-noya-project/curved-ceiling-rosettes-ac-slots.jpg</image:loc>
      <image:title>Completed Modern Transitional Villa Fit-Out on Yas Island Noya YN7 Abu Dhabi</image:title>
    </image:image>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/al-bateen-palace/monumental-circular-dome-arched-windows.jpg</image:loc>
      <image:title>Completed Classical Palatial Villa Dome Fit-Out in Al Bateen Abu Dhabi</image:title>
    </image:image>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/khalifa-city-majlis/grand-khalifa-city-majlis-completed.jpg</image:loc>
      <image:title>Completed Classical Majlis Fit-Out in Khalifa City A Abu Dhabi</image:title>
    </image:image>
  </url>
  <url>
    <loc>https://nasaqfitout.ae/ar/completed-projects/</loc>
    <xhtml:link rel="alternate" hreflang="ar" href="https://nasaqfitout.ae/ar/completed-projects/"/>
    <xhtml:link rel="alternate" hreflang="en" href="https://nasaqfitout.ae/completed-projects/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="https://nasaqfitout.ae/completed-projects/"/>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.95</priority>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/saadiyat-sde3-project/grand-chandelier-rosette-fluted-column.jpg</image:loc>
      <image:title>فيلا نيوكلاسيك منفذة في جزيرة السعديات SDE3 أبوظبي</image:title>
    </image:image>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/yas-noya-project/curved-ceiling-rosettes-ac-slots.jpg</image:loc>
      <image:title>فيلا مودرن ترانزيشنال منفذة في جزيرة ياس نويا YN7 أبوظبي</image:title>
    </image:image>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/al-bateen-palace/monumental-circular-dome-arched-windows.jpg</image:loc>
      <image:title>تشطيب قصر وفيلا كلاسيكية فاخرة في البطين أبوظبي</image:title>
    </image:image>
    <image:image>
      <image:loc>https://nasaqfitout.ae/assets/khalifa-city-majlis/grand-khalifa-city-majlis-completed.jpg</image:loc>
      <image:title>تشطيب مجلس كلاسيكي فاخر في مدينة خليفة أ أبوظبي</image:title>
    </image:image>
  </url>`;

xml = xml.replace('</urlset>', `${NEW_URLS}\n</urlset>`);

// Update <lastmod> to TODAY on key updated URLs (keeping rest unchanged or clean)
const UPDATED_URLS = [
  'https://nasaqfitout.ae/',
  'https://nasaqfitout.ae/ar/',
  'https://nasaqfitout.ae/projects/',
  'https://nasaqfitout.ae/ar/projects/',
  'https://nasaqfitout.ae/services/villa-fit-out/',
  'https://nasaqfitout.ae/ar/services/villa-fit-out/',
  'https://nasaqfitout.ae/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
  'https://nasaqfitout.ae/ar/insights/saadiyat-island-sde3-luxury-villa-handcrafted-fitout-case-study/',
  'https://nasaqfitout.ae/insights/saadiyat-island-72-hour-fit-out-case-study/',
  'https://nasaqfitout.ae/ar/insights/saadiyat-island-72-hour-fit-out-case-study/',
  'https://nasaqfitout.ae/insights/yas-island-noya-villa-fitout-yn7-case-study/',
  'https://nasaqfitout.ae/ar/insights/yas-island-noya-villa-fitout-yn7-case-study/',
  'https://nasaqfitout.ae/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/',
  'https://nasaqfitout.ae/ar/insights/al-bateen-luxury-palatial-villa-fitout-2019-case-study/',
  'https://nasaqfitout.ae/insights/khalifa-city-luxury-majlis-al-ameri-case-study/',
  'https://nasaqfitout.ae/ar/insights/khalifa-city-luxury-majlis-al-ameri-case-study/',
  'https://nasaqfitout.ae/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/',
  'https://nasaqfitout.ae/ar/insights/villa-fitout-al-ketbi-mbz-integrity-case-study/',
  'https://nasaqfitout.ae/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/',
  'https://nasaqfitout.ae/ar/insights/al-ain-villa-fitout-al-kaabi-al-dhahir-case-study/'
];

for (const u of UPDATED_URLS) {
  const escaped = u.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(<url>\\s*<loc>${escaped}</loc>[\\s\\S]*?<lastmod>)[^<]+(</lastmod>)`);
  xml = xml.replace(re, `$1${TODAY}$2`);
}

fs.writeFileSync(SITEMAP_PATH, xml, 'utf8');
const count = (xml.match(/<url>/g) || []).length;
console.log(`✅ Updated dist/sitemap.xml (total URLs: ${count}).`);
