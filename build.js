const fs = require('fs');
const path = require('path');
/* جذر المستودع: تحتاجه كل دوال البناء */
const ROOT_DIR = __dirname;

/* ===== أسماء الدول بالعربية ===== */
const CN_AR = {
AF:'أفغانستان',AL:'ألبانيا',DZ:'الجزائر',AD:'أندورا',AO:'أنغولا',AR:'الأرجنتين',AM:'أرمينيا',
AU:'أستراليا',AT:'النمسا',AZ:'أذربيجان',BH:'البحرين',BD:'بنغلاديش',BY:'بيلاروسيا',BE:'بلجيكا',
BJ:'بنين',BO:'بوليفيا',BA:'البوسنة والهرسك',BW:'بوتسوانا',BR:'البرازيل',BG:'بلغاريا',BF:'بوركينا فاسو',
BI:'بوروندي',KH:'كمبوديا',CM:'الكاميرون',CA:'كندا',CV:'الرأس الأخضر',CF:'إفريقيا الوسطى',TD:'تشاد',
CL:'تشيلي',CN:'الصين',CO:'كولومبيا',KM:'جزر القمر',CG:'الكونغو',CD:'الكونغو الديمقراطية',CR:'كوستاريكا',
CI:'ساحل العاج',HR:'كرواتيا',CU:'كوبا',CY:'قبرص',CZ:'التشيك',DK:'الدنمارك',DJ:'جيبوتي',DO:'الدومينيكان',
EC:'الإكوادور',EG:'مصر',SV:'السلفادور',EE:'إستونيا',ET:'إثيوبيا',FI:'فنلندا',FR:'فرنسا',GA:'الغابون',
GM:'غامبيا',GE:'جورجيا',DE:'ألمانيا',GH:'غانا',GR:'اليونان',GT:'غواتيمالا',GN:'غينيا',HT:'هايتي',
HN:'هندوراس',HK:'هونغ كونغ',HU:'المجر',IS:'آيسلندا',IN:'الهند',ID:'إندونيسيا',IR:'إيران',IQ:'العراق',
IE:'أيرلندا',IL:'إسرائيل',IT:'إيطاليا',JM:'جامايكا',JP:'اليابان',JO:'الأردن',KZ:'كازاخستان',KE:'كينيا',
KW:'الكويت',KG:'قيرغيزستان',LA:'لاوس',LV:'لاتفيا',LB:'لبنان',LY:'ليبيا',LT:'ليتوانيا',LU:'لوكسمبورغ',
MK:'مقدونيا الشمالية',MG:'مدغشقر',MW:'مالاوي',MY:'ماليزيا',ML:'مالي',MT:'مالطا',MR:'موريتانيا',
MU:'موريشيوس',MX:'المكسيك',MD:'مولدوفا',MN:'منغوليا',ME:'الجبل الأسود',MA:'المغرب',MZ:'موزمبيق',
MM:'ميانمار',NA:'ناميبيا',NP:'نيبال',NL:'هولندا',NZ:'نيوزيلندا',NI:'نيكاراغوا',NE:'النيجر',
NG:'نيجيريا',KP:'كوريا الشمالية',NO:'النرويج',OM:'عُمان',PK:'باكستان',PS:'فلسطين',PA:'بنما',
PY:'باراغواي',PE:'بيرو',PH:'الفلبين',PL:'بولندا',PT:'البرتغال',PR:'بورتوريكو',QA:'قطر',RO:'رومانيا',
RU:'روسيا',RW:'رواندا',SA:'السعودية',SN:'السنغال',RS:'صربيا',SG:'سنغافورة',SK:'سلوفاكيا',SI:'سلوفينيا',
SO:'الصومال',ZA:'جنوب إفريقيا',KR:'كوريا الجنوبية',SS:'جنوب السودان',ES:'إسبانيا',LK:'سريلانكا',
SD:'السودان',SE:'السويد',CH:'سويسرا',SY:'سوريا',TW:'تايوان',TJ:'طاجيكستان',TZ:'تنزانيا',TH:'تايلاند',
TG:'توغو',TN:'تونس',TR:'تركيا',TM:'تركمانستان',UG:'أوغندا',UA:'أوكرانيا',AE:'الإمارات',
GB:'المملكة المتحدة',US:'الولايات المتحدة',UY:'أوروغواي',UZ:'أوزبكستان',VE:'فنزويلا',VN:'فيتنام',
YE:'اليمن',ZM:'زامبيا',ZW:'زيمبابوي',
AG:'أنتيغوا وباربودا',AI:'أنغويلا',AQ:'القارة القطبية الجنوبية',AS:'ساموا الأمريكية',AW:'أروبا',
BB:'باربادوس',BM:'برمودا',BN:'بروناي',BQ:'بونير',BS:'جزر البهاما',BZ:'بليز',CW:'كوراساو',
DM:'دومينيكا',ER:'إريتريا',FJ:'فيجي',FK:'جزر فوكلاند',FO:'جزر فارو',GD:'غرينادا',
GF:'غويانا الفرنسية',GI:'جبل طارق',GL:'غرينلاند',GP:'غوادلوب',GU:'غوام',GY:'غيانا',
IM:'جزيرة مان',KN:'سانت كيتس ونيفيس',KY:'جزر كايمان',LC:'سانت لوسيا',LI:'ليختنشتاين',
LR:'ليبيريا',LS:'ليسوتو',MC:'موناكو',MO:'ماكاو',MQ:'مارتينيك',MV:'المالديف',
NC:'كاليدونيا الجديدة',PF:'بولينيزيا الفرنسية',RE:'ريونيون',SC:'سيشل',SL:'سيراليون',
SM:'سان مارينو',SR:'سورينام',TO:'تونغا',TT:'ترينيداد وتوباغو',
UM:'جزر الولايات المتحدة الصغيرة النائية',VA:'الفاتيكان',VC:'سانت فنسنت والغرينادين',
VG:'جزر العذراء البريطانية',VI:'جزر العذراء الأمريكية',VU:'فانواتو',XK:'كوسوفو',YT:'مايوت'
};

/* مرايا متعددة: إن تعثّرت واحدة نجرّب التالية */
const MIRRORS = [
  'https://de2.api.radio-browser.info',
  'https://nl1.api.radio-browser.info',
  'https://at1.api.radio-browser.info'
];

async function fetchCountries() {
  for (const m of MIRRORS) {
    try {
      const res = await fetch(m + '/json/countries?order=stationcount&reverse=true&limit=300', {
        headers: { 'User-Agent': 'worldliveradio-ssg/1.0' }
      });
      if (!res.ok) continue;
      const d = await res.json();
      if (Array.isArray(d) && d.length) return d;
    } catch (e) {}
  }
  return [];
}

/* العدد الحقيقي القابل للتشغيل في المتصفح لكل دولة — لا العدد الخام عند
   Radio Browser. القاعدة مطابقة لمنطق clean() في الصفحات: hidebroken=true،
   بلا بث http على عنوان IP عددي (لا شهادة أمان له فيفشل دائمًا)، بلا
   المحظورات، وبلا المكرّرات بالرابط نفسه. أي فشل يعيد خريطة ناقصة،
   والدول الناقصة تستخدم العدد الخام كما كان. */
async function fetchPlayableCounts(all) {
  let blocked = {};
  try { blocked = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'blocked-stations.json'), 'utf8')); } catch (e) {}
  const bu = new Set((blocked.uuids || []).map(x => String(x).toLowerCase()));
  const bh = (blocked.hosts || []).map(x => String(x).toLowerCase()).filter(Boolean);
  const norm = u => String(u || '').toLowerCase().replace(/^https?:\/\//, '').replace(/[?#].*$/, '').replace(/\/+$/, '');
  const ipRe = /^\d{1,3}(\.\d{1,3}){3}$/;
  const counts = {};
  const ccs = all.map(c => (c.iso_3166_1 || '').toUpperCase()).filter(x => x.length === 2);
  let idx = 0;
  async function worker() {
    while (idx < ccs.length) {
      const cc = ccs[idx++];
      for (const m of MIRRORS) {
        try {
          const res = await fetch(m + '/json/stations/search?hidebroken=true&limit=20000&countrycode=' + cc, {
            headers: { 'User-Agent': 'worldliveradio-ssg/1.0' },
            signal: AbortSignal.timeout(25000)
          });
          if (!res.ok) continue;
          const d = await res.json();
          if (!Array.isArray(d)) continue;
          const seen = new Set();
          let n = 0;
          for (const s of d) {
            if (s.stationuuid && bu.has(String(s.stationuuid).toLowerCase())) continue;
            const hay = ((s.url || '') + ' ' + (s.url_resolved || '') + ' ' + (s.homepage || '')).toLowerCase();
            if (bh.some(h => hay.includes(h))) continue;
            if (!s.name || s.name.trim().length < 2) continue;
            let u = s.url_resolved || s.url || '';
            if (u.startsWith('http://')) {
              const host = u.slice(7).split('/')[0].split(':')[0];
              if (ipRe.test(host)) continue;
              u = 'https://' + u.slice(7);
            }
            if (!u.startsWith('https://')) continue;
            const k = norm(u);
            if (!k || seen.has(k)) continue;
            seen.add(k); n++;
          }
          counts[cc] = n;
          break;
        } catch (e) {}
      }
    }
  }
  await Promise.all(Array.from({ length: 8 }, worker));
  return counts;
}

/* الحروف المزيّنة تتحول إلى أصلها: Côte → cote، Türkiye → turkiye، Réunion → reunion */
function slugify(name) {
  return String(name || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
/* الطريقة القديمة كانت تحذف هذه الحروف (c-te-d-ivoire). نبقي روابطها القديمة
   صفحاتِ تحويل فورية، حتى لا يجد من يفتحها — أو جوجل — صفحة خطأ */
function oldSlugify(name) {
  return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
function redirectPage(slug, en) {
  const to = '/countries/' + slug + '.html';
  return '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8">\n' +
    '<title>' + esc(en) + ' Radio Live | LiveRadio</title>\n' +
    '<link rel="canonical" href="https://worldliveradio.com' + to + '">\n' +
    '<meta http-equiv="refresh" content="0; url=' + to + '">\n' +
    '<script>location.replace(' + JSON.stringify(to) + '+location.search+location.hash);</script>\n' +
    '</head><body><p>This page has moved to <a href="' + to + '">' + esc(en) + ' radio</a>.</p></body></html>\n';
}

/* تحويلات لروابط قديمة خارج stations/ (مقالات ومدن حُذفت): قائمة مزروعة في
   redirect-stubs.json {مسار: هدف} تُكتب بعد كل عمليات التنظيف في التوليد
   (ar/articles والمدن تحذف الملفات غير المعروفة)، فلا تختفي أبداً ولا تتحول
   روابط عرفها جوجل إلى 404. بلا noindex حتى تُصنَّف تحويلات لا مستبعدة.
   لا نكتب فوق صفحة حقيقية إن عاد المسار للوجود. */
function writeRedirectStubs(root) {
  try {
    const map = JSON.parse(fs.readFileSync(path.join(root, 'redirect-stubs.json'), 'utf8'));
    let n = 0;
    for (const [rel, to] of Object.entries(map)) {
      if (!/^[a-z0-9\/-]+\.html$/.test(rel) || !/^\/[a-z0-9\/-]+\.html$/.test(to)) continue;
      const fp = path.join(root, rel);
      if (fs.existsSync(fp) && fs.statSync(fp).size > 2000) continue;
      fs.mkdirSync(path.dirname(fp), { recursive: true });
      fs.writeFileSync(fp, '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8">\n' +
        '<title>Redirecting… | LiveRadio</title>\n' +
        '<link rel="canonical" href="https://worldliveradio.com' + to + '">\n' +
        '<meta http-equiv="refresh" content="0; url=' + to + '">\n' +
        '<script>location.replace(' + JSON.stringify(to) + '+location.search+location.hash);</script>\n' +
        '</head><body><p>This page has moved to <a href="' + to + '">https://worldliveradio.com' + to + '</a>.</p></body></html>\n');
      n++;
    }
    console.log('redirect-stubs: ' + n + ' تحويلة');
  } catch (e) { console.log('redirect-stubs: ' + e.message); }
}

function esc(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ===== البيانات المنظمة (JSON-LD) =====
   أنواع يدعمها جوجل فعلاً: مسار التنقل (Breadcrumb)، المقال (Article)، واسم الموقع.
   لا تقييمات ولا نجوم: جوجل يمنع التقييمات التي يكتبها الموقع عن نفسه. */
const SITE_URL = 'https://worldliveradio.com';
const ORG = { '@type': 'Organization', '@id': SITE_URL + '/#org', name: 'LiveRadio', url: SITE_URL + '/',
  logo: { '@type': 'ImageObject', url: SITE_URL + '/icon-512.png', width: 512, height: 512 } };
function ldScript(graph) {
  /* "</" داخل النص قد يُغلق الوسم مبكراً */
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 1)
    .replace(/</g, '\\u003c');
  return '<script type="application/ld+json">\n' + json + '\n</script>';
}
function plain(html, n) {
  const t = String(html || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  if (!n || t.length <= n) return t;
  const cut = t.slice(0, n); return cut.slice(0, Math.max(cut.lastIndexOf(' '), n - 20)).trim() + '…';
}
function countryLd(o) {
  const url = `${SITE_URL}/countries/${o.slug}.html`;
  const g = [];
  const page = {
    '@type': 'CollectionPage', '@id': url + '#page', url,
    name: `${o.en} Radio Live — Free Online Radio Stations`,
    description: `Listen to ${o.en} radio live online, free. News, music, sport and talk stations from ${o.en}.`,
    inLanguage: ['en', 'ar'], isPartOf: { '@id': SITE_URL + '/#website' },
    about: { '@type': 'Country', name: o.en }, breadcrumb: { '@id': url + '#crumbs' }, dateModified: o.date
  };
  g.push(page);
  g.push({ '@type': 'BreadcrumbList', '@id': url + '#crumbs', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'LiveRadio', item: SITE_URL + '/' },
    { '@type': 'ListItem', position: 2, name: `${o.en} Radio`, item: url } ] });
  if (o.descEn || o.descAr) {
    const words = plain(o.descEn || o.descAr).split(' ').length;
    const art = {
      '@type': 'Article', '@id': url + '#article', mainEntityOfPage: { '@id': url + '#page' },
      headline: `Radio in ${o.en}: history and main stations`.slice(0, 110),
      alternativeHeadline: `الإذاعة في ${o.ar}: التاريخ وأبرز المحطات`,
      description: plain(o.descEn || o.descAr, 160),
      inLanguage: ['en', 'ar'], wordCount: words,
      datePublished: o.date, dateModified: o.date,
      author: { '@id': SITE_URL + '/#org' }, publisher: { '@id': SITE_URL + '/#org' },
      about: { '@type': 'Country', name: o.en }
    };
    if (o.sources && o.sources.length)
      art.citation = o.sources.map(x => ({ '@type': 'CreativeWork', name: x.t || x.u, url: x.u }));
    g.push(art);
    page.mainEntity = { '@id': url + '#article' };
  }
  g.push(ORG);
  return ldScript(g);
}
function articleLd(a) {
  const url = `${SITE_URL}/articles/${a.slug}.html`;
  const t = a.title || {}, d = a.desc || {};
  const art = {
    '@type': 'Article', '@id': url + '#article', url, mainEntityOfPage: url,
    headline: String(t.en || t.ar || a.slug).slice(0, 110),
    description: plain(d.en || d.ar, 160), inLanguage: ['en', 'ar'],
    datePublished: a.date, dateModified: a.updated || a.date,
    author: { '@type': 'Person', name: 'Rachid Sayagh', url: SITE_URL + '/author.html' }, publisher: { '@id': SITE_URL + '/#org' },
    isPartOf: { '@id': SITE_URL + '/#website' }
  };
  if (t.ar && t.en) art.alternativeHeadline = String(t.ar);
  if (a.tag && a.tag.en) art.articleSection = a.tag.en;
  if (a.kw && ((a.kw.en || []).length || (a.kw.ar || []).length))
    art.keywords = [].concat(a.kw.en || [], a.kw.ar || []).slice(0, 16).join(', ');
  return ldScript([art,
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'LiveRadio', item: SITE_URL + '/' },
      { '@type': 'ListItem', position: 2, name: 'Articles', item: SITE_URL + '/articles.html' },
      { '@type': 'ListItem', position: 3, name: String(t.en || t.ar || a.slug).slice(0, 110), item: url } ] },
    ORG]);
}
/* صفحات المقالات يكتبها التطبيق؛ نضيف إليها الكتلة بين علامتين، فإن أعاد التطبيق
   كتابة المقال، تعود الكتلة في البناء التالي. لا نكتب الملف إلا إن تغيّر. */
function injectArticles(root) {
  let arts = [];
  try { arts = JSON.parse(fs.readFileSync(path.join(root, 'articles.json'), 'utf8')); } catch (e) { return 0; }
  /* نسخة خفيفة للرئيسية وقائمة المقالات: بلا كلمات مفتاحية ووصف مقتطع،
     توفّر ~160 ك.ب مضغوطة من أول تحميل (فحص PageSpeed 2026-12-24) */
  try {
    const lite = arts.map(a => {
      if (!a || typeof a !== 'object') return a;
      const d = Object.assign({}, a);
      if (typeof d.thumb === 'string') d.thumb = d.thumb.replace('https://worldliveradio.com/assets/', 'https://pub-642805d929cc4751b7d20a9c9b1fb013.r2.dev/').replace('../assets/', 'https://pub-642805d929cc4751b7d20a9c9b1fb013.r2.dev/');
      delete d.kw;
      if (d.desc && typeof d.desc === 'object') {
        const nd = {};
        for (const k of Object.keys(d.desc)) nd[k] = typeof d.desc[k] === 'string' ? d.desc[k].slice(0, 180) : d.desc[k];
        d.desc = nd;
      }
      return d;
    });
    fs.writeFileSync(path.join(root, 'articles-lite.json'), JSON.stringify(lite));
  } catch (e) {}
  let n = 0;
  arts.forEach(a => {
    if (!a || !a.slug || !/^[a-z0-9-]+$/.test(a.slug)) return;
    const f = path.join(root, 'articles', a.slug + '.html');
    if (!fs.existsSync(f)) return;
    const html = fs.readFileSync(f, 'utf8');
    const block = '<!--ld:start-->\n' + articleLd(a) + '\n<!--ld:end-->';
    let out;
    if (html.includes('<!--ld:start-->')) out = html.replace(/<!--ld:start-->[\s\S]*?<!--ld:end-->/, () => block);
    else if (html.includes('</head>')) out = html.replace('</head>', () => block + '\n</head>');
    else return;
    /* إزالة Adsterra نهائياً (قرار 2026-12-24 قبل التقدم لـAdSense) */
    out = out.replace(/[ \t]*<script src="\/adsterra\.js" defer><\/script>\n?/g, '');
    /* كود AdSense في رأس كل مقال لمراجعة القبول */
    if (!out.includes('adsbygoogle.js?client=ca-pub-9924679070395401') && out.includes('</head>'))
      out = out.replace('</head>', () => '<link rel="preconnect" href="https://pagead2.googlesyndication.com">\n<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9924679070395401" crossorigin="anonymous"></script>\n</head>');
    else if (!out.includes('preconnect" href="https://pagead2.googlesyndication.com"'))
      out = out.replace('<script async src="https://pagead2.googlesyndication.com',
        '<link rel="preconnect" href="https://pagead2.googlesyndication.com">\n<script async src="https://pagead2.googlesyndication.com');
    /* محرك الإعلانات (مطفأ حتى يُشغَّل ads.json) */
    out = out.replace('<script src="/assets/ads.js" defer></script>', '<script src="/ads.js" defer></script>');
    if (!out.includes('/ads.js"') && out.includes('</body>'))
      out = out.replace('</body>', () => '<script src="/ads.js" defer></script>\n</body>');
    /* أيقونة الموقع + روابط تذييل موحّدة في كل مقال (فحص AdSense 2026-12-24) */
    if (!out.includes('rel="icon"') && out.includes('</head>'))
      out = out.replace('</head>', () => '<link rel="icon" href="../icon-192.png">\n</head>');
    if (!out.includes('../editorial.html') || !out.includes('../terms.html')) {
      const extra = (!out.includes('../editorial.html') ? '    <a href="../editorial.html" data-en="Editorial standards" data-ar="معايير التحرير">Editorial standards</a>\n' : '') +
        (!out.includes('../terms.html') ? '    <a href="../terms.html" data-en="Terms of use" data-ar="شروط الاستخدام">Terms of use</a>\n' : '') +
        (!out.includes('../broadcasters.html') ? '    <a href="../broadcasters.html" data-en="For broadcasters" data-ar="للمذيعين">For broadcasters</a>\n' : '');
      out = out.replace(/(<footer>[\s\S]*?<\/nav>)/, m => m.replace('</nav>', () => extra + '  </nav>'));
    }
    out = out.split('../assets/').join('https://pub-642805d929cc4751b7d20a9c9b1fb013.r2.dev/').split('https://worldliveradio.com/assets/').join('https://pub-642805d929cc4751b7d20a9c9b1fb013.r2.dev/');
    /* أزرار المشاركة، زر محطات الدولة، الكلمات المفتاحية، والصورة كاملة */
    if (!out.includes('/art.js"') && out.includes('</body>'))
      out = out.replace('</body>', () => '<script src="/art.js" defer></script>\n</body>');
    /* صورة الرأس (LCP): الهاتف يأخذ النسخة المصغّرة (720 بكسل) بدل 1376،
       بلا lazy (يؤخر الـLCP) ومع أبعاد صريحة ضد إزاحة التخطيط.
       الوسم يُطابَق بأي ترتيب للسمات — المقالات الحديثة تضع fetchpriority قبل src. */
    out = out.replace(/<img class="heroimg"[^>]*>/, (m) => {
      const sm = m.match(/src="([^"]*?)-hero\.(webp|jpg|png)"/);
      if (!sm) return m;
      const base = sm[1], ext = sm[2];
      const alt = (m.match(/alt="[^"]*"/) || ['alt=""'])[0];
      const thumb = base + '-thumb.' + ext;
      const local = path.join(root, thumb.replace(/^(https?:\/\/[^/]+\/|\.\.\/|\/)+/, ''));
      const srcset = fs.existsSync(local)
        ? ' srcset="' + thumb + ' 720w, ' + base + '-hero.' + ext + ' 1376w" sizes="(max-width: 800px) 100vw, 760px"'
        : '';
      return '<img class="heroimg" fetchpriority="high" width="1376" height="768" src="' + base + '-hero.' + ext + '"' + srcset + ' ' + alt + '>';
    });
    if (!out.includes('/social.js"') && out.includes('</body>'))
      out = out.replace('</body>', () => '<script src="/social.js" defer></script>\n</body>');

    /* Byline + related articles baked (Phase1 2027-01-02); AR twin inherits */
    const byline = '<!--byline:start--><p class="byline" data-en="By Rachid Sayagh, Editor" data-ar="بقلم رشيد الصياغ، محرر">By <a href="../author.html">Rachid Sayagh</a>, Editor</p><!--byline:end-->';
    if (out.includes('<!--byline:start-->')) out = out.replace(/<!--byline:start-->[\s\S]*?<!--byline:end-->/, () => byline);
    else if (out.includes('</h1>')) out = out.replace('</h1>', () => '</h1>\n' + byline);
    const normCat = c => String(c || '').toLowerCase().replace(/^sports?$/, 'sport');
    const rel = arts.filter(x => x && x.slug && x.slug !== a.slug && normCat(x.cat) === normCat(a.cat)).slice(0, 4);
    if (rel.length) {
      const relHtml = '<!--related:start--><nav class="related"><h2 data-en="Related articles" data-ar="مقالات ذات صلة">Related articles</h2><ul>' +
        rel.map(x => '<li><a href="' + x.slug + '.html" data-en="' + esc((x.title && x.title.en) || x.slug) + '" data-ar="' + esc((x.title && x.title.ar) || (x.title && x.title.en) || x.slug) + '">' + esc((x.title && x.title.en) || x.slug) + '</a></li>').join('') +
        '</ul></nav><!--related:end-->';
      if (out.includes('<!--related:start-->')) out = out.replace(/<!--related:start-->[\s\S]*?<!--related:end-->/, () => relHtml);
      else if (out.includes('</main>')) out = out.replace('</main>', () => relHtml + '\n</main>');
    }
    if (out !== html) { fs.writeFileSync(f, out); n++; }
  });
  return n;
}

/* ===== فحص الروابط =====
   الداخلية: في كل بناء (سريع، من الملفات نفسها).
   الخارجية (المصادر وروابط المقالات): أسبوعياً أو عند التشغيل اليدوي فقط،
   حتى لا نطرق مواقع الناس مع كل نشر. النتيجة في link-report.txt */
function listHtml(dir, rel) {
  let out = [];
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f), r = rel ? rel + '/' + f : f;
    if (f.startsWith('.') || f === 'node_modules') continue;
    if (fs.statSync(full).isDirectory()) { if (['articles', 'countries'].includes(r)) out = out.concat(listHtml(full, r)); }
    else if (f.endsWith('.html') && !['country-template.html', 'station-template.html', 'landing-template.html'].includes(f)) out.push(r);
  }
  return out;
}
function decodeAttr(t) { return t.replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); }
function linksOf(html) {
  const out = [];
  /* روابط تبنيها السكربتات أجزاءً ('./' + slug) ليست روابط حقيقية */
  html = html.replace(/<script[\s\S]*?<\/script>/gi, '');
  const take = h => { const re = /href=["']([^"']+)["']/g; let m; while ((m = re.exec(h))) out.push(m[1]); };
  take(html);
  const re2 = /data-(?:en|ar)="([^"]*)"/g; let m;
  while ((m = re2.exec(html))) take(decodeAttr(m[1]));
  return out;
}
const SKIP_HOSTS = /(^|\.)(googleapis|gstatic|googletagmanager|googlesyndication|google-analytics)\.com$/;
async function checkUrl(u) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 12000);
  try {
    const r = await fetch(u, { method: 'GET', redirect: 'follow', signal: ctl.signal,
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; LiveRadioLinkCheck/1.0; +https://worldliveradio.com)', 'Accept': 'text/html,*/*' } });
    try { r.body && r.body.cancel && r.body.cancel(); } catch (e) {}
    if (r.status === 404 || r.status === 410) return 'broken:' + r.status;
    if (r.status >= 400) return 'blocked:' + r.status;    /* مواقع تمنع البرامج الآلية — ليست بالضرورة معطلة */
    return 'ok';
  } catch (e) {
    const c = (e.cause && e.cause.code) || e.name || 'error';
    return /ENOTFOUND|EAI_AGAIN|ECONNREFUSED|CERT|ERR_TLS/i.test(c) ? 'broken:' + c : 'blocked:' + c;
  } finally { clearTimeout(t); }
}
async function checkLinks(root) {
  const SITE = 'https://worldliveradio.com/';
  const pages = listHtml(root, '');
  const exists = new Set(pages.concat(['articles.json', 'site.json', 'countries-index.json', 'sitemap.xml',
    'ads.json', 'ads.js', 'llms.txt', 'robots.txt', 'manifest.json', 'icon-192.png', 'icon-512.png', 'blocked-stations.json']));
  /* كل ملفات المستودع، بالمجلدات الفرعية (assets وtk…): كان الفحص يعرف ملفات الجذر فقط، فبدت كل صورة في assets «معطّلة» */
  (function walk(dir, rel) {
    for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
      if (f.name.startsWith('.') || f.name === 'node_modules') continue;
      const r = rel ? rel + '/' + f.name : f.name;
      if (f.isDirectory()) walk(path.join(dir, f.name), r); else exists.add(r);
    }
  })(root, '');
  const internal = [], ext = new Map();
  for (const pg of pages) {
    const html = fs.readFileSync(path.join(root, pg), 'utf8');
    const base = html.includes('<base href="/">') ? SITE : SITE + pg;
    for (const h of linksOf(html)) {
      if (/^(mailto:|tel:|javascript:|#|data:)/.test(h) || h.includes('{{')) continue;
      let u; try { u = new URL(h, base); } catch (e) { continue; }
      if (u.host && u.host !== 'worldliveradio.com') {
        if (!SKIP_HOSTS.test(u.host) && /^https?:$/.test(u.protocol)) {
          const k = u.href.split('#')[0]; if (!ext.has(k)) ext.set(k, new Set()); ext.get(k).add(pg);
        }
        continue;
      }
      let p = decodeURIComponent(u.pathname).replace(/^\//, '');
      if (p === '' || p.endsWith('/')) p += 'index.html';
      if (!exists.has(p)) internal.push({ page: pg, link: h });
    }
  }
  /* مصادر مقالات الدول من countries.json أيضاً */
  try {
    JSON.parse(fs.readFileSync(path.join(root, 'countries.json'), 'utf8')).forEach(c =>
      (c.sources || []).forEach(x => { if (x && x.u) { if (!ext.has(x.u)) ext.set(x.u, new Set()); ext.get(x.u).add('countries/' + (c.slug || c.cc) + '.html'); } }));
  } catch (e) {}

  let old = {}; try { old = JSON.parse(fs.readFileSync(path.join(root, 'link-report.json'), 'utf8')); } catch (e) {}
  const ev = process.env.GITHUB_EVENT_NAME || '';
  let external = old.external || null;
  if (process.env.GITHUB_ACTIONS && (ev === 'schedule' || ev === 'workflow_dispatch')) {
    const urls = [...ext.keys()], res = {};
    let i = 0;
    await Promise.all(Array.from({ length: 6 }, async () => { while (i < urls.length) { const u = urls[i++]; res[u] = await checkUrl(u); } }));
    external = { checked: new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC', total: urls.length,
      broken: urls.filter(u => res[u].startsWith('broken')).map(u => ({ url: u, why: res[u].split(':')[1], pages: [...ext.get(u)] })),
      blocked: urls.filter(u => res[u].startsWith('blocked')).map(u => ({ url: u, why: res[u].split(':')[1], pages: [...ext.get(u)] })) };
  }
  /* بين الفحوص الأسبوعية: نُسقط فوراً ما لم يعد في أي صفحة (أزلته أو استبدلته)، ونحدّث صفحات الباقي */
  if (external && external !== old.external) {} else if (external) {
    const still = x => ext.has(x.url);
    const upd = x => ({ ...x, pages: [...ext.get(x.url)] });
    external = { ...external, broken: (external.broken || []).filter(still).map(upd), blocked: (external.blocked || []).filter(still).map(upd) };
  }
  const report = { built: new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC', pages: pages.length, internal, external };
  fs.writeFileSync(path.join(root, 'link-report.json'), JSON.stringify(report, null, 1));

  const L = [];
  L.push('تقرير الروابط — LiveRadio', 'آخر بناء: ' + report.built + '  |  الصفحات المفحوصة: ' + report.pages, '');
  L.push('== الروابط الداخلية المعطلة: ' + internal.length + ' ==');
  internal.forEach(x => L.push('  ✗ ' + x.page + '  ←  ' + x.link));
  if (!internal.length) L.push('  ✓ لا شيء');
  L.push('');
  if (external) {
    L.push('== الروابط الخارجية (آخر فحص: ' + external.checked + ' — ' + external.total + ' رابطاً) ==', '');
    L.push('معطلة فعلاً (' + external.broken.length + ') — استبدلها:');
    external.broken.forEach(x => L.push('  ✗ ' + x.url + '  [' + x.why + ']  في: ' + x.pages.join('، ')));
    if (!external.broken.length) L.push('  ✓ لا شيء');
    L.push('', 'لم يُتح فحصها (' + external.blocked.length + ') — غالباً تعمل، لكن الموقع يمنع البرامج الآلية. افتحها يدوياً إن شئت:');
    external.blocked.forEach(x => L.push('  ? ' + x.url + '  [' + x.why + ']'));
    if (!external.blocked.length) L.push('  ✓ لا شيء');
  } else L.push('== الروابط الخارجية: تُفحص أسبوعياً، أو حين تشغّل الأتمتة يدوياً من Actions ==');
  fs.writeFileSync(path.join(root, 'link-report.txt'), L.join('\n') + '\n');
  console.log('فحص الروابط: داخلية معطلة ' + internal.length + (external ? ' | خارجية معطلة ' + external.broken.length + ' من ' + external.total : ''));
}


async function generatePages() {
  const root = __dirname;
  const template = fs.readFileSync(path.join(root, 'country-template.html'), 'utf8');
  let INTROS = {};
  try { const o = JSON.parse(fs.readFileSync(path.join(root, 'country-intros.json'), 'utf8')); for (const k of Object.keys(o)) INTROS[k.toUpperCase()] = o[k]; } catch (e) {}

  let custom = [];
  const dataPath = path.join(root, 'countries.json');
  if (fs.existsSync(dataPath)) {
    try { custom = JSON.parse(fs.readFileSync(dataPath, 'utf8')); } catch (e) {}
  }

  console.log('جاري جلب الدول...');
  const all = await fetchCountries();
  if (!all.length) { console.error('تعذّر جلب الدول — تم إيقاف التوليد'); process.exit(1); }
  const playableCounts = await fetchPlayableCounts(all).catch(() => ({}));
  console.log('أعداد قابلة للتشغيل: ' + Object.keys(playableCounts).length + ' دولة');

  const outDir = path.join(root, 'countries');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
  const arDir = path.join(root, 'ar', 'countries');
  if (!fs.existsSync(arDir)) fs.mkdirSync(arDir, { recursive: true });
  const arUrls = [];

  const today = new Date().toISOString().split('T')[0];
  const OLD = readOldSitemap(root);
  const pages = [];

  all.forEach(c => {
    if (!c.iso_3166_1 || c.iso_3166_1.length !== 2) return;
    /* العتبة 3 لا 5: دول بمحطات قليلة (3-4) كانت تخرج من الفهرس والخريطة كلما تأرجح
       عدد محطاتها حول 5، بينما يبقى ملف صفحتها في المستودع يتيماً بلا أي رابط. */
    if ((c.stationcount || 0) < 3) return;

    const cc = c.iso_3166_1.toUpperCase();
    const en = c.name;
    const ar = CN_AR[cc] || en;
    const slug = slugify(en);
    if (!slug) return;

    const my = custom.find(a => (a.cc || '').toUpperCase() === cc) || {};
    const artEn = my.descEn || '';
    const artAr = my.descAr || '';
    /* بلا مقال: فقرة تعريفية من بيانات المحطات (country-intros.json) إن وُجدت. تُعرض نصاً،
       ولا تُعلن «مقالاً» في البيانات المنظمة لأنها ليست كذلك */
    const intro = (!artEn && !artAr) ? (INTROS[cc] || null) : null;
    const pEsc = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const descEn = artEn || (intro && intro.en ? '<p>' + pEsc(intro.en) + '</p>' : '');
    const descAr = artAr || (intro && intro.ar ? '<p>' + pEsc(intro.ar) + '</p>' : '');
    /* بلا مقال: نحتفظ بالتاريخ السابق، حتى لا تبدو كل الصفحات «معدّلة» كل أسبوع */
    const date = my.date || OLD[`https://worldliveradio.com/countries/${slug}.html`] || today;
    const hide = (!descEn && !descAr) ? ' style="display:none"' : '';
    const srcs = (Array.isArray(my.sources) ? my.sources : [])
      .filter(x => x && /^https?:\/\//.test(x.u || ''));
    const sourcesHtml = srcs.length
      ? '<div class="srcs"><h3 data-en="Sources" data-ar="المصادر">Sources</h3><ol>' +
        srcs.map(x => '<li><a href="' + esc(x.u) + '" target="_blank" rel="noopener nofollow">' +
          esc(x.t || x.u) + '</a></li>').join('') + '</ol></div>'
      : '';

    const html = template
      .replace(/\{\{cc\}\}/g, cc)
      .replace(/\{\{slug\}\}/g, slug)
      .replace(/\{\{en\}\}/g, esc(en))
      .replace(/\{\{ar\}\}/g, esc(ar))
      .replace(/\{\{date\}\}/g, date)
      /* دالة بدل نص: حتى لا تُفسَّر علامة $ داخل المقال كرمز استبدال */
      .replace(/\{\{descEn\}\}/g, () => descEn)
      .replace(/\{\{descAr\}\}/g, () => descAr)
      .replace(/\{\{sources\}\}/g, () => sourcesHtml)
      .replace(/\{\{jsonld\}\}/g, () => countryLd({ slug, en, ar, date, descEn: artEn, descAr: artAr, sources: srcs }))
      .replace(/\{\{faq\}\}/g, () => countryFaq(en, ar))
      .replace(/\{\{faqld\}\}/g, () => countryFaqLd(en))
      .replace('id="aboutSec"', 'id="aboutSec"' + hide);
    const tk = tickerData();
    const pageHtml = putTicker(html, tk.countries[cc.toUpperCase()] || tk.global);

    fs.writeFileSync(path.join(outDir, slug + '.html'), pageHtml);
    /* النسخة العربية المستقلة /ar/countries/<slug>.html: عربي أولاً، روابط أعمق بمستوى، وcanonical لنفسها */
    const arHtml = pageHtml
      .replace('<html lang="en" dir="ltr">', '<html lang="ar" dir="rtl">')
      .replace(/<title>[\s\S]*?<\/title>/, '<title>راديو ' + esc(ar) + ' مباشر — استمع إلى محطات ' + esc(ar) + ' أونلاين مجاناً | LiveRadio</title>')
      .replace(/(<meta name="description" content=")[^"]*(")/, '$1استمع إلى إذاعات ' + esc(ar) + ' مباشرة أونلاين، مجاناً وبلا تطبيق. بث FM وAM من ' + esc(ar) + ': أخبار وموسيقى ورياضة وحوار وبرامج دينية — روابط تعمل وتُحدَّث يومياً.$2')
      .replace(/(<meta name="keywords" content=")[^"]*(")/, '$1راديو ' + esc(ar) + ' مباشر, إذاعات ' + esc(ar) + ', استمع إلى راديو ' + esc(ar) + ', محطات ' + esc(ar) + ' FM$2')
      .replace('https://worldliveradio.com/countries/' + slug + '.html', 'https://worldliveradio.com/ar/countries/' + slug + '.html')
      .replace(/(<meta property="og:url" content=")https:\/\/worldliveradio\.com\/countries\//, '$1https://worldliveradio.com/ar/countries/')
      .replace(/(<meta property="og:title" content=")[^"]*(")/, '$1راديو ' + esc(ar) + ' مباشر — محطات مجانية أونلاين$2')
      .replace(/(<meta property="og:description" content=")[^"]*(")/, '$1استمع إلى إذاعات ' + esc(ar) + ' مباشرة ومجاناً: أخبار وموسيقى ورياضة وحوار.$2')
      .replace('</head>', '<script>window.__AR=1;</script></head>')
      .replace(/(["'])\.\.\//g, '$1../../');
    fs.writeFileSync(path.join(arDir, slug + '.html'), arHtml);
    arUrls.push({ loc: 'https://worldliveradio.com/ar/countries/' + slug + '.html', mod: my.date || undefined, pr: '0.7' });
    pages.push({ cc, slug, en, ar, n: (cc in playableCounts ? playableCounts[cc] : c.stationcount), hasArticle: !!(artEn || artAr), hasIntro: !!intro, date, mod: my.date || undefined });
    const legacy = oldSlugify(en);
    if (legacy && legacy !== slug) fs.writeFileSync(path.join(outDir, legacy + '.html'), redirectPage(slug, en));
  });

  /* فهرس تقرؤه الصفحة الرئيسية: الدول التي لها مقال أولاً */
  pages.sort((a, b) => (b.hasArticle - a.hasArticle) || (b.n - a.n));
  const index = pages.map(p => {
    const my = custom.find(a => (a.cc || '').toUpperCase() === p.cc) || {};
    const strip = t => String(t || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 150);
    return {
      cc: p.cc, slug: p.slug, en: p.en, ar: p.ar, date: p.date, n: p.n,
      descEn: strip(my.descEn), descAr: strip(my.descAr)
    };
  });
  fs.writeFileSync(path.join(root, 'countries-index.json'), JSON.stringify(index, null, 2));

  /* خريطة الموقع: الصفحات التي فيها مقال أعلى أولوية */
  const nArt = injectArticles(root);
  console.log('البيانات المنظمة: حُدّث ' + nArt + ' مقالاً.');
  const arArtUrls = writeArabicArticles(root);
  const before = OLD;
  const stRes = await writeStationPages(root);
  const ldUrls = await writeLandingPages(root, stRes.pool);
  bakeCountryStationLinks(root, stRes.pool, pages);
  bakeHomeAndArticleLinks(root, pages);
  const after = buildSitemap(root, pages, OLD, stRes.urls.concat(ldUrls, arUrls, arArtUrls));
  writeNewsSitemap(root);
  await writeTopWeek(root);
  preloadArticlesPage();
  tickerRootPages();
  tickerFiles();
  await notifyIndexNow(before, after);
  writeRedirectStubs(root);
  await checkLinks(root);

  console.log('تم توليد ' + pages.length + ' صفحة دولة.');
  console.log('منها ' + pages.filter(p => p.hasArticle).length + ' صفحة تحمل مقالاً.');
}

/* خرائط فرعية حسب النوع (إصلاح فهرسة 2026-12-24): sitemap.xml صارت فهرساً يشير إليها */
const SITEMAP_FILES = {
  pages: 'sitemap-pages.xml',
  countries: 'sitemap-countries.xml',
  articles: 'sitemap-articles.xml',
  'articles-ar': 'sitemap-articles-ar.xml',
  stations: 'sitemap-stations.xml'
};
function readOldSitemap(root) {
  const map = {};
  const parse = x => {
    const re = /<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g;
    let m;
    while ((m = re.exec(x))) map[m[1]] = m[2] || '';
  };
  let found = false;
  for (const f of Object.values(SITEMAP_FILES)) {
    try { parse(fs.readFileSync(path.join(root, f), 'utf8')); found = true; } catch (e) {}
  }
  if (!found) {
    try { parse(fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8')); } catch (e) {}
  }
  return map;
}

/* خريطة أخبار جوجل: مقالات آخر 48 ساعة فقط، بصيغة Google News Sitemap.
   تُفتح بها أبواب «أهم الأخبار» وDiscover للمجلة اليومية. */
function writeNewsSitemap(root) {
  let arts = [];
  try { arts = JSON.parse(fs.readFileSync(path.join(root, 'articles.json'), 'utf8')); } catch (e) {}
  const now = Date.now();
  const escX = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const rows = arts.filter(a => {
    const t = Date.parse(a.pub || a.date || '');
    return t && (now - t) < 48 * 3600 * 1000 && (now - t) > -3600 * 1000;
  }).map(a => {
    const d = new Date(Date.parse(a.pub || a.date)).toISOString();
    return '  <url>\n    <loc>https://worldliveradio.com/articles/' + a.slug + '.html</loc>\n' +
      '    <news:news>\n      <news:publication>\n        <news:name>LiveRadio</news:name>\n        <news:language>en</news:language>\n      </news:publication>\n' +
      '      <news:publication_date>' + d + '</news:publication_date>\n' +
      '      <news:title>' + escX(a.title && a.title.en) + '</news:title>\n    </news:news>\n  </url>';
  });
  fs.writeFileSync(path.join(root, 'news-sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">\n' +
    rows.join('\n') + (rows.length ? '\n' : '') + '</urlset>\n');
  console.log('خريطة أخبار جوجل: ' + rows.length + ' مقالاً.');
}

function buildSitemap(root, pages, OLD, extra) {
  const SITE = 'https://worldliveradio.com';
  let arts = [];
  try { arts = JSON.parse(fs.readFileSync(path.join(root, 'articles.json'), 'utf8')); } catch (e) {}

  /* الرئيسية وصفحة المقالات تتغيّران حين يُنشر مقال أو مقال دولة */
  const dates = arts.map(a => a.date).concat(pages.filter(p => p.hasArticle).map(p => p.date))
    .filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d || '')).sort();
  const newest = dates.length ? dates[dates.length - 1] : undefined;

  /* lastmod صادق فقط (إصلاح 2026-12-24): تاريخ نشر المقال أو تاريخ مقال الدولة من
     البيانات، ولا شيء غيره — المحطات والأنواع والمدن والصفحات الثابتة بلا lastmod
     بدل ختم «اليوم» في كل بناء، الذي كان يُفقد الإشارة معناها ويعيد إرسال آلاف
     الروابط إلى IndexNow يومياً. */
  const groups = { pages: [], countries: [], articles: [], 'articles-ar': [], stations: [] };
  const out = {}, seen = new Set();
  const kindOf = loc =>
    loc.includes('/ar/articles/') ? 'articles-ar' :
    loc.includes('/articles/') ? 'articles' :
    (loc.includes('/countries/') || loc.includes('/ar/countries/')) ? 'countries' :
    loc.includes('/stations/') ? 'stations' : 'pages';
  const add = (loc, mod, pr) => {
    if (seen.has(loc)) return;
    seen.add(loc);
    const m = /^\d{4}-\d{2}-\d{2}$/.test(mod || '') ? mod : undefined;
    out[loc] = m || '';
    groups[kindOf(loc)].push({ loc, mod: m, pr });
  };

  add(SITE + '/', newest, '1.0');
  add(SITE + '/articles.html', newest, '0.9');
  ['about', 'privacy', 'contact', 'broadcasters', 'terms', 'editorial', 'top'].forEach(p => {
    add(`${SITE}/${p}.html`, undefined, '0.3');
  });
  pages.forEach(p => add(`${SITE}/countries/${p.slug}.html`, p.mod, p.hasArticle ? '0.8' : '0.6'));
  arts.forEach(a => add(`${SITE}/articles/${a.slug}.html`, a.date, '0.7'));
  (extra || []).forEach(e => add(e.loc, e.mod, e.pr));

  const indexRows = [];
  let total = 0;
  for (const [kind, file] of Object.entries(SITEMAP_FILES)) {
    const rows = groups[kind].map(e =>
      '  <url>\n    <loc>' + e.loc + '</loc>\n' +
      (e.mod ? '    <lastmod>' + e.mod + '</lastmod>\n' : '') +
      '    <priority>' + e.pr + '</priority>\n  </url>');
    fs.writeFileSync(path.join(root, file),
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      rows.join('\n') + (rows.length ? '\n' : '') + '</urlset>\n');
    total += rows.length;
    const mods = groups[kind].map(e => e.mod).filter(Boolean).sort();
    indexRows.push('  <sitemap>\n    <loc>' + SITE + '/' + file + '</loc>\n' +
      (mods.length ? '    <lastmod>' + mods[mods.length - 1] + '</lastmod>\n' : '') +
      '  </sitemap>');
    console.log(file + ': ' + rows.length + ' رابطاً.');
  }
  fs.writeFileSync(path.join(root, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    indexRows.join('\n') + '\n</sitemapindex>\n');
  console.log('خريطة الموقع (فهرس): ' + total + ' رابطاً في ' + indexRows.length + ' خرائط فرعية.');
  return out;
}

/* IndexNow: نُبلغ Bing وYandex وغيرهما بالروابط الجديدة أو المعدّلة فقط.
   جوجل لا يدعمه، فيبقى معتمداً على خريطة الموقع. */
const INDEXNOW_KEY = 'd63e1b6e11aa22adbc5ee329ad282a2c';
async function notifyIndexNow(before, after) {
  const changed = Object.keys(after).filter(u => before[u] !== after[u]);
  if (!changed.length) { console.log('IndexNow: لا روابط جديدة أو معدّلة.'); return; }
  if (!process.env.GITHUB_ACTIONS) { console.log('IndexNow: ' + changed.length + ' رابطاً (لا إرسال خارج GitHub Actions).'); return; }
  /* لو لم تكن هناك خريطة سابقة أصلاً، فهذه أول مرة: لا نُغرق المحركات بكل الموقع */
  if (!Object.keys(before).length) { console.log('IndexNow: أول تشغيل، الخريطة تكفي هذه المرة.'); return; }
  /* ننتظر قليلاً حتى ينشر GitHub Pages الصفحات الجديدة، فلا يجد المحرك 404 */
  await new Promise(r => setTimeout(r, 90000));
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: 'worldliveradio.com',
        key: INDEXNOW_KEY,
        keyLocation: 'https://worldliveradio.com/' + INDEXNOW_KEY + '.txt',
        urlList: changed.slice(0, 10000)
      })
    });
    console.log('IndexNow: أُرسل ' + changed.length + ' رابطاً — الرد ' + res.status);
  } catch (e) {
    console.log('IndexNow: تعذّر الإرسال (' + e.message + ') — لا يؤثر على البناء.');
  }
}

generatePages();

/* ===== شريط الأخبار: يُكتب في الصفحة نفسها لتقرأه محركات البحث، ثم يحرّكه ticker.js ===== */
let TICKER = null;
function tickerData() {
  if (TICKER) return TICKER;
  try { TICKER = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'ticker.json'), 'utf8')); } catch (e) { TICKER = {}; }
  const now = Date.now();
  const live = l => (Array.isArray(l) ? l : []).filter(x => x && (x.ar || x.en) && (!x.exp || Date.parse(x.exp) > now)).slice(0, 15);
  TICKER.global = live(TICKER.global);
  const c = {}; for (const k of Object.keys(TICKER.countries || {})) { const l = live(TICKER.countries[k]); if (l.length) c[k.toUpperCase()] = l; }
  /* إكمال أشرطة الدول الناقصة من الشريط العام حتى 15 خبراً، بوسم «أخبار دولية» */
  for (const k of Object.keys(c)) {
    if (c[k].length >= 15) continue;
    const have = new Set(c[k].map(x => x.en));
    for (const g of TICKER.global) { if (c[k].length >= 15) break; if (!have.has(g.en)) { c[k].push(Object.assign({}, g, { intl: true })); have.add(g.en); } }
  }
  TICKER.countries = c;
  return TICKER;
}
let TK_CSS = null;
function tickerCss() {
  if (TK_CSS === null) { try { TK_CSS = fs.readFileSync(path.join(ROOT_DIR, 'ticker.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n/g, ''); } catch (e) { TK_CSS = ''; } }
  return TK_CSS ? '<style id="lrTkCss">' + TK_CSS + '</style>' : '';
}
function tickerHtml(list) {
  /* فارغ لكن موجود: داخل الموقع يملؤه السكربت حين تُفتح صفحة دولة لها أخبار */
  if (!list || !list.length) return tickerCss() + '<div class="lrTk" id="lrTicker" hidden></div>';
  const e = t => String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const ul = lang => '<ul lang="' + lang + '">' + list.map(x => {
    const href = x.link ? (/^https?:/.test(x.link) ? x.link : '/' + String(x.link).replace(/^\/+/, '')) : '';
    const inner = '<span class="t">' + e(x[lang] || x.en || x.ar) + '</span>' + (x.intl ? '<span class="wn">' + (lang === 'ar' ? 'أخبار دولية' : 'World news') + '</span>' : '') + (x.at ? '<span class="tm" data-at="' + e(x.at) + '"></span>' : '');
    return '<li data-c="' + e(x.cat || 'general') + '"' + (x.exp ? ' data-exp="' + e(x.exp) + '"' : '') + '>' +
      (href ? '<a href="' + e(href) + '">' + inner + '</a>' : inner) + '</li>';
  }).join('') + '</ul>';
  return tickerCss() + '<div class="lrTk" id="lrTicker" role="region" aria-label="Live news / أخبار مباشرة">' +
    '<div class="lb"><i></i><span lang="ar">أخبار مباشرة</span><span lang="en">Live news</span></div>' +
    '<div class="vp"><div class="tr">' + ul('ar') + ul('en') + '</div></div></div>';
}
function putTicker(html, list) {
  const block = '<!--ticker:start-->' + tickerHtml(list) + '<!--ticker:end-->';
  return html.includes('<!--ticker:start-->') ? html.replace(/<!--ticker:start-->[\s\S]*?<!--ticker:end-->/, () => block) : html;
}
/* ملف صغير لكل شريط (tk/global.json وtk/MA.json…): الموقع يحمّل ما يعرضه فقط، لا الملف الكامل.
   والأشرطة الفارغة أو المنتهية تُحذف ملفاتها، فلا يبقى شيء منتهٍ */
function tickerFiles() {
  const dir = path.join(ROOT_DIR, 'tk');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);
  const d = tickerData(), keep = new Set();
  const slim = l => l.map(x => ({ cat: x.cat, ar: x.ar, en: x.en, at: x.at, exp: x.exp, link: x.link, intl: x.intl }));
  const put = (name, l) => { if (!l.length) return; keep.add(name + '.json'); fs.writeFileSync(path.join(dir, name + '.json'), JSON.stringify(slim(l))); };
  put('global', d.global);
  for (const k of Object.keys(d.countries)) put(k, d.countries[k]);
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.json') && !keep.has(f)) fs.unlinkSync(path.join(dir, f));
  console.log('tk/: ' + keep.size + ' ملفاً');
}
/* «الأكثر استماعاً هذا الأسبوع» (top.json): أعلى المحطات باتجاه النقرات من Radio Browser.
   عند أي فشل نبقي الملف القديم كما هو. */
async function writeTopWeek(root) {
  try {
    let data = null;
    for (const m of MIRRORS) {
      try {
        const res = await fetch(m + '/json/stations/topclick/100?hidebroken=true', { headers: { 'User-Agent': 'LiveRadioBuild/1.0 (worldliveradio.com)' } });
        if (res.ok) { data = await res.json(); break; }
      } catch (e) { /* جرّب المرآة التالية */ }
    }
    if (!Array.isArray(data) || !data.length) { console.log('top.json: لا بيانات جديدة، أبقينا القديم'); return; }
    const slim = s => ({ stationuuid: s.stationuuid, name: String(s.name || '').trim(), country: s.country || '', countrycode: s.countrycode || '',
      favicon: s.favicon || '', tags: s.tags || '', bitrate: s.bitrate || 0, codec: s.codec || '', language: s.language || '',
      votes: s.votes || 0, homepage: s.homepage || '', url: s.url || '', url_resolved: s.url_resolved || s.url || '',
      clickcount: s.clickcount || 0, clicktrend: s.clicktrend || 0 });
    const stations = data.filter(s => s && s.name && (s.url_resolved || s.url))
      .sort((a, b) => ((b.clicktrend || 0) - (a.clicktrend || 0)) || ((b.clickcount || 0) - (a.clickcount || 0)))
      .slice(0, 24).map(slim);
    fs.writeFileSync(path.join(root, 'top.json'), JSON.stringify({ updated: new Date().toISOString(), stations }, null, 1));
    console.log('top.json: ' + stations.length + ' محطة');
  } catch (e) { console.log('top.json: تعذّر التحديث — ' + e.message); }
}

/* ================= المرحلة 3: صفحات المحطات والأنواع والمدن + أسئلة الدول ================= */

function blockedSets() {
  let blocked = {};
  try { blocked = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'blocked-stations.json'), 'utf8')); } catch (e) {}
  return {
    bu: new Set((blocked.uuids || []).map(x => String(x).toLowerCase())),
    bh: (blocked.hosts || []).map(x => String(x).toLowerCase()).filter(Boolean)
  };
}

/* رابط بث قابل للتشغيل داخل صفحة https: ترقية http للدومينات، واستبعاد روابط IP الخام */
function playableStream(s) {
  let u = s.url_resolved || s.url || '';
  if (u.startsWith('http://')) {
    const host = u.slice(7).split(/[:/]/)[0];
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return '';
    u = 'https://' + u.slice(7);
  }
  return u.startsWith('https://') ? u : '';
}

function cleanPool(list, bu, bh) {
  const seen = new Set(), out = [];
  for (const s of (list || [])) {
    if (!s || !s.stationuuid || seen.has(s.stationuuid)) continue;
    if (bu.has(String(s.stationuuid).toLowerCase())) continue;
    const hay = ((s.url || '') + ' ' + (s.url_resolved || '') + ' ' + (s.homepage || '')).toLowerCase();
    if (bh.some(h => hay.includes(h))) continue;
    if (!s.name || s.name.trim().length < 2) continue;
    if (!playableStream(s)) continue;
    seen.add(s.stationuuid); out.push(s);
  }
  return out;
}

async function rbFetch(pathQ) {
  for (const m of MIRRORS) {
    try {
      const r = await fetch(m + pathQ, { headers: { 'User-Agent': 'LiveRadioBuild/1.0 (worldliveradio.com)' }, signal: AbortSignal.timeout(30000) });
      if (r.ok) { const d = await r.json(); if (Array.isArray(d)) return d; }
    } catch (e) { /* المرآة التالية */ }
  }
  return null;
}

/* روابط المحطات باسمها لا برقمها (رشيد 2026-12-04): اسم نظيف قصير — أول 5 كلمات
   بحد أقصى 40 حرفاً؛ الأسماء غير اللاتينية تأخذ رمز الدولة + بداية المعرف احتياطياً */
const ST_FILES = new Map();
function stationSlug(s) {
  const words = slugify(s.name).split('-').filter(Boolean);
  let out = '';
  for (const w of words) {
    if (!out) { out = w; continue; }
    if (out.split('-').length >= 5 || out.length + 1 + w.length > 40) break;
    out += '-' + w;
  }
  if (out.length < 3) out = String(s.countrycode || 'radio').toLowerCase() + '-' + String(s.stationuuid).slice(0, 8);
  return out;
}
function resolveStationFiles(list, prevFiles) {
  ST_FILES.clear();
  const used = new Map();
  /* أسماء ثابتة (2026-12-10): المحطة تحتفظ باسم ملفها السابق ما دام متاحاً.
     قبل هذا كانت لواحق التصادم (-2، -3) تُوزَّع بترتيب القائمة المتغيّر كل
     توليد، فتتبدّل روابط المحطات باستمرار وتتراكم صفحات 404 وتحويلات. */
  if (prevFiles) for (const s of list) {
    const prev = prevFiles[s.stationuuid];
    if (prev && prev.endsWith('.html')) {
      const base = prev.slice(0, -5);
      if (!used.has(base)) { used.set(base, s.stationuuid); ST_FILES.set(s.stationuuid, prev); }
    }
  }
  for (const s of list) {
    if (ST_FILES.has(s.stationuuid)) continue;
    let base = stationSlug(s);
    if (used.has(base) && used.get(base) !== s.stationuuid) { let n = 2; while (used.has(base + '-' + n)) n++; base = base + '-' + n; }
    used.set(base, s.stationuuid);
    ST_FILES.set(s.stationuuid, base + '.html');
  }
}
function stationFile(s) {
  return ST_FILES.get(s.stationuuid) || (slugify(s.name) + '-' + String(s.stationuuid).slice(0, 8) + '.html');
}

function flagEmoji(cc) {
  cc = String(cc || '').toUpperCase();
  return cc.length === 2 ? String.fromCodePoint(0x1F1E6 + cc.charCodeAt(0) - 65, 0x1F1E6 + cc.charCodeAt(1) - 65) : '🌐';
}

function stationDesc(s, v) {
  const name = s.name.trim(), country = s.country || '', cc = (s.countrycode || '').toUpperCase();
  const countryAr = CN_AR[cc] || country;
  const tags = String(s.tags || '').split(',').map(t => t.trim()).filter(Boolean);
  const tagsTxt = tags.slice(0, 3).join(', ');
  const langRaw = String(s.language || '').split(',')[0].trim();
  const lang = langRaw ? langRaw.charAt(0).toUpperCase() + langRaw.slice(1) : '';
  const qual = s.bitrate ? (s.bitrate + ' kbps' + (s.codec ? ' ' + s.codec : '')) : '';
  const state = (s.state || '').trim();
  const enOpen = [
    `<p>${esc(name)} is a radio station from ${esc(country)}${state ? ', based in ' + esc(state) : ''}. It streams live online${tagsTxt ? ', with a mix of ' + esc(tagsTxt) : ''}${lang ? ', broadcasting in ' + esc(lang) : ''}. Listeners tune in throughout the day, and the station has collected ${s.votes || 0} votes from the LiveRadio directory community.</p>`,
    `<p>Broadcasting from ${esc(country)}${state ? ' (' + esc(state) + ')' : ''}, ${esc(name)} is one of the country's stations you can hear live on the web${tagsTxt ? ' — expect ' + esc(tagsTxt) : ''}${lang ? ', in ' + esc(lang) : ''}. It holds ${s.votes || 0} listener votes in the directory and streams around the clock.</p>`,
    `<p>${esc(name)} broadcasts live from ${esc(country)}${state ? ', ' + esc(state) : ''}${tagsTxt ? ', playing and covering ' + esc(tagsTxt) : ''}${lang ? ' in ' + esc(lang) : ''}. With ${s.votes || 0} votes from listeners, it is among the stations followed on LiveRadio from ${esc(country)}.</p>`
  ][v];
  const enTail = `<p>Press play to listen to ${esc(name)} live, free in your browser — no app and no account needed${qual ? '. The stream runs at ' + esc(qual) : ''}. Below you will find similar stations and the full list of radio stations from ${esc(country)}.</p>`;
  const arOpen = [
    `<p>${esc(name)} محطة إذاعية من ${esc(countryAr)}${state ? '، مقرّها ' + esc(state) : ''}، تبث مباشرة عبر الإنترنت${tagsTxt ? '، وتقدّم مزيجاً من: ' + esc(tagsTxt) : ''}${lang ? '، وتبث بـ' + esc(lang) : ''}. يتابعها المستمعون على مدار اليوم، وقد جمعت ${s.votes || 0} صوتاً من مجتمع دليل LiveRadio.</p>`,
    `<p>من ${esc(countryAr)}${state ? ' (' + esc(state) + ')' : ''} تبث ${esc(name)} مباشرة على الويب${tagsTxt ? ' — توقّع: ' + esc(tagsTxt) : ''}${lang ? '، بـ' + esc(lang) : ''}. تحمل المحطة ${s.votes || 0} صوتاً من المستمعين في الدليل، وبثّها متواصل على مدار الساعة.</p>`,
    `<p>تبث ${esc(name)} مباشرة من ${esc(countryAr)}${state ? '، ' + esc(state) : ''}${tagsTxt ? '، وتقدّم: ' + esc(tagsTxt) : ''}${lang ? ' بـ' + esc(lang) : ''}. وبـ${s.votes || 0} صوتاً من المستمعين، هي من المحطات المتابَعة على LiveRadio من ${esc(countryAr)}.</p>`
  ][v];
  const arTail = `<p>اضغط زر التشغيل للاستماع إلى ${esc(name)} مباشرة، مجاناً من متصفحك — بلا تطبيق وبلا حساب${qual ? '. يعمل البث بجودة ' + esc(qual) : ''}. وفي الأسفل محطات مشابهة والقائمة الكاملة لمحطات ${esc(countryAr)}.</p>`;
  const ctx = arguments[2] || {};
  /* جملة نكهة حسب نوع المحطة الأول — تنويع حقيقي مبني على وسومها الفعلية */
  const t0 = (tags[0] || '').toLowerCase();
  let flEn = '', flAr = '';
  if (/news|talk|noticias|info/.test(t0)) {
    flEn = `<p>As a ${esc(tags[0])} station, its day is built around bulletins, interviews and listener calls, with music and features filling the spaces between programmes.</p>`;
    flAr = `<p>وبوصفها محطة ${esc(tags[0])}، يقوم يومها على النشرات والمقابلات واتصالات المستمعين، وتملأ الموسيقى والفقرات المتنوعة ما بين البرامج.</p>`;
  } else if (/sport|deporte/.test(t0)) {
    flEn = `<p>Sport leads the schedule here: live match coverage, results as they land and phone-ins where supporters argue the talking points long after the final whistle.</p>`;
    flAr = `<p>الرياضة في صدارة برامجها: تغطية مباشرة للمباريات ونتائج لحظة بلحظة وبرامج اتصالات يتناقش فيها الجمهور طويلاً بعد صافرة النهاية.</p>`;
  } else if (/relig|islam|quran|christian|gospel|kirche/.test(t0)) {
    flEn = `<p>Its programming is religious in character — recitation, sermons, lessons and programmes for the whole family, broadcast through the day and night.</p>`;
    flAr = `<p>برامجها ذات طابع ديني — تلاوات ودروس ومواعظ وبرامج لجميع أفراد الأسرة، تُبث على مدار اليوم والليلة.</p>`;
  } else if (/kids|children|enfant/.test(t0)) {
    flEn = `<p>The schedule is made for younger listeners and their families: songs, stories and programmes designed to entertain and teach.</p>`;
    flAr = `<p>برامجها موجّهة للمستمعين الصغار وعائلاتهم: أغنيات وحكايات وفقرات تجمع بين التسلية والفائدة.</p>`;
  } else if (tags.length) {
    flEn = `<p>The sound of the station centres on ${esc(tags.slice(0, 3).join(', '))} — the mix its listeners in ${esc(country)} come back for every day.</p>`;
    flAr = `<p>يتمحور صوت المحطة حول ${esc(tags.slice(0, 3).join('، '))} — المزيج الذي يعود إليه مستمعوها في ${esc(countryAr)} كل يوم.</p>`;
  }
  let enMore = '', arMore = '';
  if (ctx.rank) {
    enMore = `<p>On LiveRadio, ${esc(name)} currently ranks #${ctx.rank} among the ${ctx.countryCount} featured radio stations from ${esc(country)}, with ${ctx.clicks || 0} listener clicks recorded in the directory. This page brings together its live stream, full station details and similar stations to discover next — everything a listener needs in one place.</p>`;
    arMore = `<p>على LiveRadio تحتل ${esc(name)} حالياً المرتبة #${ctx.rank} بين ${ctx.countryCount} محطة مختارة من ${esc(countryAr)}، بـ${ctx.clicks || 0} نقرة استماع مسجلة في الدليل. تجمع هذه الصفحة بثّها المباشر وبياناتها الكاملة ومحطات مشابهة لاكتشافها — كل ما يحتاجه المستمع في مكان واحد.</p>`;
  }
  return { en: enOpen + flEn + enTail + enMore, ar: arOpen + flAr + arTail + arMore };
}

function stationFaq(s, c) {
  const name = s.name.trim();
  const qsEn = [
    ['How can I listen to ' + name + ' live?', 'Press the Listen live button on this page. ' + name + ' streams free in your browser through LiveRadio — no app, no account and no download needed.'],
    ['What does ' + name + ' broadcast?', name + ' is a radio station from ' + c.country + (c.tagsTxt ? ', known for ' + c.tagsTxt : '') + (c.langname && c.langname !== '—' ? ', broadcasting in ' + c.langname : '') + '. Its stream runs around the clock.'],
    ['Is ' + name + ' free to listen to online?', 'Yes — listening to ' + name + ' live on LiveRadio is completely free. The stream plays at ' + (s.bitrate ? s.bitrate + ' kbps' : 'standard quality') + (s.codec ? ' (' + s.codec + ')' : '') + ', so it works well on mobile connections too.']
  ];
  const qsAr = [
    ['كيف أستمع إلى ' + name + ' مباشرة؟', 'اضغط زر «استمع مباشرة» في هذه الصفحة. تبث ' + name + ' مجاناً في متصفحك عبر LiveRadio — بلا تطبيق وبلا حساب وبلا تحميل.'],
    ['ماذا تبث ' + name + '؟', name + ' محطة إذاعية من ' + c.countryAr + (c.tagsTxt ? '، معروفة بـ: ' + c.tagsTxt : '') + (c.langname && c.langname !== '—' ? '، وتبث بـ' + c.langname : '') + '. وبثّها متواصل على مدار الساعة.'],
    ['هل الاستماع إلى ' + name + ' عبر الإنترنت مجاني؟', 'نعم — الاستماع إلى ' + name + ' مباشرة على LiveRadio مجاني بالكامل. يعمل البث بجودة ' + (s.bitrate ? s.bitrate + ' kbps' : 'قياسية') + (s.codec ? ' (' + s.codec + ')' : '') + '، فيعمل جيداً حتى على اتصالات الهاتف.']
  ];
  const item = (qe, qa) => '<div class="faqitem"><h3 data-en="' + esc(qe[0]) + '" data-ar="' + esc(qa[0]) + '">' + esc(qe[0]) + '</h3><p data-en="' + esc(qe[1]) + '" data-ar="' + esc(qa[1]) + '">' + esc(qe[1]) + '</p></div>';
  const html = qsEn.map((q, i) => item(q, qsAr[i])).join('');
  const ld = '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qsEn.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }).replace(/</g, '\\u003c') + '</script>';
  return { html, ld };
}

function stationLd(s, file) {
  const cc = (s.countrycode || '').toUpperCase();
  const tags = String(s.tags || '').split(',').map(t => t.trim()).filter(Boolean);
  const ld = {
    '@context': 'https://schema.org', '@type': 'RadioStation',
    name: s.name.trim(),
    url: 'https://worldliveradio.com/stations/' + file,
    ...(s.favicon && s.favicon.startsWith('https') ? { logo: s.favicon, image: s.favicon } : {}),
    ...(s.country ? { address: { '@type': 'Country', name: s.country } } : {}),
    ...(tags.length ? { genre: tags.slice(0, 4) } : {}),
    ...(s.language ? { inLanguage: String(s.language).split(',')[0].trim() } : {}),
    ...(s.homepage && /^https?:\/\//.test(s.homepage) ? { sameAs: s.homepage } : {}),
    parentOrganization: { '@type': 'Organization', name: 'LiveRadio', url: 'https://worldliveradio.com/' }
  };
  return '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>';
}

async function writeStationPages(root) {
  const out = { urls: [], pool: new Map() };
  /* معلومات حقيقية من ويكيبيديا (تاريخ/نشأة) إن وُجدت — يبنيها enrich_stations.py */
  let INFO = {};
  try { INFO = JSON.parse(fs.readFileSync(path.join(root, 'stations-info.json'), 'utf8')); } catch (e) {}
  let INDEXABLE = null;
  try { INDEXABLE = new Set(JSON.parse(fs.readFileSync(path.join(root, 'stations-indexable.json'), 'utf8')).uuids); } catch (e) {}
  try {
    const chartData = await rbFetch('/json/stations/topclick/600?hidebroken=true');
    if (!chartData || !chartData.length) { console.log('stations: لا بيانات جديدة، نبقي الموجود'); return out; }
    const { bu, bh } = blockedSets();
    const tpl = fs.readFileSync(path.join(root, 'station-template.html'), 'utf8');
    const dir = path.join(root, 'stations');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir);
    /* المحطات المميّزة (site.json) لا تُقطع أبداً بسقف الدولة: راديو أطبير مثلاً
       كان ترتيبه 43 في المغرب فسقط تحت سقف 40 وحُذفت صفحته في آخر توليد. */
    let FEATURED = new Set();
    try { const sj = JSON.parse(fs.readFileSync(path.join(root, 'site.json'), 'utf8')); (sj.featured || []).forEach(n => FEATURED.add(n)); } catch (e) {}
    /* المدن/الأنواع الحية فعلاً (من البناء السابق): لا روابط لصفحات ساقطة تعيد 404 */
    let liveGenres = null, liveCities = null;
    try {
      const ll = JSON.parse(fs.readFileSync(path.join(root, 'landing-live.json'), 'utf8'));
      if (Array.isArray(ll.genres)) liveGenres = new Set(ll.genres);
      if (Array.isArray(ll.cities)) liveCities = new Set(ll.cities.map(x => String(x).toLowerCase()));
    } catch (e) {}
    const chart = cleanPool(chartData, bu, bh).slice(0, 500);
    /* توسيع التغطية (رشيد 2026-12-04): من كل دولة 10-20 محطة مختارة، والدول الغنية
       بالمحطات أكثر — حتى 120. تُجلب قوائم الدول بستة عمال متوازية */
    const ccsAll = Object.keys(CN_AR);
    const perCountry = new Map();
    let ci = 0;
    async function cworker() {
      while (ci < ccsAll.length) {
        const cc = ccsAll[ci++];
        const d = await rbFetch('/json/stations/bycountrycodeexact/' + cc + '?order=clickcount&reverse=true&limit=130&hidebroken=true');
        if (!d || !d.length) continue;
        const cl = cleanPool(d, bu, bh);
        const cap = cl.length >= 130 ? 120 : cl.length >= 60 ? 40 : cl.length >= 30 ? 24 : 20;
        if (cl.length) {
          const kept = cl.slice(0, cap);
          if (cc === 'MA') for (const s of cl.slice(cap)) if (FEATURED.has(s.name)) kept.push(s);
          perCountry.set(cc, kept);
        }
      }
    }
    await Promise.all([cworker(), cworker(), cworker(), cworker(), cworker(), cworker()]);
    const merged = new Map();
    chart.forEach(s => merged.set(s.stationuuid, s));
    perCountry.forEach(l => l.forEach(s => { if (!merged.has(s.stationuuid)) merged.set(s.stationuuid, s); }));
    const list = [...merged.values()];
    let prevFiles = {};
    try { prevFiles = JSON.parse(fs.readFileSync(path.join(root, 'stations-url-map.json'), 'utf8')).files || {}; } catch (e) {}
    resolveStationFiles(list, prevFiles);
    list.forEach(s => out.pool.set(s.stationuuid, s));
    const byCountry = new Map();
    list.forEach(s => { const k = (s.countrycode || '').toUpperCase(); if (!byCountry.has(k)) byCountry.set(k, []); byCountry.get(k).push(s); });
    byCountry.forEach(l => l.sort((a, b) => (b.clickcount || 0) - (a.clickcount || 0)));
    const today = new Date().toISOString().split('T')[0];
    const tk = tickerData();
    const files = new Set();
    for (const s of list) {
      const file = stationFile(s); files.add(file);
      const cc = (s.countrycode || '').toUpperCase();
      const country = s.country || '';
      const countryAr = CN_AR[cc] || country;
      const cslug = slugify(country);
      const tags = String(s.tags || '').split(',').map(t => t.trim()).filter(Boolean);
      const tagsline = tags.slice(0, 4).join(' · ') || '—';
      const langRaw = String(s.language || '').split(',')[0].trim();
      const langname = langRaw ? langRaw.charAt(0).toUpperCase() + langRaw.slice(1) : '—';
      const state = (s.state || '').trim();
      const v = (parseInt(String(s.stationuuid).slice(0, 2), 16) || 0) % 3;
      const cList = byCountry.get(cc) || [];
      const rank = cList.findIndex(x => x.stationuuid === s.stationuuid) + 1;
      const desc = stationDesc(s, v, { rank: rank || null, countryCount: cList.length, clicks: s.clickcount || 0 });
      const sims = cList.filter(x => x.stationuuid !== s.stationuuid).slice(0, 6);
      if (sims.length < 6 && tags.length) {
        const t0 = tags[0].toLowerCase();
        for (const x of list) {
          if (sims.length >= 6) break;
          if (x.stationuuid !== s.stationuuid && !sims.includes(x) &&
              String(x.tags || '').toLowerCase().split(',').map(t => t.trim()).includes(t0)) sims.push(x);
        }
      }
      /* روابط داخلية داخل النص (دولة/أنواع/مدينة) + رابط خارجي للموقع الرسمي مصدراً */
      const gLinks = [], gLinksAr = [];
      for (const t of tags) {
        const g = GENRES.find(x => x.tag === t.toLowerCase());
        if (g && (!liveGenres || liveGenres.has(g.tag))) { gLinks.push('<a href="../genres/' + g.tag + '.html">' + esc(g.en) + ' radio</a>'); gLinksAr.push('<a href="../genres/' + g.tag + '.html">راديو ' + esc(g.ar) + '</a>'); }
      }
      const cityHit = CITIES.find(x => state && x.state.toLowerCase() === state.toLowerCase() &&
        (!liveCities || liveCities.has(x.state.toLowerCase())));
      const countryHref = countrySlugOk(cslug) ? '../countries/' + cslug + '.html' : '../stations.html';
      desc.en += '<p>Keep exploring: <a href="' + countryHref + '">all radio stations from ' + esc(country) + '</a>' +
        (gLinks.length ? ' · ' + gLinks.slice(0, 3).join(' · ') : '') +
        (cityHit ? ' · <a href="../cities/' + slugify(cityHit.state) + '.html">radio stations in ' + esc(cityHit.en) + '</a>' : '') +
        (s.homepage && /^https?:\/\//.test(s.homepage) ? ' · <a href="' + esc(s.homepage) + '" target="_blank" rel="noopener nofollow">the official ' + esc(s.name.trim()) + ' website</a>' : '') + '.</p>';
      desc.ar += '<p>واصل الاستكشاف: <a href="' + countryHref + '">كل محطات ' + esc(countryAr) + '</a>' +
        (gLinksAr.length ? ' · ' + gLinksAr.slice(0, 3).join(' · ') : '') +
        (cityHit ? ' · <a href="../cities/' + slugify(cityHit.state) + '.html">محطات راديو في ' + esc(cityHit.en) + '</a>' : '') +
        (s.homepage && /^https?:\/\//.test(s.homepage) ? ' · <a href="' + esc(s.homepage) + '" target="_blank" rel="noopener nofollow">الموقع الرسمي لـ' + esc(s.name.trim()) + '</a>' : '') + '.</p>';
      /* فقرة كلمات بحث قوية باسم المحطة (طلب رشيد 2026-12-04) */
      desc.en += '<p>Looking for ' + esc(s.name.trim()) + ' live? You are in the right place: ' + esc(s.name.trim()) + ' radio streams online around the clock, and this page carries its live broadcast, station facts and similar stations — one of the voices of ' + esc(country) + ' radio, free to hear anywhere.</p>';
      desc.ar += '<p>تبحث عن ' + esc(s.name.trim()) + ' مباشر؟ وصلت إلى المكان الصحيح: راديو ' + esc(s.name.trim()) + ' يبث مباشرة عبر الإنترنت على مدار الساعة، وهذه الصفحة تحمل بثّه المباشر وبياناته ومحطات مشابهة — من أبرز أصوات راديو ' + esc(countryAr) + '، والاستماع مجاني من أي مكان.</p>';
      /* معلومات حقيقية موثّقة (ويكيبيديا) عند توفرها — تُوضع مباشرة بعد أول فقرة
         بعنوان واضح حتى يراها الزائر فوراً (طلب رشيد 2026-12-05: كانت في آخر
         الصفحة فلم يلاحظها أحد) */
      const info = INFO[s.stationuuid];
      if (info) {
        if (info.en) {
          const src = info.w ? ' <a href="' + esc(info.w) + '" target="_blank" rel="noopener">Source: Wikipedia</a>.' : '';
          const hist = '<p><strong>History and background.</strong> ' + esc(info.en) + src + '</p>';
          const i = desc.en.indexOf('</p>');
          desc.en = i >= 0 ? desc.en.slice(0, i + 4) + hist + desc.en.slice(i + 4) : desc.en + hist;
        }
        const arTxt = info.ar ? esc(info.ar)
          : (info.f ? 'تأسست ' + esc(s.name.trim()) + ' عام ' + esc(info.f) + '، وما زالت تبث حتى اليوم — وفي هذه الصفحة بثّها المباشر وبياناتها الكاملة ومحطات مشابهة لاكتشافها.' : '');
        if (arTxt) {
          const srcA = (info.wa || info.w) ? ' <a href="' + esc(info.wa || info.w) + '" target="_blank" rel="noopener">المصدر: ويكيبيديا</a>.' : '';
          const histA = '<p><strong>نبذة تاريخية.</strong> ' + arTxt + srcA + '</p>';
          const j = desc.ar.indexOf('</p>');
          desc.ar = j >= 0 ? desc.ar.slice(0, j + 4) + histA + desc.ar.slice(j + 4) : desc.ar + histA;
        }
      }
      const faq = stationFaq(s, { country, countryAr, tagsTxt: tags.slice(0, 3).join(', '), langname });
      const simHtml = sims.map(x => {
        const letter = esc((x.name || '?').trim().charAt(0).toUpperCase());
        const ic = '<span class="sic"><span class="fb" style="background:' + stColor(x.name) + ';color:#fff">' + letter + '</span>' +
          (x.favicon && x.favicon.startsWith('https') ? '<img loading="lazy" src="' + esc(x.favicon) + '" alt="" onerror="this.remove()">' : '') + '</span>';
        return '<a class="sim" href="' + stationFile(x) + '" title="' + esc(x.name) + '">' + ic + '<span class="snm">' + esc(shortName(x.name)) +
          '<span class="sm">' + flagEmoji(x.countrycode) + ' ' + esc(x.country || '') + '</span></span></a>';
      }).join('');
      const logo = '<span class="lgwrap"><span class="fb" style="background:' + stColor(s.name) + ';color:#fff">' + esc((s.name || '?').trim().charAt(0).toUpperCase()) + '</span>' +
        (s.favicon && s.favicon.startsWith('https') ? '<img src="' + esc(s.favicon) + '" alt="' + esc(s.name) + ' logo" loading="lazy" onerror="this.remove()">' : '') + '</span>';
      const homerow = s.homepage && /^https?:\/\//.test(s.homepage)
        ? '<tr><td data-en="Website" data-ar="الموقع الرسمي">Website</td><td><a href="' + esc(s.homepage) + '" target="_blank" rel="noopener nofollow">' + esc(s.homepage.replace(/^https?:\/\//, '').replace(/\/$/, '')) + '</a></td></tr>' : '';
      let html = tpl
        .replace(/\{\{jsonld\}\}/g, () => stationLd(s, file) + faq.ld)
        .replace(/\{\{name\}\}/g, esc(s.name.trim()))
        .replace(/\{\{file\}\}/g, file)
        .replace(/\{\{country\}\}/g, esc(country))
        .replace(/\{\{countryAr\}\}/g, esc(countryAr))
        .replace(/\{\{tagsline\}\}/g, esc(tagsline))
        .replace(/\{\{ogimg\}\}/g, s.favicon && s.favicon.startsWith('https') ? esc(s.favicon) : 'https://worldliveradio.com/icon-512.png')
        .replace(/\{\{uuid\}\}/g, s.stationuuid)
        .replace(/\{\{cc\}\}/g, cc)
        .replace(/\{\{cslug\}\}/g, cslug)
        .replace(/\{\{logo\}\}/g, () => logo)
        .replace(/\{\{stcolor\}\}/g, stColor(s.name))
        .replace(/\{\{initial\}\}/g, esc((s.name || '?').trim().charAt(0).toUpperCase()))
        .replace(/\{\{flag\}\}/g, flagEmoji(cc))
        .replace(/\{\{langname\}\}/g, esc(langname))
        .replace(/\{\{metasuffix\}\}/g, () => (langname !== '—' ? ' · ' + esc(langname) : '') + (tagsline !== '—' ? '<br>' + esc(tagsline) : ''))
        .replace(/\{\{langrow\}\}/g, () => langname !== '—' ? '<tr><td data-en="Language" data-ar="اللغة">Language</td><td>' + esc(langname) + '</td></tr>' : '')
        .replace(/\{\{tagsrow\}\}/g, () => tagsline !== '—' ? '<tr><td data-en="Genres" data-ar="الأنواع">Genres</td><td>' + esc(tagsline) + '</td></tr>' : '')
        .replace(/\{\{qualityrow\}\}/g, () => s.bitrate ? '<tr><td data-en="Quality" data-ar="الجودة">Quality</td><td>' + s.bitrate + ' kbps' + (s.codec ? ' · ' + esc(s.codec) : '') + '</td></tr>' : '')
        .replace(/\{\{foundedrow\}\}/g, () => { const inf = INFO[s.stationuuid]; return inf && inf.f ? '<tr><td data-en="Founded" data-ar="تأسست">Founded</td><td>' + esc(inf.f) + '</td></tr>' : ''; })
        .replace(/\{\{stream\}\}/g, esc(playableStream(s)))
        .replace(/\{\{descEn\}\}/g, () => desc.en)
        .replace(/\{\{descAr\}\}/g, () => desc.ar)
        .replace(/\{\{quality\}\}/g, s.bitrate ? (s.bitrate + ' kbps' + (s.codec ? ' · ' + esc(s.codec) : '')) : '—')
        .replace(/\{\{votes\}\}/g, String(s.votes || 0))
        .replace(/\{\{homerow\}\}/g, () => homerow)
        .replace(/\{\{faq\}\}/g, () => faq.html)
        .replace(/\{\{similar\}\}/g, () => simHtml)
        .replace(/\{\{robots\}\}/g, () => (INDEXABLE && !INDEXABLE.has(s.stationuuid)) ? '<meta name="robots" content="noindex,follow">' : '');
      /* عنوان الصفحة يحمل اسم الدولة دائماً: محطات كثيرة تتشارك الاسم نفسه
         (Radio Plus في المغرب وبولندا مثلاً) فكانت عناوينها متطابقة في نتائج
         البحث (تدقيق الفهرسة 2026-12-24: نحو 546 صفحة). og:title يحمل الدولة
         أصلاً في القالب، فهذا يوحّد <title> معه. */
      if (country) html = html.replace(/<title>[^<]*<\/title>/,
        () => '<title>' + esc(s.name.trim()) + ' Live — ' + esc(country) + ' Radio Online Free | LiveRadio</title>');
      /* دولة بلا صفحة (slug فارغ أو تحت العتبة): لا رابط ../countries/.html معطّل */
      if (!countrySlugOk(cslug)) html = html.split('../countries/' + cslug + '.html').join('../stations.html');
      html = putTicker(html, tk.countries[cc] || tk.global);
      fs.writeFileSync(path.join(dir, file), html);
      if (!INDEXABLE || INDEXABLE.has(s.stationuuid)) out.urls.push({ loc: 'https://worldliveradio.com/stations/' + file, pr: '0.5' });
    }
    /* صفحة فهرس المحطات stations.html: قائمة الـ500 كلها بروابط لصفحاتها */
    try {
      const ltpl = fs.readFileSync(path.join(root, 'landing-template.html'), 'utf8');
      const cross = '<div class="sec"><h2 data-en="Keep exploring" data-ar="واصل الاستكشاف">Keep exploring</h2><div class="simgrid">' +
        '<a class="sim" href="top.html" data-en="Most listened this week" data-ar="الأكثر استماعاً هذا الأسبوع">Most listened this week</a>' +
        GENRES.slice(0, 7).map(x => '<a class="sim" href="genres/' + x.tag + '.html" data-en="' + esc(x.en) + ' radio" data-ar="راديو ' + esc(x.ar) + '">' + esc(x.en) + ' radio</a>').join('') + '</div></div>';
      const totalN = list.length;
      const groups = [...byCountry.entries()]
        .filter(([, l]) => l.length)
        .sort((a, b) => b[1].length - a[1].length || (a[1][0].country || '').localeCompare(b[1][0].country || ''));
      const groupedRows = groups.map(([gcc, l]) => {
        const gname = l[0].country || gcc, gnameAr = CN_AR[gcc] || gname;
        const head = '<div class="cth" style="grid-column:1/-1;font-size:19px;font-weight:800;margin:14px 0 2px" data-en="' +
          esc(flagEmoji(gcc) + ' ' + gname + ' — ' + l.length + ' stations') + '" data-ar="' +
          esc(flagEmoji(gcc) + ' ' + gnameAr + ' — ' + l.length + ' محطة') + '">' +
          esc(flagEmoji(gcc) + ' ' + gname + ' — ' + l.length + ' stations') + '</div>';
        return head + l.map((s, i) => landingRow(s, i, out.pool)).join('');
      }).join('');
      let idx = ltpl
        .replace(/\{\{jsonld\}\}/g, '')
        .replace(/\{\{titleEn\}\}/g, 'Radio Stations of the World — ' + totalN + ' Stations to Listen Live')
        .replace(/\{\{titleAr\}\}/g, 'محطات إذاعية من العالم — ' + totalN + ' محطة للاستماع المباشر')
        .replace(/\{\{metaDesc\}\}/g, 'Browse all ' + totalN + ' radio stations with their own page on LiveRadio, grouped by country. Open any station to listen live, read its story and find similar stations.')
        .replace(/\{\{keywords\}\}/g, 'radio stations of the world, all radio stations, listen radio online, world radio directory, محطات إذاعية من العالم, كل المحطات الإذاعية, دليل راديو عالمي')
        .replace(/\{\{dir\}\}/g, 'x')
        .replace(/\{\{file\}\}/g, 'stations.html')
        .replace(/\{\{mode\}\}/g, 'index')
        .replace(/\{\{key\}\}/g, '')
        .replace(/\{\{crumbEn\}\}/g, 'Stations')
        .replace(/\{\{crumbAr\}\}/g, 'المحطات')
        .replace(/\{\{introEn\}\}/g, 'Every radio station with its own page on LiveRadio — all ' + totalN + ' of them, grouped by country and ranked by listeners inside each country. Press a name to open the station page, listen live, read about the station and discover similar ones. The index refreshes with every site update.')
        .replace(/\{\{introAr\}\}/g, 'كل محطة إذاعية لها صفحة خاصة على LiveRadio — كل الـ' + totalN + ' محطة، مجمّعة حسب الدولة ومرتّبة بالمستمعين داخل كل دولة. اضغط اسم أي محطة لفتح صفحتها والاستماع المباشر وقراءة قصتها واكتشاف محطات مشابهة. يُحدَّث الفهرس مع كل تحديث للموقع.')
        .replace(/\{\{rows\}\}/g, () => groupedRows)
        .replace(/\{\{crosslinks\}\}/g, () => cross)
        .split('https://worldliveradio.com/x/stations.html').join('https://worldliveradio.com/stations.html');
      idx = putTicker(idx, tk.global);
      fs.writeFileSync(path.join(root, 'stations.html'), idx);
      out.urls.push({ loc: 'https://worldliveradio.com/stations.html', pr: '0.7' });
      console.log('stations.html: فهرس كامل — ' + totalN + ' محطة');
    } catch (e) { console.log('stations.html: تعذّر — ' + e.message); }
    /* صفحات تحويل للروابط القديمة: محطة تغيّر اسم ملفها، أو سقطت تحت سقف
       دولتها فحُذفت صفحتها — في الحالتين لا يجد من يفتح الرابط القديم
       (أو جوجل) صفحة 404: نحوّله لصفحة المحطة الجديدة أو لصفحة دولتها.
       (إصلاح 2026-12-10: تراكمت 431 صفحة 404 في Search Console من هذا السبب) */
    try {
      const mapPath = path.join(root, 'stations-url-map.json');
      let urlMap = { files: {}, stubs: {}, cc: {} };
      if (fs.existsSync(mapPath)) urlMap = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
      urlMap.stubs = urlMap.stubs || {}; urlMap.cc = urlMap.cc || {};
      const newFiles = {}; list.forEach(s => { newFiles[s.stationuuid] = stationFile(s); });
      /* اسم ملف صفحة الدولة = slugify(اسم الدولة في Radio Browser) كما تُولَّد
         صفحات الدول نفسها (The Netherlands ← the-netherlands)؛ لا نأخذه من
         countries.json فبعض أسمائه مختلفة (netherlands) ولا توجد صفحتها. */
      list.forEach(s => { const cs = slugify(s.country || ''); if (cs) urlMap.cc[s.stationuuid] = cs; });
      const oldFileToUuid = {}; for (const [uuid, f] of Object.entries(urlMap.files || {})) oldFileToUuid[f] = uuid;
      const countryTarget = uuid => { const cs = uuid && urlMap.cc[uuid]; return cs ? '/countries/' + cs + '.html' : '/stations.html'; };
      for (const [uuid, oldF] of Object.entries(urlMap.files || {})) {
        const nf = newFiles[uuid];
        if (nf && nf !== oldF) urlMap.stubs[oldF] = nf;
        else if (!nf && !files.has(oldF)) urlMap.stubs[oldF] = countryTarget(uuid);
      }
      const liveSet = new Set(Object.values(newFiles));
      for (const oldF of Object.keys(urlMap.stubs)) {
        const tgt = urlMap.stubs[oldF];
        if (files.has(oldF)) { delete urlMap.stubs[oldF]; continue; }
        if (tgt.startsWith('/')) continue;
        if (!liveSet.has(tgt)) urlMap.stubs[oldF] = countryTarget(oldFileToUuid[tgt]);
      }
      for (const [oldF, nf] of Object.entries(urlMap.stubs)) {
        const abs = nf.startsWith('/') ? 'https://worldliveradio.com' + nf : 'https://worldliveradio.com/stations/' + nf;
        /* بلا noindex (2026-12-14): بوجوده يصنّف جوجل التحويلة «مستبعدة بـnoindex»
           بدل «صفحة تحويل»، فلا تختفي من تقارير الفهرسة. canonical + refresh فوري
           + location.replace يجعلها تحويلة نظيفة كصفحات الدول القديمة. */
        const stub = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title><link rel="canonical" href="' + abs + '"><meta http-equiv="refresh" content="0; url=' + nf + '"><script>location.replace(' + JSON.stringify(nf) + '+location.search+location.hash);</script></head><body><p>This station page has moved: <a href="' + nf + '">' + abs + '</a></p></body></html>';
        fs.writeFileSync(path.join(dir, oldF), stub);
        files.add(oldF);
      }
      urlMap.files = newFiles;
      fs.writeFileSync(mapPath, JSON.stringify(urlMap));
      console.log('stations url map: ' + Object.keys(urlMap.stubs).length + ' تحويلة');
    } catch (e) { console.log('stations url map: ' + e.message); }
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.html') && !files.has(f)) fs.unlinkSync(path.join(dir, f));
    const idx = {}; list.forEach(s => { idx[s.stationuuid] = stationFile(s); });
    fs.writeFileSync(path.join(root, 'stations.json'), JSON.stringify(idx));
    console.log('stations: ' + list.length + ' صفحة محطة');
  } catch (e) { console.log('stations: تعذّر التوليد — ' + e.message); }
  return out;
}

const GENRES = [
  { tag: 'pop', en: 'Pop', ar: 'بوب',
    introEn: "Pop radio is where the charts live. These stations play the songs everyone is humming this week — current hits, recent chart-toppers and the occasional throwback that refuses to leave rotation. The list below brings together the most listened-to pop stations on LiveRadio, from big-city hit-music networks to smaller stations with a loyal local audience. Because pop moves fast, the ranking shifts as new singles break and older ones fade. Press any station to listen live, free in your browser, and hop between countries to hear how the same global hits sound with a local accent, local presenters and local advertising in between.",
    introAr: "راديو البوب هو بيت الأغاني الأكثر انتشاراً. تبث هذه المحطات الأغاني التي يرددها الجميع هذا الأسبوع: أحدث الإصدارات المتصدرة للقوائم، وأغاني قريبة العهد ما زالت في الذاكرة، وأحياناً أغنية قديمة ترفض مغادرة البث. تجمع القائمة التالية أكثر محطات البوب استماعاً على LiveRadio، من شبكات المدن الكبرى إلى محطات أصغر لها جمهورها المحلي الوفي. ولأن البوب يتحرك بسرعة، يتبدل الترتيب مع صعود أغاني جديدة وتراجع أخرى. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وتنقّل بين البلدان لتسمع الأغاني العالمية نفسها بلكنة محلية ومقدمين محليين." }, { tag: 'rock', en: 'Rock', ar: 'روك',
    introEn: "Rock radio covers a lot of ground: guitar bands, stadium anthems, alternative and indie, and stations that never really left the 1970s. What unites the stations below is the format — album tracks and singles built around guitars, drums and a singer with something to say. They are ranked by listeners on LiveRadio, so the top of the list is a fair picture of which rock stations people actually keep on. Listen live and free in your browser, compare a classic-rock station from one country with a modern-rock one from another, and use each station page to find similar stations when you want more of the same sound.",
    introAr: "يغطي راديو الروك مساحة واسعة: فرق الغيتار، وأغاني الملاعب الكبيرة، والروك البديل والمستقل، ومحطات لم تغادر السبعينيات أصلاً. ما يجمع المحطات التالية هو الصيغة نفسها: أغانٍ مبنية على الغيتار والطبول ومغنٍّ لديه ما يقوله. وهي مرتبة بحسب مستمعي LiveRadio، فيعطي أعلى القائمة صورة صادقة عن محطات الروك التي يبقيها الناس مشغّلة فعلاً. استمع مباشرة ومجاناً من متصفحك، وقارن محطة روك كلاسيكي من بلد بمحطة روك حديث من بلد آخر، واستعمل صفحة كل محطة لاكتشاف محطات مشابهة حين تريد المزيد من الصوت نفسه." },
  { tag: 'news', en: 'News', ar: 'أخبار',
    introEn: "News radio is built for people who want to know what happened without waiting for the evening bulletin. The stations below run rolling headlines, live press conferences, traffic and weather, and phone-ins that react to events as they unfold. They are ranked by listeners on LiveRadio and span public broadcasters, commercial newsrooms and all-news formats from several countries and languages. Listening to another country's news station is also a quick way to hear how the same story is being told elsewhere. Press play to listen live and free in your browser — no app, no account, and the stream starts where the broadcast is right now.",
    introAr: "راديو الأخبار مصنوع لمن يريد أن يعرف ما حدث دون انتظار نشرة المساء. تبث المحطات التالية عناوين متواصلة ومؤتمرات صحفية مباشرة وأحوال الطرق والطقس ومداخلات هاتفية تتفاعل مع الأحداث وهي تجري. وهي مرتبة بحسب مستمعي LiveRadio وتشمل إذاعات عمومية وغرف أخبار تجارية ومحطات إخبارية كاملة من بلدان ولغات عدة. والاستماع إلى محطة أخبار من بلد آخر طريقة سريعة أيضاً لسماع كيف تُروى القصة نفسها في مكان آخر. اضغط زر التشغيل للاستماع المباشر مجاناً من متصفحك، بلا تطبيق وبلا حساب، ويبدأ البث من حيث وصلت الإذاعة الآن." }, { tag: 'sports', en: 'Sports', ar: 'رياضة',
    introEn: "Sports radio lives on matchdays, but the good stations earn their audience all week: team news, transfer talk, press conferences, fan phone-ins and live commentary when the game starts. The stations below are the most listened-to sports stations on LiveRadio, covering football first — as most of the world does — alongside other sports depending on the country. Rankings move with the season, so a station quiet in summer can jump when its league returns. Listen live and free in your browser, and if your team is playing away, a local station from the host city often gives you the atmosphere no neutral feed can.",
    introAr: "يعيش راديو الرياضة على أيام المباريات، لكن المحطات الجيدة تكسب جمهورها طوال الأسبوع: أخبار الفرق، وأحاديث الانتقالات، والمؤتمرات الصحفية، ومداخلات المشجعين، والتعليق المباشر عند انطلاق المباراة. المحطات التالية هي الأكثر استماعاً في الرياضة على LiveRadio، وتغطي كرة القدم أولاً كما يفعل أغلب العالم، إلى جانب رياضات أخرى بحسب البلد. ويتحرك الترتيب مع الموسم، فقد تقفز محطة هادئة في الصيف عند عودة بطولتها. استمع مباشرة ومجاناً من متصفحك، وإذا كان فريقك يلعب خارج أرضه فمحطة محلية من مدينة الخصم تمنحك غالباً أجواء لا يوفرها بث محايد." },
  { tag: 'music', en: 'Music', ar: 'موسيقى',
    introEn: "Some stations refuse to pick a lane, and that is exactly their appeal. The music stations below mix genres across the day — a chart single, then a classic, then something in another language — the way a good presenter or a well-built playlist does. They suit listeners who want variety without changing station, and they are ranked here by how many people on LiveRadio actually listen. Because the mix differs by country, hopping between two music stations can feel like visiting two different record shops. Press any station to listen live and free in your browser, and open its page for similar stations if the mix works for you.",
    introAr: "بعض المحطات ترفض اختيار اتجاه واحد، وهذا بالضبط سر جاذبيتها. تمزج محطات الموسيقى التالية الأنواع على مدار اليوم: أغنية من القوائم، ثم كلاسيكية، ثم شيء بلغة أخرى، كما يفعل مقدم جيد أو قائمة تشغيل محكمة. وهي تناسب من يريد التنوع دون تغيير المحطة، ومرتبة هنا بحسب عدد من يستمع إليها فعلاً على LiveRadio. ولأن المزيج يختلف من بلد لآخر، قد يبدو التنقل بين محطتي موسيقى كزيارة متجري أسطوانات مختلفين. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وافتح صفحتها لاكتشاف محطات مشابهة إذا أعجبك مزيجها." }, { tag: 'talk', en: 'Talk', ar: 'حوار',
    introEn: "Talk radio is conversation as a format: presenters with opinions, guests who disagree, and callers who keep both honest. The stations below are the most listened-to talk stations on LiveRadio, from news-talk and current-affairs programmes to late-night phone-ins and interview shows. Much of the pleasure is local — accents, arguments and references that only make sense in one city — which makes foreign talk stations a surprisingly good way to understand a place. Listen live and free in your browser. Bear in mind that talk follows the clock, so a station's best-known show may be on while it is night where you are.",
    introAr: "راديو الحوار هو المحادثة بوصفها صيغة: مقدمون لهم آراء، وضيوف يختلفون معهم، ومتصلون يُبقون الطرفين صادقين. المحطات التالية هي الأكثر استماعاً في الحوار على LiveRadio، من برامج الأخبار والشؤون الجارية إلى مداخلات آخر الليل وبرامج المقابلات. وجزء كبير من المتعة محلي: لكنات ونقاشات وإشارات لا تُفهم إلا في مدينة واحدة، ما يجعل محطات الحوار الأجنبية وسيلة جيدة على نحو مفاجئ لفهم مكان ما. استمع مباشرة ومجاناً من متصفحك، وتذكّر أن الحوار يتبع الساعة، فقد يُبث أشهر برامج محطة ما بينما الليل عندك." },
  { tag: 'jazz', en: 'Jazz', ar: 'جاز',
    introEn: "Jazz radio rewards patience. The stations below move between standards, bebop, vocal jazz, fusion and newer recordings, usually with presenters who know the catalogue and say why a track matters. Ranked by listeners on LiveRadio, the list mixes dedicated jazz stations with public-radio services that give the music serious airtime. It is a good format for working, cooking or late evenings, because the best jazz stations pace themselves rather than chasing hooks. Press play to listen live and free in your browser, and if a particular era grabs you — swing, modal, Latin jazz — each station page points you to similar stations.",
    introAr: "راديو الجاز يكافئ الصبر. تتنقل المحطات التالية بين الكلاسيكيات والبيبوب والجاز الغنائي والفيوجن والتسجيلات الأحدث، غالباً مع مقدمين يعرفون الأرشيف ويشرحون لماذا تهم مقطوعة ما. والقائمة، المرتبة بحسب مستمعي LiveRadio، تمزج محطات جاز متخصصة بخدمات إذاعية عمومية تمنح هذه الموسيقى وقتاً جدياً. وهي صيغة مناسبة للعمل أو الطبخ أو سهرات آخر الليل، لأن أفضل محطات الجاز تضبط إيقاعها بدل مطاردة المقاطع الجذابة. اضغط زر التشغيل للاستماع المباشر مجاناً من متصفحك، وإذا شدّك عصر معين — السوينغ أو الجاز اللاتيني — فصفحة كل محطة تدلك على محطات مشابهة." }, { tag: 'classical', en: 'Classical', ar: 'كلاسيكية',
    introEn: "Classical radio is one of the oldest formats on air and still one of the most loyal. The stations below broadcast symphonies, concertos, chamber music and opera, often live from concert halls, with presenters who set the scene before the first note. They are ranked by listeners on LiveRadio and include national cultural services alongside smaller classical stations. Because performances differ, the same piece can sound like a different work from one station to the next — part of the reason listeners keep favourites. Listen live and free in your browser, at a volume that suits the room, and explore similar stations from each station's page.",
    introAr: "راديو الموسيقى الكلاسيكية من أقدم الصيغ على الهواء وما زال من أكثرها وفاءً من جمهوره. تبث المحطات التالية السيمفونيات والكونشيرتوات وموسيقى الحجرة والأوبرا، غالباً مباشرة من قاعات الحفلات، مع مقدمين يهيئون المشهد قبل النغمة الأولى. وهي مرتبة بحسب مستمعي LiveRadio وتشمل خدمات ثقافية وطنية إلى جانب محطات كلاسيكية أصغر. ولأن الأداء يختلف، قد تبدو المقطوعة نفسها عملاً آخر من محطة لأخرى، وهذا جزء من سبب تمسك المستمعين بمحطاتهم المفضلة. استمع مباشرة ومجاناً من متصفحك، واكتشف محطات مشابهة من صفحة كل محطة." },
  { tag: 'dance', en: 'Dance', ar: 'رقص',
    introEn: "Dance radio is built for energy: house, techno, trance, EDM and club remixes of songs you already know, mixed so the beat rarely stops. The stations below are the most listened-to dance stations on LiveRadio, from festival-sized brands to local club stations that sound like a Friday night in their city. Weekend schedules usually bring DJ sets and live broadcasts from clubs, while weekdays lean on back-to-back mixes. Press any station to listen live and free in your browser — good speakers or headphones help — and use the similar-stations list on each page when you want the tempo up or down.",
    introAr: "راديو الرقص مصنوع للطاقة: الهاوس والتكنو والترانس والموسيقى الإلكترونية وريمكسات النوادي لأغانٍ تعرفها، ممزوجة بحيث لا يتوقف الإيقاع تقريباً. المحطات التالية هي الأكثر استماعاً في الرقص على LiveRadio، من علامات بحجم المهرجانات إلى محطات نوادٍ محلية تبدو كليلة جمعة في مدينتها. وتجلب عطلات نهاية الأسبوع عادة جلسات دي جي وبثاً مباشراً من النوادي، بينما تميل أيام الأسبوع إلى المزج المتواصل. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك — سماعات جيدة تساعد — واستعمل قائمة المحطات المشابهة في كل صفحة حين تريد رفع الإيقاع أو خفضه." }, { tag: 'hip-hop', en: 'Hip-Hop', ar: 'هيب هوب',
    introEn: "Hip-hop radio carries both the charts and the culture: current rap hits, R&B crossovers, old-school blocks and presenters who treat local scenes seriously. The stations below are ranked by listeners on LiveRadio, and they range from big urban networks to city stations where unsigned local artists get their first airplay. Because hip-hop is regional by nature, switching countries changes the sound, the slang and the stories. Listen live and free in your browser, check the schedule for mix shows and freestyle hours if the station runs them, and follow the similar-stations links to dig deeper into a scene you like.",
    introAr: "يحمل راديو الهيب هوب القوائم والثقافة معاً: أحدث أغاني الراب، وتقاطعات الآر أند بي، وفقرات المدرسة القديمة، ومقدمين يتعاملون مع المشاهد المحلية بجدية. المحطات التالية مرتبة بحسب مستمعي LiveRadio، وتتراوح بين شبكات حضرية كبيرة ومحطات مدن يحصل فيها فنانون محليون غير متعاقدين على أول بث لهم. ولأن الهيب هوب إقليمي بطبيعته، فإن تبديل البلد يغيّر الصوت والعامية والقصص. استمع مباشرة ومجاناً من متصفحك، وراجع الجدول بحثاً عن برامج المزج وساعات الفري ستايل إن وجدت، وتتبّع روابط المحطات المشابهة للتعمق في مشهد يعجبك." },
  { tag: 'latin', en: 'Latin', ar: 'لاتينية',
    introEn: "Latin radio spans continents and rhythms: salsa, bachata, reggaeton, regional Mexican, Spanish-language pop and the ballads that still fill request lines. The stations below are the most listened-to Latin stations on LiveRadio, broadcasting mainly in Spanish and Portuguese from Latin America, Spain and diaspora communities elsewhere. The mix tells you where a station sits — a salsa-heavy schedule feels very different from a reggaeton one, even in the same city. Press play to listen live and free in your browser, and if you are learning Spanish, music stations with presenters between songs are an enjoyable way to train your ear.",
    introAr: "يمتد راديو اللاتينو عبر قارات وإيقاعات: السالسا والباتشاتا والريغيتون والموسيقى المكسيكية الإقليمية والبوب بالإسبانية والأغاني العاطفية التي ما زالت تملأ خطوط الطلبات. المحطات التالية هي الأكثر استماعاً في اللاتينو على LiveRadio، وتبث أساساً بالإسبانية والبرتغالية من أمريكا اللاتينية وإسبانيا ومجتمعات الشتات في أماكن أخرى. والمزيج يخبرك بموقع المحطة، فجدول يغلب عليه السالسا يختلف كثيراً عن جدول ريغيتون حتى في المدينة نفسها. اضغط زر التشغيل للاستماع المباشر مجاناً من متصفحك، وإذا كنت تتعلم الإسبانية فالمحطات الموسيقية بمقدمين بين الأغاني وسيلة ممتعة لتدريب أذنك." }, { tag: 'oldies', en: 'Oldies', ar: 'قديمة',
    introEn: "Oldies stations play the songs that never really went away: 1950s rock and roll, 1960s pop and soul, 1970s soft rock and the early 1980s, depending on where a station draws its line. The stations below are ranked by listeners on LiveRadio, and many have presenters who were playing these records the first time around, which gives the format its warmth. It is also music that travels well — a chorus you know works in any language. Listen live and free in your browser, compare how different countries remember the same decades, and open a station page to find similar stations from the same era.",
    introAr: "تبث محطات الأغاني القديمة الأغاني التي لم تختفِ فعلاً: روك أند رول الخمسينيات، وبوب وسول الستينيات، والروك الهادئ في السبعينيات، وبداية الثمانينيات، بحسب أين ترسم كل محطة حدها. المحطات التالية مرتبة بحسب مستمعي LiveRadio، وكثير منها لديه مقدمون كانوا يبثون هذه الأسطوانات في زمنها الأول، ما يمنح الصيغة دفأها. وهي أيضاً موسيقى تسافر جيداً، فاللازمة التي تعرفها تعمل بأي لغة. استمع مباشرة ومجاناً من متصفحك، وقارن كيف تتذكر بلدان مختلفة العقود نفسها، وافتح صفحة محطة للعثور على محطات مشابهة من العصر نفسه." },
  { tag: 'folk', en: 'Folk', ar: 'شعبية',
    introEn: "Folk radio keeps traditions audible: acoustic songs, regional instruments, storytelling and the singer-songwriters who carry older forms into new recordings. The stations below are the most listened-to folk stations on LiveRadio, and they differ a lot by country, because folk music is local almost by definition. Some lean traditional, others blend folk with country, Americana or world music. It is a format that rewards listening closely, ideally with the station page open so you can note names. Press any station to listen live and free in your browser, and follow similar stations to travel from one tradition to the next.",
    introAr: "يُبقي راديو الفولك التقاليد مسموعة: أغانٍ أكوستيك، وآلات إقليمية، وحكايات مغناة، وكتّاب أغانٍ يحملون أشكالاً قديمة إلى تسجيلات جديدة. المحطات التالية هي الأكثر استماعاً في الفولك على LiveRadio، وتختلف كثيراً من بلد لآخر لأن الموسيقى الشعبية محلية بالتعريف تقريباً. بعضها يميل إلى التقليدي، وبعضها يمزج الفولك بالكانتري أو الأمريكانا أو موسيقى العالم. وهي صيغة تكافئ الإصغاء الجيد، ويفضل مع فتح صفحة المحطة لتدوين الأسماء. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وتتبّع المحطات المشابهة للسفر من تقليد إلى آخر." }, { tag: 'metal', en: 'Metal', ar: 'ميتال',
    introEn: "Metal radio is louder, faster and more loyal than almost any other format. The stations below cover heavy metal in its many branches — classic metal, thrash, death, black, power and metalcore — ranked by listeners on LiveRadio. Dedicated metal stations tend to be run by fans, so playlists go deep into albums rather than stopping at singles, and request shows matter. If you are new, start near the top of the list where the better-known bands are, then work down into the heavier corners. Listen live and free in your browser, mind the volume on headphones, and use similar stations to follow a subgenre.",
    introAr: "راديو الميتال أعلى صوتاً وأسرع وأكثر وفاءً من أي صيغة أخرى تقريباً. تغطي المحطات التالية الهيفي ميتال بفروعه الكثيرة: الميتال الكلاسيكي والثراش والديث والبلاك والباور والميتالكور، مرتبة بحسب مستمعي LiveRadio. وتميل محطات الميتال المتخصصة إلى أن يديرها معجبون، فتتعمق القوائم في الألبومات بدل الوقوف عند الأغاني المنفردة، وبرامج الطلبات لها وزنها. إذا كنت جديداً فابدأ قرب أعلى القائمة حيث الفرق الأشهر، ثم انزل إلى الزوايا الأثقل. استمع مباشرة ومجاناً من متصفحك، وانتبه لمستوى الصوت في السماعات، واستعمل المحطات المشابهة لتتبع نوع فرعي." },
  { tag: 'alternative', en: 'Alternative', ar: 'بديلة',
    introEn: "Alternative radio is where new guitar music gets tested before it reaches the charts: indie rock, alternative pop, post-punk revivals and the occasional song that fits nowhere else. The stations below are ranked by listeners on LiveRadio and include college-style stations, public-radio music services and commercial alternative formats. Playlists change quickly, so the station you hear today may sound different next season — that is the point. It is a good place to discover bands early, especially with presenters who explain what they are playing. Press play to listen live and free in your browser, and note names from the station page as you go.",
    introAr: "راديو البديل هو حيث تُختبر موسيقى الغيتار الجديدة قبل وصولها إلى القوائم: الروك المستقل، والبوب البديل، وإحياءات ما بعد البانك، وأغنية أحياناً لا تناسب أي مكان آخر. المحطات التالية مرتبة بحسب مستمعي LiveRadio وتشمل محطات بأسلوب الإذاعات الجامعية وخدمات موسيقية عمومية وصيغاً بديلة تجارية. وتتغير القوائم بسرعة، فقد تبدو المحطة التي تسمعها اليوم مختلفة في الموسم المقبل، وهذا هو المقصود. وهو مكان جيد لاكتشاف الفرق مبكراً، خصوصاً مع مقدمين يشرحون ما يبثونه. اضغط زر التشغيل للاستماع المباشر مجاناً من متصفحك، ودوّن الأسماء من صفحة المحطة أثناء الاستماع." }, { tag: 'soul', en: 'Soul', ar: 'سول',
    introEn: "Soul radio is built on voices: Motown, Stax, Philadelphia soul, 1970s funk, quiet-storm ballads and modern R&B that learned from all of them. The stations below are the most listened-to soul stations on LiveRadio, from heritage stations with deep archives to smoother contemporary formats. It is music designed for feeling, which makes it as good for a slow evening as for a long drive. Presenters on the best stations know the session players and the stories behind the records. Listen live and free in your browser, and when a track stops you, the station page and its similar stations will lead you further in.",
    introAr: "راديو السول مبني على الأصوات: موتاون وستاكس وسول فيلادلفيا وفانك السبعينيات وأغاني العاصفة الهادئة والآر أند بي الحديث الذي تعلّم منها كلها. المحطات التالية هي الأكثر استماعاً في السول على LiveRadio، من محطات تراثية بأرشيف عميق إلى صيغ معاصرة أكثر نعومة. وهي موسيقى مصممة للإحساس، ما يجعلها مناسبة لسهرة هادئة كما لقيادة طويلة. ويعرف مقدمو أفضل المحطات العازفين والقصص خلف الأسطوانات. استمع مباشرة ومجاناً من متصفحك، وحين توقفك أغنية فصفحة المحطة ومحطاتها المشابهة ستقودك أعمق." },
  { tag: 'country', en: 'Country', ar: 'كانتري',
    introEn: "Country radio tells stories with a twang: classic honky-tonk, outlaw country, 1990s hat acts and today's stadium-sized country pop. The stations below are ranked by listeners on LiveRadio, mostly from the United States, with country stations from other countries where the format has taken root. Local stations still matter here — farm reports, high-school football and hometown presenters sit between the songs. If you only know the crossover hits, a traditional-leaning station is a different and rewarding listen. Press any station to listen live and free in your browser, and explore similar stations to find your era.",
    introAr: "يحكي راديو الكانتري قصصاً بنبرته المميزة: الهونكي تونك الكلاسيكي، وكانتري الخارجين عن القانون، ونجوم التسعينيات، وبوب الكانتري الحالي بحجم الملاعب. المحطات التالية مرتبة بحسب مستمعي LiveRadio، معظمها من الولايات المتحدة، مع محطات كانتري من بلدان أخرى ترسخت فيها الصيغة. وما زالت المحطات المحلية مهمة هنا، فتقارير المزارع وكرة قدم المدارس ومقدمو البلدة يجلسون بين الأغاني. وإذا كنت تعرف فقط الأغاني العابرة إلى البوب، فمحطة تميل إلى التقليدي استماع مختلف ومجزٍ. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واكتشف محطات مشابهة لتجد عصرك." }, { tag: 'electronic', en: 'Electronic', ar: 'إلكترونية',
    introEn: "Electronic radio is broader than the club: ambient, downtempo, synthwave, drum and bass, IDM and experimental work sit alongside house and techno. The stations below are the most listened-to electronic stations on LiveRadio, and their schedules often change character by time of day — focused and minimal in the morning, heavier at night. Many are run by small teams or single enthusiasts, which gives them a distinct taste you will not hear on commercial dance stations. Listen live and free in your browser, preferably on decent headphones, and use each station page to find similar stations when a particular sound clicks.",
    introAr: "راديو الإلكترونيك أوسع من النادي: الأمبينت والداون تيمبو والسينث ويف والدرام أند بيس والموسيقى التجريبية تجلس إلى جانب الهاوس والتكنو. المحطات التالية هي الأكثر استماعاً في الإلكترونيك على LiveRadio، وغالباً ما تتغير شخصية جداولها بحسب وقت اليوم: مركزة وبسيطة في الصباح، وأثقل في الليل. وكثير منها تديره فرق صغيرة أو متحمسون أفراد، ما يمنحها ذوقاً مميزاً لن تسمعه في محطات الرقص التجارية. استمع مباشرة ومجاناً من متصفحك، ويفضل بسماعات جيدة، واستعمل صفحة كل محطة للعثور على محطات مشابهة حين يشدّك صوت معين." },
  { tag: 'chillout', en: 'Chillout', ar: 'هادئة',
    introEn: "Chillout stations are programmed to lower the heart rate: downtempo, lounge, ambient, soft acoustic covers and slow electronic tracks, usually with very little talking. The stations below are ranked by listeners on LiveRadio and are popular for work, study, evenings and anywhere a room needs calming rather than filling. Because the format is about mood, small differences matter — one station leans jazzy, another almost classical, another toward beach-house sunsets. Press play to listen live and free in your browser, keep the volume low, and if a station gets the mood exactly right, its page will point you to similar ones.",
    introAr: "محطات التشيل أوت مبرمجة لخفض نبض القلب: داون تيمبو ولاونج وأمبينت ونسخ أكوستيك هادئة ومقطوعات إلكترونية بطيئة، عادة بكلام قليل جداً. المحطات التالية مرتبة بحسب مستمعي LiveRadio وهي محبوبة للعمل والدراسة والسهرات وأي مكان يحتاج إلى تهدئة لا إلى ملء. ولأن الصيغة تدور حول المزاج، فالفروق الصغيرة مهمة: محطة تميل إلى الجاز، وأخرى تكاد تكون كلاسيكية، وثالثة نحو غروب بيوت الشاطئ. اضغط زر التشغيل للاستماع المباشر مجاناً من متصفحك، وأبقِ الصوت منخفضاً، وإذا أصابت محطة المزاج تماماً فصفحتها تدلك على محطات مشابهة." }, { tag: 'religious', en: 'Religious', ar: 'دينية',
    introEn: "Religious radio serves communities of faith with worship music, sermons, scripture readings, prayer and teaching programmes. The stations below are the most listened-to religious stations on LiveRadio and reflect several traditions and languages, from gospel and contemporary worship to recitation and religious talk. Schedules often follow the week of worship, with live services and special programmes on holy days. Whether you listen for devotion, for music, or to understand a community better, these stations broadcast around the clock. Press any station to listen live and free in your browser, and open its page for the station's background and similar stations.",
    introAr: "يخدم راديو الدين مجتمعات الإيمان بموسيقى العبادة والمواعظ وقراءات النصوص المقدسة والصلوات وبرامج التعليم. المحطات التالية هي الأكثر استماعاً في الدين على LiveRadio وتعكس تقاليد ولغات عدة، من الغوسبل والعبادة المعاصرة إلى التلاوة والحوار الديني. وغالباً ما تتبع الجداول أسبوع العبادة، مع خدمات مباشرة وبرامج خاصة في الأيام المقدسة. سواء كنت تستمع للعبادة أو للموسيقى أو لفهم مجتمع ما بشكل أفضل، فهذه المحطات تبث على مدار الساعة. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وافتح صفحتها لمعرفة خلفيتها والمحطات المشابهة." }
];

const CITIES = [
  { state: 'London', en: 'London', ar: 'لندن', cEn: 'the United Kingdom', cAr: 'المملكة المتحدة',
    introEn: "London radio sounds like the city itself: national BBC services sitting next to commercial hit-music stations, talk phone-ins, and community stations serving the capital's many languages and neighbourhoods. The stations below broadcast from London, in the United Kingdom, and are ranked by listeners on LiveRadio, so the top of the list reflects what people actually keep on at home, at work and on the move. Expect a mix of news, sport, pop, dance and specialist music, with presenters who treat traffic on the Tube and weather over the Thames as part of the programme. Press any station to listen live, free in your browser.",
    introAr: "راديو لندن يشبه المدينة نفسها: خدمات وطنية كبرى إلى جانب محطات تجارية لأغاني النجاح، وبرامج حوارية باتصالات المستمعين، ومحطات مجتمعية تخدم لغات العاصمة وأحياءها الكثيرة. المحطات التالية تبث من لندن في المملكة المتحدة ومرتبة بحسب مستمعي LiveRadio، فأعلى القائمة يعكس ما يُبقيه الناس مشغّلاً في البيت والعمل وأثناء التنقل. ستجد مزيجاً من الأخبار والرياضة والبوب والرقص والموسيقى المتخصصة، مع مقدمين يعتبرون حركة المترو وطقس نهر التايمز جزءاً من البرنامج. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'New York', en: 'New York', ar: 'نيويورك', cEn: 'the United States', cAr: 'الولايات المتحدة',
    introEn: "New York has one of the most competitive radio markets in the United States, and it shows in the range below: all-news stations, sports talk that argues about the Yankees and Knicks all day, hip-hop and pop powerhouses, and public radio with a loyal city audience. These stations broadcast from New York and are ranked by listeners on LiveRadio. Local references run deep — subway delays, borough politics, weather off the Hudson — which makes listening from abroad feel like eavesdropping on the city in real time. Press any station to listen live, free in your browser, and note that morning shows here air while much of the world is still asleep.",
    introAr: "نيويورك من أكثر أسواق الراديو تنافساً في الولايات المتحدة، ويظهر ذلك في التنوع التالي: محطات أخبار على مدار الساعة، وحديث رياضي لا يتوقف عن اليانكيز والنيكس، ومحطات هيب هوب وبوب قوية، وإذاعة عمومية لها جمهور وفيّ في المدينة. هذه المحطات تبث من نيويورك ومرتبة بحسب مستمعي LiveRadio. الإشارات المحلية حاضرة بقوة — تأخير المترو وسياسة الأحياء وطقس نهر هدسون — فالاستماع من الخارج يشبه التنصت على المدينة لحظة بلحظة. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وتذكّر أن برامج الصباح هنا تُبث بينما نصف العالم نائم." },
  { state: 'Los Angeles', en: 'Los Angeles', ar: 'لوس أنجلوس', cEn: 'the United States', cAr: 'الولايات المتحدة',
    introEn: "Los Angeles radio is shaped by the car: long drives, traffic reports that matter, and stations built to keep company on the freeway. The list below brings together stations broadcasting from Los Angeles, in the United States, ranked by listeners on LiveRadio — pop and hip-hop formats, Spanish-language stations serving the city's huge Latino audience, talk, news and classic rock. Because the entertainment industry sits here, film and music news often breaks on local air first. Listening from elsewhere gives you the city's soundtrack plus its daily concerns, from heat to wildfire smoke to game day. Press any station to listen live, free in your browser.",
    introAr: "راديو لوس أنجلوس تصنعه السيارة: مشاوير طويلة، وتقارير مرور مهمة فعلاً، ومحطات وُجدت لمرافقتك على الطريق السريع. القائمة التالية تجمع محطات تبث من لوس أنجلوس في الولايات المتحدة، مرتبة بحسب مستمعي LiveRadio — صيغ بوب وهيب هوب، ومحطات بالإسبانية تخدم جمهور المدينة اللاتيني الكبير، وحوار وأخبار وروك كلاسيكي. ولأن صناعة الترفيه هنا، كثيراً ما تصل أخبار السينما والموسيقى إلى الهواء المحلي أولاً. الاستماع من بعيد يمنحك موسيقى المدينة وهمومها اليومية، من الحر إلى دخان الحرائق إلى يوم المباراة. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Chicago', en: 'Chicago', ar: 'شيكاغو', cEn: 'the United States', cAr: 'الولايات المتحدة',
    introEn: "Chicago radio has a strong local accent and a long memory: sports talk built around the Bears, Bulls, Cubs and White Sox, news stations that cover City Hall closely, and music formats from classic rock to hip-hop and blues, a sound the city helped shape. The stations below broadcast from Chicago, in the United States, and are ranked by listeners on LiveRadio. Winter weather off Lake Michigan is a regular character in the programmes, along with traffic on the expressways and neighbourhood news from the South and North Sides. Press any station to listen live, free in your browser, and hear how a big American city talks to itself.",
    introAr: "لراديو شيكاغو لكنة محلية قوية وذاكرة طويلة: حديث رياضي يدور حول البيرز والبولز والكابز والوايت سوكس، ومحطات أخبار تتابع مجلس المدينة عن قرب، وصيغ موسيقية من الروك الكلاسيكي إلى الهيب هوب والبلوز الذي ساعدت المدينة في تشكيله. المحطات التالية تبث من شيكاغو في الولايات المتحدة ومرتبة بحسب مستمعي LiveRadio. طقس الشتاء القادم من بحيرة ميشيغان شخصية دائمة في البرامج، إلى جانب حركة الطرق السريعة وأخبار الأحياء في الجنوب والشمال. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واسمع كيف تخاطب مدينة أمريكية كبيرة نفسها." },
  { state: 'Miami', en: 'Miami', ar: 'ميامي', cEn: 'the United States', cAr: 'الولايات المتحدة',
    introEn: "Miami radio moves between English and Spanish as naturally as the city does. The stations below broadcast from Miami, in the United States, and are ranked by listeners on LiveRadio: Latin formats with salsa, bachata and reggaeton, Spanish-language talk and news, plus English pop, hip-hop and sports stations. Cuban, Haitian and wider Caribbean influences run through the playlists and the phone-ins, and hurricane season turns weather coverage into essential listening. For anyone learning Spanish, the music stations with presenters between songs are a friendly way in. Press any station to listen live, free in your browser, and feel the temperature rise a little.",
    introAr: "راديو ميامي يتنقل بين الإنجليزية والإسبانية بطبيعية المدينة نفسها. المحطات التالية تبث من ميامي في الولايات المتحدة ومرتبة بحسب مستمعي LiveRadio: صيغ لاتينية بالسالسا والباتشاتا والريغيتون، وحوار وأخبار بالإسبانية، إضافة إلى محطات بوب وهيب هوب ورياضة بالإنجليزية. التأثيرات الكوبية والهايتية والكاريبية عموماً حاضرة في قوائم الأغاني واتصالات المستمعين، وموسم الأعاصير يجعل تغطية الطقس استماعاً ضرورياً. ولمن يتعلم الإسبانية، محطات الموسيقى مع مقدمين بين الأغاني مدخل لطيف. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وستشعر بالحرارة ترتفع قليلاً." },
  { state: 'Houston', en: 'Houston', ar: 'هيوستن', cEn: 'the United States', cAr: 'الولايات المتحدة',
    introEn: "Houston is one of the most diverse big cities in the United States, and its radio dial shows it: country and classic rock alongside hip-hop with deep local roots, Spanish-language formats, gospel, talk and news stations that take Gulf weather very seriously. The stations below broadcast from Houston and are ranked by listeners on LiveRadio. Energy, space and medicine are the city's big industries, so business and science stories surface often, between traffic reports for some of the widest freeways in the country. Press any station to listen live, free in your browser, and hear Texas' largest city at its own pace.",
    introAr: "هيوستن من أكثر المدن الكبيرة تنوعاً في الولايات المتحدة، ويظهر ذلك على مؤشر الراديو: كانتري وروك كلاسيكي إلى جانب هيب هوب بجذور محلية عميقة، وصيغ بالإسبانية، وغوسبل، ومحطات حوار وأخبار تأخذ طقس الخليج بجدية كبيرة. المحطات التالية تبث من هيوستن ومرتبة بحسب مستمعي LiveRadio. الطاقة والفضاء والطب هي صناعات المدينة الكبرى، فتظهر قصص الأعمال والعلوم كثيراً، بين تقارير مرور على بعض أوسع الطرق السريعة في البلاد. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واسمع أكبر مدن تكساس على إيقاعها الخاص." },
  { state: 'Paris', en: 'Paris', ar: 'باريس', cEn: 'France', cAr: 'فرنسا',
    introEn: "Paris is the centre of French radio: national public stations, big commercial networks and music formats all broadcast from the capital, and much of what France hears starts here. The stations below broadcast from Paris, in France, and are ranked by listeners on LiveRadio — news and talk with a strong current-affairs streak, chanson and French pop, dance and hit-music stations, and cultural programming that treats books and cinema as everyday topics. Listening in French is also one of the best ways to keep the language in your ear. Press any station to listen live, free in your browser, and follow the capital through its day.",
    introAr: "باريس مركز الراديو الفرنسي: المحطات العمومية الوطنية والشبكات التجارية الكبرى وصيغ الموسيقى كلها تبث من العاصمة، وكثير مما تسمعه فرنسا يبدأ من هنا. المحطات التالية تبث من باريس في فرنسا ومرتبة بحسب مستمعي LiveRadio — أخبار وحوار بنزعة قوية نحو الشأن العام، وشانسون وبوب فرنسي، ومحطات رقص وأغاني نجاح، وبرامج ثقافية تعامل الكتب والسينما كمواضيع يومية. والاستماع بالفرنسية أيضاً من أفضل الطرق لإبقاء اللغة في أذنك. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وتابع العاصمة عبر يومها." },
  { state: 'Madrid', en: 'Madrid', ar: 'مدريد', cEn: 'Spain', cAr: 'إسبانيا',
    introEn: "Madrid, Spain's capital, is where the country's big radio networks keep their main studios, so national news, politics and football talk — Real Madrid and Atlético above all — run through the dial. The stations below broadcast from Madrid and are ranked by listeners on LiveRadio: generalist talk stations with strong morning programmes, music formats from Spanish pop to dance, and sports coverage that stretches late into the night after matches. The city's rhythm is late by northern standards, and radio follows it. Press any station to listen live, free in your browser, whether you follow Spanish football or simply want Spanish in your ears.",
    introAr: "مدريد، عاصمة إسبانيا، هي حيث تحتفظ شبكات الراديو الكبرى في البلاد باستوديوهاتها الرئيسية، فالأخبار الوطنية والسياسة وحديث كرة القدم — ريال مدريد وأتلتيكو قبل كل شيء — تسري في المؤشر كله. المحطات التالية تبث من مدريد ومرتبة بحسب مستمعي LiveRadio: محطات حوار عامة ببرامج صباحية قوية، وصيغ موسيقية من البوب الإسباني إلى الرقص، وتغطية رياضية تمتد إلى وقت متأخر من الليل بعد المباريات. إيقاع المدينة متأخر بمعايير الشمال، والراديو يتبعه. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، سواء كنت تتابع الكرة الإسبانية أو تريد الإسبانية في أذنك فقط." },
  { state: 'Barcelona', en: 'Barcelona', ar: 'برشلونة', cEn: 'Spain', cAr: 'إسبانيا',
    introEn: "Barcelona radio speaks Catalan and Spanish, often on the same dial and sometimes in the same programme. The stations below broadcast from Barcelona, in Spain, and are ranked by listeners on LiveRadio: Catalan public radio with news, culture and sport, Spanish-language networks, music formats and football talk that revolves around Barça. The city has a strong identity and its stations reflect it, from language debates to festival coverage and Mediterranean weather. Listening from abroad is a quick way to hear how Catalonia sounds day to day. Press any station to listen live, free in your browser, and compare the two languages side by side.",
    introAr: "راديو برشلونة يتكلم الكتالانية والإسبانية، غالباً على المؤشر نفسه وأحياناً في البرنامج نفسه. المحطات التالية تبث من برشلونة في إسبانيا ومرتبة بحسب مستمعي LiveRadio: إذاعة عمومية كتالانية بالأخبار والثقافة والرياضة، وشبكات بالإسبانية، وصيغ موسيقية، وحديث كروي يدور حول البارسا. للمدينة هوية قوية ومحطاتها تعكسها، من نقاشات اللغة إلى تغطية المهرجانات وطقس المتوسط. الاستماع من الخارج طريقة سريعة لسماع كيف تبدو كتالونيا يوماً بيوم. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وقارن اللغتين جنباً إلى جنب." },
  { state: 'Berlin', en: 'Berlin', ar: 'برلين', cEn: 'Germany', cAr: 'ألمانيا',
    introEn: "Berlin radio mixes national German broadcasting with a city that has always done things its own way: public stations with serious news and culture, commercial pop and dance formats, and alternative voices that fit the capital's creative reputation. The stations below broadcast from Berlin, in Germany, and are ranked by listeners on LiveRadio. Politics is never far away — the federal government sits here — but neither is club culture, football, or the city's large Turkish and international communities. German learners will find clear, well-produced speech on the public stations. Press any station to listen live, free in your browser, and hear the capital think out loud.",
    introAr: "راديو برلين يمزج البث الألماني الوطني بمدينة اعتادت أن تفعل الأشياء بطريقتها: محطات عمومية بأخبار وثقافة جادة، وصيغ بوب ورقص تجارية، وأصوات بديلة تناسب سمعة العاصمة الإبداعية. المحطات التالية تبث من برلين في ألمانيا ومرتبة بحسب مستمعي LiveRadio. السياسة ليست بعيدة أبداً — الحكومة الاتحادية هنا — لكن ثقافة النوادي وكرة القدم والجاليات التركية والدولية الكبيرة في المدينة حاضرة أيضاً. متعلمو الألمانية سيجدون كلاماً واضحاً جيد الإنتاج في المحطات العمومية. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واسمع العاصمة تفكر بصوت عالٍ." },
  { state: 'Munich', en: 'Munich', ar: 'ميونخ', cEn: 'Germany', cAr: 'ألمانيا',
    introEn: "Munich is Bavaria's capital and one of Germany's media centres, home to public broadcasting for the region and plenty of commercial stations. The list below gathers stations broadcasting from Munich, ranked by listeners on LiveRadio: news and talk with a Bavarian flavour, pop and oldies formats, rock, and sports coverage that naturally gives Bayern Munich plenty of airtime. The city's calendar shapes the programming too, from Oktoberfest to the ski-season weather in the nearby Alps. Expect a slightly more relaxed pace than Berlin, with the same production quality. Press any station to listen live, free in your browser.",
    introAr: "ميونخ عاصمة بافاريا وأحد مراكز الإعلام في ألمانيا، وموطن البث العمومي للمنطقة وكثير من المحطات التجارية. القائمة التالية تجمع محطات تبث من ميونخ، مرتبة بحسب مستمعي LiveRadio: أخبار وحوار بنكهة بافارية، وصيغ بوب وأغاني قديمة، وروك، وتغطية رياضية تمنح بايرن ميونخ وقتاً كبيراً على الهواء بطبيعة الحال. تقويم المدينة يشكّل البرمجة أيضاً، من مهرجان أكتوبر إلى طقس موسم التزلج في الألب القريبة. توقّع إيقاعاً أهدأ قليلاً من برلين، مع جودة الإنتاج نفسها. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Rome', en: 'Rome', ar: 'روما', cEn: 'Italy', cAr: 'إيطاليا',
    introEn: "Rome is the capital of Italy and the home of RAI, the national public broadcaster, so news, politics and culture from the capital carry across the country. The stations below broadcast from Rome and are ranked by listeners on LiveRadio: talk and current-affairs programmes, Italian pop and classic song formats, dance stations, and football coverage split passionately between Roma and Lazio. History is part of the backdrop — traffic reports mention streets older than most countries — but the programming is firmly about today. Press any station to listen live, free in your browser, and let Italian fill the room for a while.",
    introAr: "روما عاصمة إيطاليا وموطن RAI، هيئة البث العمومية الوطنية، فالأخبار والسياسة والثقافة من العاصمة تصل إلى البلاد كلها. المحطات التالية تبث من روما ومرتبة بحسب مستمعي LiveRadio: برامج حوار وشأن عام، وصيغ بوب إيطالي وأغانٍ كلاسيكية، ومحطات رقص، وتغطية كروية منقسمة بحماس بين روما ولاتسيو. التاريخ جزء من الخلفية — تقارير المرور تذكر شوارع أقدم من معظم الدول — لكن البرامج عن اليوم بامتياز. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، ودع الإيطالية تملأ الغرفة قليلاً." },
  { state: 'Milan', en: 'Milan', ar: 'ميلانو', cEn: 'Italy', cAr: 'إيطاليا',
    introEn: "Milan is Italy's business and fashion capital, and its radio reflects a city that works hard and dresses well: commercial music networks, news and talk, dance formats and sports stations where AC Milan and Inter dominate the conversation. The stations below broadcast from Milan, in Italy, and are ranked by listeners on LiveRadio. Fashion weeks, design fairs and the stock exchange all find their way into the programmes, alongside the traffic and fog of the Po valley in winter. It is a more northern, faster-paced sound than Rome. Press any station to listen live, free in your browser.",
    introAr: "ميلانو عاصمة الأعمال والموضة في إيطاليا، وراديوه يعكس مدينة تعمل بجد وتلبس جيداً: شبكات موسيقية تجارية، وأخبار وحوار، وصيغ رقص، ومحطات رياضية يهيمن فيها إيه سي ميلان وإنتر على الحديث. المحطات التالية تبث من ميلانو في إيطاليا ومرتبة بحسب مستمعي LiveRadio. أسابيع الموضة ومعارض التصميم والبورصة تجد طريقها إلى البرامج، إلى جانب حركة المرور وضباب وادي بو في الشتاء. إنه صوت شمالي أسرع إيقاعاً من روما. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Cairo', en: 'Cairo', ar: 'القاهرة', cEn: 'Egypt', cAr: 'مصر',
    introEn: "Cairo is the heart of Arabic media, and its radio carries that weight: national Egyptian stations, talk and news programmes that set the day's agenda, Quran recitation, classic Arabic song, and modern pop formats aimed at a young audience. The stations below broadcast from Cairo, in Egypt, and are ranked by listeners on LiveRadio. Football — Al Ahly and Zamalek above all — is never far from the microphone, and the city's traffic is a running topic. For Arabic speakers abroad, Cairo radio is often the sound of home. Press any station to listen live, free in your browser.",
    introAr: "القاهرة قلب الإعلام العربي، وراديوه يحمل هذا الوزن: محطات مصرية وطنية، وبرامج حوار وأخبار تصنع أجندة اليوم، وتلاوة قرآن، وأغنية عربية كلاسيكية، وصيغ بوب حديثة تستهدف جمهوراً شاباً. المحطات التالية تبث من القاهرة في مصر ومرتبة بحسب مستمعي LiveRadio. كرة القدم — الأهلي والزمالك قبل كل شيء — ليست بعيدة عن الميكروفون أبداً، ومرور المدينة موضوع دائم. وللناطقين بالعربية في الخارج، راديو القاهرة غالباً هو صوت الوطن. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Dubai', en: 'Dubai', ar: 'دبي', cEn: 'the United Arab Emirates', cAr: 'الإمارات',
    introEn: "Dubai radio is built for an international city: English-language hit-music and talk stations, Arabic formats, and stations serving the large South Asian community, all broadcasting to one of the most mixed audiences anywhere. The stations below broadcast from Dubai, in the United Arab Emirates, and are ranked by listeners on LiveRadio. Business, property and expat life feature heavily, alongside traffic on Sheikh Zayed Road and summer heat that shapes the whole day. It is a polished, commercial sound, closer to a global city playlist than a national one. Press any station to listen live, free in your browser.",
    introAr: "راديو دبي مبني لمدينة عالمية: محطات أغاني نجاح وحوار بالإنجليزية، وصيغ عربية، ومحطات تخدم الجالية الجنوب آسيوية الكبيرة، وكلها تبث لواحد من أكثر الجماهير اختلاطاً في أي مكان. المحطات التالية تبث من دبي في الإمارات ومرتبة بحسب مستمعي LiveRadio. الأعمال والعقار وحياة المغتربين حاضرة بقوة، إلى جانب مرور شارع الشيخ زايد وحر الصيف الذي يشكّل اليوم كله. إنه صوت تجاري مصقول، أقرب إلى قائمة مدينة عالمية منه إلى قائمة وطنية. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Riyadh', en: 'Riyadh', ar: 'الرياض', cEn: 'Saudi Arabia', cAr: 'السعودية',
    introEn: "Riyadh, Saudi Arabia's capital, is the centre of the kingdom's media, and its stations mix national news and talk with Quran recitation, Arabic pop and formats aimed at a young, fast-changing audience. The stations below broadcast from Riyadh and are ranked by listeners on LiveRadio. Football from the Saudi Pro League — Al Hilal and Al Nassr in particular — draws huge attention, and entertainment events in the capital now fill the calendar and the airwaves. The tone is formal on national stations, looser on music formats. Press any station to listen live, free in your browser.",
    introAr: "الرياض، عاصمة السعودية، مركز إعلام المملكة، ومحطاتها تمزج الأخبار والحوار الوطني بتلاوة القرآن والبوب العربي وصيغ تستهدف جمهوراً شاباً سريع التغير. المحطات التالية تبث من الرياض ومرتبة بحسب مستمعي LiveRadio. كرة القدم في الدوري السعودي — الهلال والنصر خصوصاً — تجذب اهتماماً هائلاً، وفعاليات الترفيه في العاصمة تملأ الآن التقويم والأثير. النبرة رسمية في المحطات الوطنية، وأخف في صيغ الموسيقى. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Jeddah', en: 'Jeddah', ar: 'جدة', cEn: 'Saudi Arabia', cAr: 'السعودية',
    introEn: "Jeddah is Saudi Arabia's gateway on the Red Sea, a port city with a more relaxed, outward-looking character than the capital, and its radio carries that feel. The stations below broadcast from Jeddah and are ranked by listeners on LiveRadio: Arabic pop and classic song, talk and news, Quran recitation, and football coverage where Al Ittihad and Al Ahli divide the city. The Corniche, the sea breeze and the pilgrim season all shape local programming. For listeners who know Riyadh radio, Jeddah sounds like the same country with the windows open. Press any station to listen live, free in your browser.",
    introAr: "جدة بوابة السعودية على البحر الأحمر، مدينة ميناء بطابع أهدأ وأكثر انفتاحاً من العاصمة، وراديوه يحمل هذا الإحساس. المحطات التالية تبث من جدة ومرتبة بحسب مستمعي LiveRadio: بوب عربي وأغنية كلاسيكية، وحوار وأخبار، وتلاوة قرآن، وتغطية كروية يقسم فيها الاتحاد والأهلي المدينة. الكورنيش ونسيم البحر وموسم الحج كلها تشكّل البرمجة المحلية. ولمن يعرف راديو الرياض، جدة تبدو البلد نفسه والنوافذ مفتوحة. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Casablanca', en: 'Casablanca', ar: 'الدار البيضاء', cEn: 'Morocco', cAr: 'المغرب',
    introEn: "Casablanca is Morocco's economic capital and its largest city, and much of the country's private radio broadcasts from here. The stations below broadcast from Casablanca, in Morocco, and are ranked by listeners on LiveRadio: talk and news in Moroccan Darija and French, hit-music formats, chaabi and Moroccan pop, Quran recitation, and football coverage where Raja and Wydad command fierce loyalty. The mix of languages on air mirrors the street — Darija, French and standard Arabic in the same hour. Press any station to listen live, free in your browser, and hear Morocco's biggest city talk, argue and sing.",
    introAr: "الدار البيضاء العاصمة الاقتصادية للمغرب وأكبر مدنه، وكثير من الراديو الخاص في البلاد يبث من هنا. المحطات التالية تبث من الدار البيضاء في المغرب ومرتبة بحسب مستمعي LiveRadio: حوار وأخبار بالدارجة المغربية والفرنسية، وصيغ أغاني نجاح، وشعبي وبوب مغربي، وتلاوة قرآن، وتغطية كروية يفرض فيها الرجاء والوداد ولاءً شديداً. مزيج اللغات على الهواء يعكس الشارع — دارجة وفرنسية وعربية فصحى في الساعة نفسها. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واسمع أكبر مدن المغرب تتكلم وتجادل وتغني." },
  { state: 'Istanbul', en: 'Istanbul', ar: 'إسطنبول', cEn: 'Türkiye', cAr: 'تركيا',
    introEn: "Istanbul sits between Europe and Asia, and its radio dial is just as layered: national Turkish networks, news and talk, Turkish pop and arabesk, rock, and stations serving the city's many communities. The stations below broadcast from Istanbul, in Türkiye, and are ranked by listeners on LiveRadio. Football — Galatasaray, Fenerbahçe and Beşiktaş — dominates sports coverage, while traffic across the Bosphorus bridges is a daily drama reported like weather. The sound is big-city and confident, in Turkish first of all. Press any station to listen live, free in your browser, and cross between continents by ear.",
    introAr: "إسطنبول تقع بين أوروبا وآسيا، ومؤشر راديوها متعدد الطبقات بالقدر نفسه: شبكات تركية وطنية، وأخبار وحوار، وبوب تركي وأرابيسك، وروك، ومحطات تخدم جاليات المدينة الكثيرة. المحطات التالية تبث من إسطنبول في تركيا ومرتبة بحسب مستمعي LiveRadio. كرة القدم — غلطة سراي وفنربخشة وبشكتاش — تهيمن على التغطية الرياضية، بينما مرور جسور البوسفور دراما يومية تُروى كالطقس. الصوت صوت مدينة كبرى واثقة، بالتركية قبل كل شيء. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واعبر بين القارات بأذنك." },
  { state: 'Toronto', en: 'Toronto', ar: 'تورونتو', cEn: 'Canada', cAr: 'كندا',
    introEn: "Toronto is Canada's largest city and its media capital, with radio in English, French and many community languages reflecting one of the most diverse populations in the world. The stations below broadcast from Toronto, in Canada, and are ranked by listeners on LiveRadio: news and talk, pop and hip-hop formats, sports coverage centred on the Maple Leafs, Raptors and Blue Jays, and public radio with a strong local presence. Winter storms, lake-effect snow and highway traffic are regular programme material. Press any station to listen live, free in your browser, and hear Canada's biggest city in several voices.",
    introAr: "تورونتو أكبر مدن كندا وعاصمتها الإعلامية، وراديوها بالإنجليزية والفرنسية ولغات مجتمعية كثيرة يعكس واحداً من أكثر السكان تنوعاً في العالم. المحطات التالية تبث من تورونتو في كندا ومرتبة بحسب مستمعي LiveRadio: أخبار وحوار، وصيغ بوب وهيب هوب، وتغطية رياضية تتمحور حول المابل ليفز والرابتورز والبلو جايز، وإذاعة عمومية بحضور محلي قوي. عواصف الشتاء وثلج البحيرة ومرور الطرق السريعة مادة برامج دائمة. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واسمع أكبر مدن كندا بأصوات عدة." },
  { state: 'Sydney', en: 'Sydney', ar: 'سيدني', cEn: 'Australia', cAr: 'أستراليا',
    introEn: "Sydney radio has an easy confidence: commercial hit-music and talk stations, public broadcasting, and community stations for the harbour city's many languages. The stations below broadcast from Sydney, in Australia, and are ranked by listeners on LiveRadio. Sport looms large — rugby league, cricket in summer, the Swans in the AFL — alongside surf reports, ferry-and-bridge traffic, and weather that can turn a beach day into a storm warning. The accents and humour are unmistakably Australian. Press any station to listen live, free in your browser, remembering that Sydney's morning is many listeners' night.",
    introAr: "لراديو سيدني ثقة هادئة: محطات تجارية لأغاني النجاح والحوار، وبث عمومي، ومحطات مجتمعية للغات مدينة الميناء الكثيرة. المحطات التالية تبث من سيدني في أستراليا ومرتبة بحسب مستمعي LiveRadio. الرياضة حاضرة بقوة — الرغبي ليغ، والكريكت في الصيف، والسوانز في كرة القدم الأسترالية — إلى جانب تقارير الأمواج ومرور العبّارات والجسر وطقس قد يحوّل يوم شاطئ إلى تحذير عاصفة. اللكنات والفكاهة أسترالية لا تخطئها الأذن. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وتذكّر أن صباح سيدني ليلٌ لكثير من المستمعين." },
  { state: 'Melbourne', en: 'Melbourne', ar: 'ملبورن', cEn: 'Australia', cAr: 'أستراليا',
    introEn: "Melbourne prides itself on culture, coffee and Australian rules football, and its radio covers all three with feeling. The stations below broadcast from Melbourne, in Australia, and are ranked by listeners on LiveRadio: talk and news, pop and rock formats, community and public stations with strong arts coverage, and sports radio that treats the AFL season as a civic religion. The city's famously changeable weather — four seasons in a day, locals say — is a running joke and a real programming factor. Press any station to listen live, free in your browser, and compare its mood with Sydney's.",
    introAr: "ملبورن تفتخر بالثقافة والقهوة وكرة القدم الأسترالية، وراديوه يغطي الثلاثة بإحساس. المحطات التالية تبث من ملبورن في أستراليا ومرتبة بحسب مستمعي LiveRadio: حوار وأخبار، وصيغ بوب وروك، ومحطات مجتمعية وعمومية بتغطية فنية قوية، وراديو رياضي يعامل موسم كرة القدم الأسترالية كدين مدني. طقس المدينة المتقلب الشهير — أربعة فصول في يوم واحد كما يقول أهلها — نكتة دائمة وعامل برمجة حقيقي. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وقارن مزاجها بمزاج سيدني." },
  { state: 'Mumbai', en: 'Mumbai', ar: 'مومباي', cEn: 'India', cAr: 'الهند',
    introEn: "Mumbai is India's entertainment capital, and radio here runs on Bollywood: film songs old and new, presenter-led shows in Hindi and English, and Marathi programming for the city's own language. The stations below broadcast from Mumbai, in India, and are ranked by listeners on LiveRadio. Cricket can take over the dial on match days, monsoon rain turns traffic into headline news, and the local trains set the rhythm of the morning shows. It is a fast, warm, very musical sound. Press any station to listen live, free in your browser, and let a Hindi film song carry you through the city.",
    introAr: "مومباي عاصمة الترفيه في الهند، والراديو هنا يعمل ببوليوود: أغاني أفلام قديمة وجديدة، وبرامج يقودها مقدمون بالهندية والإنجليزية، وبرمجة بالماراثية لغة المدينة نفسها. المحطات التالية تبث من مومباي في الهند ومرتبة بحسب مستمعي LiveRadio. الكريكت قد يستولي على المؤشر في أيام المباريات، ومطر المونسون يحوّل المرور إلى خبر رئيسي، والقطارات المحلية تضبط إيقاع برامج الصباح. إنه صوت سريع ودافئ وموسيقي جداً. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، ودع أغنية فيلم هندي تحملك عبر المدينة." },
  { state: 'Delhi', en: 'Delhi', ar: 'دلهي', cEn: 'India', cAr: 'الهند',
    introEn: "Delhi, India's capital, has radio with a political edge: national news and talk in Hindi and English, public broadcasting, and commercial music formats serving a huge metropolitan audience. The stations below broadcast from Delhi and are ranked by listeners on LiveRadio. Parliament, courts and city government supply constant material, while winter fog, summer heat and air quality shape daily life and daily programming. Cricket, Bollywood music and Punjabi pop all compete for the same ears. Press any station to listen live, free in your browser, and hear how the capital argues, celebrates and commutes.",
    introAr: "دلهي، عاصمة الهند، راديوها ذو حدّ سياسي: أخبار وحوار وطني بالهندية والإنجليزية، وبث عمومي، وصيغ موسيقية تجارية تخدم جمهوراً حضرياً ضخماً. المحطات التالية تبث من دلهي ومرتبة بحسب مستمعي LiveRadio. البرلمان والمحاكم وحكومة المدينة توفر مادة دائمة، بينما ضباب الشتاء وحر الصيف وجودة الهواء تشكّل الحياة اليومية والبرمجة اليومية. الكريكت وموسيقى بوليوود والبوب البنجابي كلها تتنافس على الآذان نفسها. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واسمع كيف تجادل العاصمة وتحتفل وتتنقل." },
  { state: 'Tokyo', en: 'Tokyo', ar: 'طوكيو', cEn: 'Japan', cAr: 'اليابان',
    introEn: "Tokyo radio is precise, polite and packed: national NHK services, commercial music stations, talk and news, and specialist programmes for everything from classical music to anime songs. The stations below broadcast from Tokyo, in Japan, and are ranked by listeners on LiveRadio. Train information, earthquake alerts and weather are woven into the day with characteristic care, and baseball — the Yomiuri Giants above all — holds a special place. Much of the output is in Japanese, which makes it excellent listening practice as well as entertainment. Press any station to listen live, free in your browser.",
    introAr: "راديو طوكيو دقيق ومهذب ومزدحم: خدمات NHK الوطنية، ومحطات موسيقية تجارية، وحوار وأخبار، وبرامج متخصصة في كل شيء من الموسيقى الكلاسيكية إلى أغاني الأنمي. المحطات التالية تبث من طوكيو في اليابان ومرتبة بحسب مستمعي LiveRadio. معلومات القطارات وتنبيهات الزلازل والطقس منسوجة في اليوم بعناية مميزة، والبيسبول — يوميوري جاينتس قبل كل شيء — له مكانة خاصة. كثير من البث باليابانية، ما يجعله تدريب استماع ممتازاً وترفيهاً في آن. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Seoul', en: 'Seoul', ar: 'سيول', cEn: 'South Korea', cAr: 'كوريا الجنوبية',
    introEn: "Seoul is the capital of South Korea and the engine of K-pop, and its radio reflects both: national news and talk, music stations where idol groups share airtime with ballads and trot, and English-language services for the city's international residents. The stations below broadcast from Seoul and are ranked by listeners on LiveRadio. Drama soundtracks, chart countdowns and fan culture run through the music formats, while traffic along the Han River and fine-dust reports mark the practical side of the day. Press any station to listen live, free in your browser, and hear where K-pop lives at home.",
    introAr: "سيول عاصمة كوريا الجنوبية ومحرك الكي بوب، وراديوه يعكس الاثنين: أخبار وحوار وطني، ومحطات موسيقية تتقاسم فيها فرق الآيدول الهواء مع البالاد والتروت، وخدمات بالإنجليزية للمقيمين الدوليين في المدينة. المحطات التالية تبث من سيول ومرتبة بحسب مستمعي LiveRadio. موسيقى الدراما التصويرية وعدّادات القوائم وثقافة المعجبين تسري في صيغ الموسيقى، بينما مرور نهر هان وتقارير الغبار الدقيق علامات الجانب العملي من اليوم. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واسمع أين يعيش الكي بوب في بيته." },
  { state: 'Mexico City', en: 'Mexico City', ar: 'مكسيكو سيتي', cEn: 'Mexico', cAr: 'المكسيك',
    introEn: "Mexico City is one of the largest Spanish-speaking cities on earth, and its radio is correspondingly big: news and talk networks, regional Mexican music, pop and rock formats, and sports stations where football — América, Cruz Azul, Pumas — fills the week. The stations below broadcast from Mexico City, in Mexico, and are ranked by listeners on LiveRadio. Traffic, air quality and earthquake alerts are part of the daily service, delivered with a warmth that makes even bad news sound companionable. Press any station to listen live, free in your browser, and practise your Spanish at city speed.",
    introAr: "مكسيكو سيتي من أكبر المدن الناطقة بالإسبانية على الأرض، وراديوه كبير بالقدر نفسه: شبكات أخبار وحوار، وموسيقى مكسيكية إقليمية، وصيغ بوب وروك، ومحطات رياضية تملأ فيها كرة القدم — أمريكا وكروز أزول وبوماس — الأسبوع. المحطات التالية تبث من مكسيكو سيتي في المكسيك ومرتبة بحسب مستمعي LiveRadio. المرور وجودة الهواء وتنبيهات الزلازل جزء من الخدمة اليومية، تُقدَّم بدفء يجعل حتى الأخبار السيئة تبدو رفيقة. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وتدرّب على إسبانيتك بسرعة المدينة." },
  { state: 'Buenos Aires', en: 'Buenos Aires', ar: 'بوينس آيرس', cEn: 'Argentina', cAr: 'الأرجنتين',
    introEn: "Buenos Aires radio talks a lot, in the best sense: the Argentine capital loves argument, humour and football, and its stations deliver all three around the clock. The list below gathers stations broadcasting from Buenos Aires, in Argentina, ranked by listeners on LiveRadio — news and talk with strong personalities, rock nacional, pop and cumbia formats, tango for those who want the city's classic sound, and sports coverage split between Boca Juniors and River Plate. The Spanish here has its own music, full of lunfardo slang. Press any station to listen live, free in your browser.",
    introAr: "راديو بوينس آيرس يتكلم كثيراً، بأفضل المعاني: العاصمة الأرجنتينية تحب الجدل والفكاهة وكرة القدم، ومحطاتها تقدم الثلاثة على مدار الساعة. القائمة التالية تجمع محطات تبث من بوينس آيرس في الأرجنتين، مرتبة بحسب مستمعي LiveRadio — أخبار وحوار بشخصيات قوية، وروك وطني، وصيغ بوب وكومبيا، وتانغو لمن يريد صوت المدينة الكلاسيكي، وتغطية رياضية منقسمة بين بوكا جونيورز وريفر بليت. للإسبانية هنا موسيقاها الخاصة، مليئة بعامية اللونفاردو. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'São Paulo', en: 'São Paulo', ar: 'ساو باولو', cEn: 'Brazil', cAr: 'البرازيل',
    introEn: "São Paulo is Brazil's economic engine and one of the biggest cities in the Americas, with radio to match: news and talk in Portuguese, sertanejo and Brazilian pop formats, rock, gospel, and football coverage where Corinthians, Palmeiras and São Paulo FC command enormous audiences. The stations below broadcast from São Paulo, in Brazil, and are ranked by listeners on LiveRadio. Traffic is legendary and reported like a sport of its own, and the city's Japanese, Italian, Lebanese and many other communities add their own programming. Press any station to listen live, free in your browser, and hear Brazil at work.",
    introAr: "ساو باولو محرك البرازيل الاقتصادي ومن أكبر مدن الأمريكتين، وراديوها على قدرها: أخبار وحوار بالبرتغالية، وصيغ سرتانيجو وبوب برازيلي، وروك، وغوسبل، وتغطية كروية يفرض فيها كورينثيانز وبالميراس وساو باولو جماهير ضخمة. المحطات التالية تبث من ساو باولو في البرازيل ومرتبة بحسب مستمعي LiveRadio. المرور أسطوري ويُروى كرياضة قائمة بذاتها، وجاليات المدينة اليابانية والإيطالية واللبنانية وكثير غيرها تضيف برمجتها الخاصة. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واسمع البرازيل وهي تعمل." },
  { state: 'Amsterdam', en: 'Amsterdam', ar: 'أمستردام', cEn: 'the Netherlands', cAr: 'هولندا',
    introEn: "Amsterdam is the Netherlands' capital and a natural radio city: national public stations, commercial pop and dance formats — Dutch DJs are a global export — and talk programmes with a typically direct Dutch style. The stations below broadcast from Amsterdam and are ranked by listeners on LiveRadio. Cycling weather, canal-side festivals and Ajax football all find airtime, and much of the music output needs no Dutch at all, which makes these stations easy listening from anywhere. Presenters switch to English names and terms without blinking. Press any station to listen live, free in your browser.",
    introAr: "أمستردام عاصمة هولندا ومدينة راديو بطبيعتها: محطات عمومية وطنية، وصيغ بوب ورقص تجارية — منسقو الأغاني الهولنديون صادرات عالمية — وبرامج حوار بالأسلوب الهولندي المباشر المعهود. المحطات التالية تبث من أمستردام ومرتبة بحسب مستمعي LiveRadio. طقس ركوب الدراجات ومهرجانات القنوات وكرة قدم أياكس كلها تجد وقتاً على الهواء، وكثير من البث الموسيقي لا يحتاج هولندية أصلاً، ما يجعل هذه المحطات سهلة الاستماع من أي مكان. المقدمون يبدّلون إلى أسماء ومصطلحات إنجليزية دون تردد. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Vienna', en: 'Vienna', ar: 'فيينا', cEn: 'Austria', cAr: 'النمسا',
    introEn: "Vienna is a city where classical music is not a niche but part of the furniture, and its radio reflects that: public stations with serious culture and news, classical programming of a high standard, and commercial pop and oldies formats for the rest of the day. The stations below broadcast from Vienna, in Austria, and are ranked by listeners on LiveRadio. The waltz, the opera house and the coffee house all get mentioned without irony, alongside Danube weather and football from Rapid and Austria Wien. German here has a softer, Viennese edge. Press any station to listen live, free in your browser.",
    introAr: "فيينا مدينة الموسيقى الكلاسيكية فيها ليست تخصصاً ضيقاً بل جزء من الأثاث، وراديوه يعكس ذلك: محطات عمومية بثقافة وأخبار جادة، وبرمجة كلاسيكية بمستوى عالٍ، وصيغ بوب وأغاني قديمة تجارية لبقية اليوم. المحطات التالية تبث من فيينا في النمسا ومرتبة بحسب مستمعي LiveRadio. الفالس ودار الأوبرا والمقهى كلها تُذكر دون سخرية، إلى جانب طقس الدانوب وكرة قدم رابيد وأوستريا فيينا. للألمانية هنا حافة فييناوية أنعم. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Warsaw', en: 'Warsaw', ar: 'وارسو', cEn: 'Poland', cAr: 'بولندا',
    introEn: "Warsaw, Poland's capital, rebuilt itself after the war and now runs one of Central Europe's busiest media scenes. The stations below broadcast from Warsaw and are ranked by listeners on LiveRadio: national news and talk in Polish, pop and rock formats, dance stations, and sports coverage with Legia Warszawa at its centre. Politics, business and the Vistula river weather share the schedule with Polish music that rarely travels abroad, which makes listening here a small act of discovery. Press any station to listen live, free in your browser, and hear a capital that sounds younger than its history.",
    introAr: "وارسو، عاصمة بولندا، أعادت بناء نفسها بعد الحرب وتدير الآن واحداً من أنشط مشاهد الإعلام في أوروبا الوسطى. المحطات التالية تبث من وارسو ومرتبة بحسب مستمعي LiveRadio: أخبار وحوار وطني بالبولندية، وصيغ بوب وروك، ومحطات رقص، وتغطية رياضية في مركزها ليغيا وارسو. السياسة والأعمال وطقس نهر فيستولا تتقاسم الجدول مع موسيقى بولندية نادراً ما تسافر إلى الخارج، ما يجعل الاستماع هنا فعل اكتشاف صغيراً. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واسمع عاصمة تبدو أصغر من تاريخها." },
  { state: 'Athens', en: 'Athens', ar: 'أثينا', cEn: 'Greece', cAr: 'اليونان',
    introEn: "Athens radio carries Greek music in all its forms — laïkó classics, modern Greek pop, rembetiko for the traditionalists — alongside news, talk and football coverage where Olympiacos, Panathinaikos and AEK divide loyalties. The stations below broadcast from Athens, in Greece, and are ranked by listeners on LiveRadio. Summer heat, ferry schedules to the islands and the light over the Acropolis are part of the local texture, and Greek presenters have a warmth that comes through even if you do not speak the language. Press any station to listen live, free in your browser, and let the bouzouki do the rest.",
    introAr: "راديو أثينا يحمل الموسيقى اليونانية بكل أشكالها — كلاسيكيات اللايكو، والبوب اليوناني الحديث، والريمبيتيكو للتقليديين — إلى جانب الأخبار والحوار والتغطية الكروية حيث يقسم أولمبياكوس وباناثينايكوس وآيك الولاءات. المحطات التالية تبث من أثينا في اليونان ومرتبة بحسب مستمعي LiveRadio. حر الصيف ومواعيد العبّارات إلى الجزر والضوء فوق الأكروبوليس جزء من النسيج المحلي، وللمقدمين اليونانيين دفء يصل حتى لو لم تتكلم اللغة. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، ودع البوزوكي يكمل الباقي." },
  { state: 'Lisbon', en: 'Lisbon', ar: 'لشبونة', cEn: 'Portugal', cAr: 'البرتغال',
    introEn: "Lisbon radio moves at the pace of a city built on hills and light: Portuguese news and talk, pop and fado — the melancholic song form that is the city's signature — plus dance and hit-music formats. The stations below broadcast from Lisbon, in Portugal, and are ranked by listeners on LiveRadio. Football talk centres on Benfica, Sporting and Porto's visits south, while Atlantic weather and tram traffic mark the practical hours. European Portuguese has a softer, more closed sound than the Brazilian variety, and radio is the best place to hear it. Press any station to listen live, free in your browser.",
    introAr: "راديو لشبونة يتحرك بإيقاع مدينة مبنية على التلال والضوء: أخبار وحوار بالبرتغالية، وبوب وفادو — شكل الأغنية الحزين الذي هو توقيع المدينة — إضافة إلى صيغ رقص وأغاني نجاح. المحطات التالية تبث من لشبونة في البرتغال ومرتبة بحسب مستمعي LiveRadio. الحديث الكروي يتمحور حول بنفيكا وسبورتينغ وزيارات بورتو جنوباً، بينما طقس الأطلسي ومرور الترام يعلّمان الساعات العملية. للبرتغالية الأوروبية صوت أنعم وأكثر انغلاقاً من البرازيلية، والراديو أفضل مكان لسماعها. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Dublin', en: 'Dublin', ar: 'دبلن', cEn: 'Ireland', cAr: 'أيرلندا',
    introEn: "Dublin radio is talkative in the way the city is famous for: strong public broadcasting, commercial music stations, and phone-ins where callers are treated as co-presenters. The stations below broadcast from Dublin, in Ireland, and are ranked by listeners on LiveRadio. News, sport — Gaelic games and rugby alongside football — traditional Irish music and modern pop all share the dial, and the humour is dry, quick and self-deprecating. English here comes with a Dublin accent that softens everything. Press any station to listen live, free in your browser, and stay for the conversation.",
    introAr: "راديو دبلن ثرثار كما تشتهر المدينة: بث عمومي قوي، ومحطات موسيقية تجارية، واتصالات مستمعين يُعامل فيها المتصلون كمقدمين مشاركين. المحطات التالية تبث من دبلن في أيرلندا ومرتبة بحسب مستمعي LiveRadio. الأخبار والرياضة — الألعاب الغيلية والرغبي إلى جانب كرة القدم — والموسيقى الأيرلندية التقليدية والبوب الحديث كلها تتقاسم المؤشر، والفكاهة جافة وسريعة وساخرة من الذات. الإنجليزية هنا بلكنة دبلنية تلطّف كل شيء. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، وابقَ من أجل الحديث." },
  { state: 'Stockholm', en: 'Stockholm', ar: 'ستوكهولم', cEn: 'Sweden', cAr: 'السويد',
    introEn: "Stockholm is Sweden's capital and a pop-music factory — Swedish songwriters shape global charts — so its radio mixes excellent pop production with calm, well-made public broadcasting. The stations below broadcast from Stockholm and are ranked by listeners on LiveRadio: news and talk in Swedish, hit-music and dance formats, rock, and sports coverage where ice hockey shares the winter with football. Long summer light and long winter dark shape the schedules and the mood. Much of the music needs no Swedish, and presenters are comfortable in English terms. Press any station to listen live, free in your browser.",
    introAr: "ستوكهولم عاصمة السويد ومصنع موسيقى بوب — كتّاب الأغاني السويديون يشكّلون القوائم العالمية — فراديوه يمزج إنتاج بوب ممتازاً ببث عمومي هادئ جيد الصنع. المحطات التالية تبث من ستوكهولم ومرتبة بحسب مستمعي LiveRadio: أخبار وحوار بالسويدية، وصيغ أغاني نجاح ورقص، وروك، وتغطية رياضية يتقاسم فيها هوكي الجليد الشتاء مع كرة القدم. ضوء الصيف الطويل وظلام الشتاء الطويل يشكّلان الجداول والمزاج. كثير من الموسيقى لا يحتاج سويدية، والمقدمون مرتاحون مع المصطلحات الإنجليزية. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." },
  { state: 'Copenhagen', en: 'Copenhagen', ar: 'كوبنهاغن', cEn: 'Denmark', cAr: 'الدنمارك',
    introEn: "Copenhagen radio sounds like the city looks: orderly, design-conscious and quietly cheerful. The stations below broadcast from Copenhagen, in Denmark, and are ranked by listeners on LiveRadio — public news and talk in Danish, pop and dance formats, rock, and sports coverage. Cycling is the city's transport and its radio reports the weather for riders the way other cities report traffic. Danish is famously hard to pronounce and pleasant to hear, and the music formats travel well without it. Press any station to listen live, free in your browser, and borrow a little Scandinavian calm.",
    introAr: "راديو كوبنهاغن يبدو كما تبدو المدينة: منظم وواعٍ بالتصميم ومبتهج بهدوء. المحطات التالية تبث من كوبنهاغن في الدنمارك ومرتبة بحسب مستمعي LiveRadio — أخبار وحوار عمومي بالدنماركية، وصيغ بوب ورقص، وروك، وتغطية رياضية. الدراجات وسيلة نقل المدينة وراديوه يروي الطقس للراكبين كما تروي مدن أخرى المرور. الدنماركية صعبة النطق شهيرة ولطيفة السماع، وصيغ الموسيقى تسافر جيداً دونها. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، واستعر قليلاً من الهدوء الإسكندنافي." },
  { state: 'Brussels', en: 'Brussels', ar: 'بروكسل', cEn: 'Belgium', cAr: 'بلجيكا',
    introEn: "Brussels is the capital of Belgium and of the European Union, and its radio is bilingual by necessity: French-language and Dutch-language stations side by side, plus services for the international community that works in the EU institutions. The stations below broadcast from Brussels and are ranked by listeners on LiveRadio — news and talk with a European accent, pop and dance formats, and football coverage. Listening here is a small lesson in how Belgium works, two languages sharing one dial without much fuss. Press any station to listen live, free in your browser, in French, Dutch or mostly music.",
    introAr: "بروكسل عاصمة بلجيكا والاتحاد الأوروبي، وراديوه ثنائي اللغة بالضرورة: محطات بالفرنسية وأخرى بالهولندية جنباً إلى جنب، إضافة إلى خدمات للجالية الدولية العاملة في مؤسسات الاتحاد. المحطات التالية تبث من بروكسل ومرتبة بحسب مستمعي LiveRadio — أخبار وحوار بلكنة أوروبية، وصيغ بوب ورقص، وتغطية كروية. الاستماع هنا درس صغير في كيف تعمل بلجيكا، لغتان تتقاسمان مؤشراً واحداً دون ضجيج كبير. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك، بالفرنسية أو الهولندية أو بالموسيقى غالباً." },
  { state: 'Zurich', en: 'Zurich', ar: 'زيورخ', cEn: 'Switzerland', cAr: 'سويسرا',
    introEn: "Zurich is Switzerland's largest city and financial centre, and its radio is polished and multilingual in outlook: German-language news, talk and music formats, with the country's other languages never far away. The stations below broadcast from Zurich, in Switzerland, and are ranked by listeners on LiveRadio. Banking and business news sit next to pop, rock and oldies, lake and mountain weather shapes weekend programming, and Swiss German dialect gives local presenters a sound all their own. It is a calm, precise listen. Press any station to listen live, free in your browser.",
    introAr: "زيورخ أكبر مدن سويسرا ومركزها المالي، وراديوه مصقول ومتعدد اللغات في نظرته: أخبار وحوار وصيغ موسيقية بالألمانية، ولغات البلاد الأخرى ليست بعيدة أبداً. المحطات التالية تبث من زيورخ في سويسرا ومرتبة بحسب مستمعي LiveRadio. أخبار البنوك والأعمال تجلس إلى جانب البوب والروك والأغاني القديمة، وطقس البحيرة والجبال يشكّل برمجة عطلة الأسبوع، واللهجة الألمانية السويسرية تمنح المقدمين المحليين صوتاً خاصاً بهم. إنه استماع هادئ ودقيق. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك." }
];

function shortName(n) {
  n = (n || '').trim();
  if (n.length <= 44) return n;
  const cut = n.slice(0, 44);
  const sp = cut.lastIndexOf(' ');
  return (sp > 18 ? cut.slice(0, sp) : cut) + '…';
}
const ST_PALETTE = ['#0f766e', '#1d4ed8', '#b45309', '#be123c', '#6d28d9', '#15803d', '#0e7490', '#a21caf'];
function stColor(nm) { let h = 0; const t = String(nm || '?'); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return ST_PALETTE[h % ST_PALETTE.length]; }
let COUNTRY_SLUGS = null;
function countrySlugOk(slug) {
  if (!slug) return false;
  if (!COUNTRY_SLUGS) {
    COUNTRY_SLUGS = new Set();
    try { JSON.parse(fs.readFileSync(path.join(__dirname, 'countries-index.json'), 'utf8')).forEach(c => { if (c.slug) COUNTRY_SLUGS.add(c.slug); }); } catch (e) {}
  }
  return !COUNTRY_SLUGS.size || COUNTRY_SLUGS.has(slug);
}
function landingRow(s, i, pool) {
  const cslug = slugify(s.country || '');
  const target = pool && pool.has(s.stationuuid) ? '../stations/' + stationFile(s)
    : (countrySlugOk(cslug) ? '../countries/' + cslug + '.html' : '../stations.html');
  const ic = '<span class="sic"><span class="fb" style="background:' + stColor(s.name) + ';color:#fff">' + esc((s.name || '?').trim().charAt(0).toUpperCase()) + '</span>' +
    (s.favicon && s.favicon.startsWith('https') ? '<img loading="lazy" src="' + esc(s.favicon) + '" alt="" onerror="this.remove()">' : '') + '</span>';
  return '<a class="sim" href="' + target + '" title="' + esc(s.name) + '"><span class="rk">' + (i + 1) + '</span>' + ic + '<span class="snm">' + esc(shortName(s.name)) +
    '<span class="sm">' + flagEmoji(s.countrycode) + ' ' + esc(s.country || '') + '</span></span></a>';
}

async function writeLandingPages(root, pool) {
  const urls = [];
  try {
    const tpl = fs.readFileSync(path.join(root, 'landing-template.html'), 'utf8');
    const { bu, bh } = blockedSets();
    const today = new Date().toISOString().split('T')[0];
    const tk = tickerData();

    const gdir = path.join(root, 'genres');
    if (!fs.existsSync(gdir)) fs.mkdirSync(gdir);
    /* جلب أولاً ثم توليد: الروابط المتقاطعة لا تشير إلا لصفحات ستوجد فعلاً
       (مدن/أنواع سقطت تحت عتبة 12 كانت تُربط وتعيد 404 — فحص AdSense 2026-12-24) */
    const gData = [];
    for (const g of GENRES) {
      const raw = await rbFetch('/json/stations/bytag/' + encodeURIComponent(g.tag) + '?order=clickcount&reverse=true&limit=40&hidebroken=true');
      const top = cleanPool(raw, bu, bh).slice(0, 36);
      if (top.length >= 12) gData.push({ g, top });
    }
    const gOk = gData.map(x => x.g);
    for (const { g, top } of gData) {
      const file = g.tag + '.html';
      const cross = '<div class="sec"><h2 data-en="More genres" data-ar="أنواع أخرى">More genres</h2><div class="simgrid">' +
        gOk.filter(x => x.tag !== g.tag).slice(0, 8).map(x =>
          '<a class="sim" href="' + x.tag + '.html" data-en="' + esc(x.en) + '" data-ar="' + esc(x.ar) + '">' + esc(x.en) + '</a>').join('') + '</div></div>';
      let html = tpl
        .replace(/\{\{jsonld\}\}/g, '')
        .replace(/\{\{titleEn\}\}/g, esc(g.en + ' Radio Stations — Listen Live Online'))
        .replace(/\{\{titleAr\}\}/g, esc('محطات راديو ' + g.ar + ' — استمع مباشرة أونلاين'))
        .replace(/\{\{metaDesc\}\}/g, esc('Listen to the best ' + g.en.toLowerCase() + ' radio stations live online, free in your browser. Top ' + g.en.toLowerCase() + ' stations from around the world, ranked by listeners.'))
        .replace(/\{\{keywords\}\}/g, esc(g.en.toLowerCase() + ' radio, ' + g.en.toLowerCase() + ' radio stations, listen ' + g.en.toLowerCase() + ' radio online, راديو ' + g.ar))
        .replace(/\{\{dir\}\}/g, 'genres')
        .replace(/\{\{file\}\}/g, file)
        .replace(/\{\{mode\}\}/g, 'tag')
        .replace(/\{\{key\}\}/g, g.tag)
        .replace(/\{\{crumbEn\}\}/g, 'Genres')
        .replace(/\{\{crumbAr\}\}/g, 'الأنواع')
        .replace(/\{\{introEn\}\}/g, () => esc(g.introEn || ('The most listened-to ' + g.en.toLowerCase() + ' radio stations in the world right now, ranked by listeners on LiveRadio. Press any station to listen live — free, in your browser, with no app to install. The list refreshes with every site update.')))
        .replace(/\{\{introAr\}\}/g, () => esc(g.introAr || ('أكثر محطات راديو ' + g.ar + ' استماعاً في العالم الآن، مرتبة بحسب مستمعي LiveRadio. اضغط أي محطة للاستماع المباشر — مجاناً من متصفحك وبلا أي تطبيق. تُحدَّث القائمة مع كل تحديث للموقع.')))
        .replace(/\{\{rows\}\}/g, () => top.map((s, i) => landingRow(s, i, pool)).join(''))
        .replace(/\{\{crosslinks\}\}/g, () => cross);
      html = putTicker(html, tk.global);
      fs.writeFileSync(path.join(gdir, file), html);
      urls.push({ loc: 'https://worldliveradio.com/genres/' + file, pr: '0.6' });
    }
    for (const f of fs.readdirSync(gdir)) if (f.endsWith('.html') && !gOk.some(g => g.tag + '.html' === f)) fs.unlinkSync(path.join(gdir, f));
    console.log('genres: ' + gOk.length + ' صفحة');

    const cdir = path.join(root, 'cities');
    if (!fs.existsSync(cdir)) fs.mkdirSync(cdir);
    const cData = [];
    for (const c of CITIES) {
      const raw = await rbFetch('/json/stations/search?state=' + encodeURIComponent(c.state) + '&order=clickcount&reverse=true&limit=40&hidebroken=true');
      const top = cleanPool(raw, bu, bh).filter(s => (s.state || '').trim().toLowerCase() === c.state.toLowerCase()).slice(0, 36);
      if (top.length >= 12) cData.push({ c, top });
    }
    const cOk = cData.map(x => x.c);
    for (const { c, top } of cData) {
      const file = stationFile({ name: c.en, stationuuid: 'city0000' }).replace(/-city0000\.html$/, '.html');
      const cross = '<div class="sec"><h2 data-en="More cities" data-ar="مدن أخرى">More cities</h2><div class="simgrid">' +
        cOk.filter(x => x.state !== c.state).slice(0, 8).map(x => {
          const f2 = stationFile({ name: x.en, stationuuid: 'city0000' }).replace(/-city0000\.html$/, '.html');
          return '<a class="sim" href="' + f2 + '" data-en="' + esc(x.en) + '" data-ar="' + esc(x.ar) + '">' + esc(x.en) + '</a>';
        }).join('') + '</div></div>';
      let html = tpl
        .replace(/\{\{jsonld\}\}/g, '')
        .replace(/\{\{titleEn\}\}/g, esc(c.en + ' Radio Stations — Listen Live Online'))
        .replace(/\{\{titleAr\}\}/g, esc('محطات راديو ' + c.ar + ' — استمع مباشرة أونلاين'))
        .replace(/\{\{metaDesc\}\}/g, esc('Listen to radio stations from ' + c.en + ', ' + c.cEn + ' live online, free in your browser. The top ' + c.en + ' stations ranked by listeners.'))
        .replace(/\{\{keywords\}\}/g, esc(c.en.toLowerCase() + ' radio, radio stations in ' + c.en.toLowerCase() + ', listen ' + c.en.toLowerCase() + ' radio online, راديو ' + c.ar))
        .replace(/\{\{dir\}\}/g, 'cities')
        .replace(/\{\{file\}\}/g, file)
        .replace(/\{\{mode\}\}/g, 'state')
        .replace(/\{\{key\}\}/g, c.state)
        .replace(/\{\{crumbEn\}\}/g, 'Cities')
        .replace(/\{\{crumbAr\}\}/g, 'المدن')
        .replace(/\{\{introEn\}\}/g, () => esc(c.introEn || ('Radio stations broadcasting from ' + c.en + ', ' + c.cEn + ' — the most listened-to first. Press any station to listen live, free in your browser. The list refreshes with every site update.')))
        .replace(/\{\{introAr\}\}/g, () => esc(c.introAr || ('محطات إذاعية تبث من ' + c.ar + '، ' + c.cAr + ' — الأكثر استماعاً أولاً. اضغط أي محطة للاستماع المباشر مجاناً من متصفحك. تُحدَّث القائمة مع كل تحديث للموقع.')))
        .replace(/\{\{rows\}\}/g, () => top.map((s, i) => landingRow(s, i, pool)).join(''))
        .replace(/\{\{crosslinks\}\}/g, () => cross);
      html = putTicker(html, tk.global);
      fs.writeFileSync(path.join(cdir, file), html);
      urls.push({ loc: 'https://worldliveradio.com/cities/' + file, pr: '0.6' });
    }
    for (const f of fs.readdirSync(cdir)) if (f.endsWith('.html') && !cOk.some(c => stationFile({ name: c.en, stationuuid: 'city0000' }).replace(/-city0000\.html$/, '.html') === f)) fs.unlinkSync(path.join(cdir, f));
    console.log('cities: ' + cOk.length + ' صفحة');
    /* صفحات المحطات تُولَّد قبل صفحات الهبوط، فتقرأ هذه القائمة من البناء السابق
       حتى لا تربط مدينة/نوعاً سقط تحت العتبة (رابط 404) */
    fs.writeFileSync(path.join(root, 'landing-live.json'),
      JSON.stringify({ genres: gOk.map(g => g.tag), cities: cOk.map(c => c.state) }, null, 1) + '\n');
  } catch (e) { console.log('landings: تعذّر التوليد — ' + e.message); }
  return urls;
}

/* أسئلة شائعة لصفحات الدول + بياناتها المنظمة */
function countryFaq(en, ar) {
  const qa = [
    { q: 'How can I listen to radio stations from ' + en + ' online?',
      qAr: 'كيف أستمع إلى إذاعات ' + ar + ' عبر الإنترنت؟',
      a: 'Pick any station from the list on this page and press play — it streams live in your browser, free, with no app and no account. We only list stations whose streams can actually play inside a secure page.',
      aAr: 'اختر أي محطة من القائمة في هذه الصفحة واضغط زر التشغيل — تعمل مباشرة في متصفحك مجاناً، بلا تطبيق وبلا حساب. ولا نعرض إلا المحطات التي يمكن تشغيل بثّها فعلاً داخل صفحة آمنة.' },
    { q: 'Is listening to ' + en + ' radio on LiveRadio free?',
      qAr: 'هل الاستماع إلى إذاعات ' + ar + ' على LiveRadio مجاني؟',
      a: 'Yes. Every station here is free to listen to, for as long as you like, and you never need to sign up.',
      aAr: 'نعم. كل محطة هنا مجانية للاستماع بلا أي حدّ، ولن تحتاج إلى التسجيل أبداً.' },
    { q: 'What kinds of stations broadcast from ' + en + '?',
      qAr: 'ما أنواع المحطات التي تبث من ' + ar + '؟',
      a: 'News, music, sport, talk and religious stations — use the category buttons on this page to filter the list, or search by station name.',
      aAr: 'محطات أخبار وموسيقى ورياضة وحوار وبرامج دينية — استخدم أزرار التصنيفات في هذه الصفحة لتصفية القائمة، أو ابحث باسم المحطة.' },
    { q: 'Can I listen to ' + en + ' radio on my phone?',
      qAr: 'هل يمكنني الاستماع إلى إذاعات ' + ar + ' على هاتفي؟',
      a: 'Yes — LiveRadio works in any modern mobile browser, and you can add it to your home screen so it opens like an app.',
      aAr: 'نعم — يعمل LiveRadio في أي متصفح هاتف حديث، ويمكنك إضافته إلى شاشتك الرئيسية ليفتح كأنه تطبيق.' }
  ];
  return qa.map(x =>
    '<div class="qa"><h3 data-en="' + esc(x.q) + '" data-ar="' + esc(x.qAr) + '">' + esc(x.q) + '</h3>' +
    '<p data-en="' + esc(x.a) + '" data-ar="' + esc(x.aAr) + '">' + esc(x.a) + '</p></div>').join('');
}

function countryFaqLd(en) {
  const items = [
    ['How can I listen to radio stations from ' + en + ' online?', 'Pick any station from the list on this page and press play — it streams live in your browser, free, with no app and no account. We only list stations whose streams can actually play inside a secure page.'],
    ['Is listening to ' + en + ' radio on LiveRadio free?', 'Yes. Every station here is free to listen to, for as long as you like, and you never need to sign up.'],
    ['What kinds of stations broadcast from ' + en + '?', 'News, music, sport, talk and religious stations — use the category buttons on this page to filter the list, or search by station name.'],
    ['Can I listen to ' + en + ' radio on my phone?', 'Yes — LiveRadio works in any modern mobile browser, and you can add it to your home screen so it opens like an app.']
  ];
  const ld = { '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
  return '<script type="application/ld+json">' + JSON.stringify(ld).replace(/</g, '\\u003c') + '</script>';
}

/* النسخ العربية المستقلة للمقالات /ar/articles/: تحويل آلي من ملف المقال الإنجليزي —
   عنوان ووصف عربيان من articles.json، canonical وبيانات منظمة للرابط العربي، hreflang
   متبادل (نضيفه أيضاً لملف الإنجليزية)، علم __AR ليبدأ بالعربية، ومسارات أعمق بمستوى. */
function writeArabicArticles(root) {
  const urls = [];
  try {
    const arts = JSON.parse(fs.readFileSync(path.join(root, 'articles.json'), 'utf8'));
    const dir = path.join(root, 'ar', 'articles');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const keep = new Set();
    for (const a of arts) {
      const srcPath = path.join(root, 'articles', a.slug + '.html');
      if (!fs.existsSync(srcPath)) continue;
      const enUrl = 'https://worldliveradio.com/articles/' + a.slug + '.html';
      const arUrl = 'https://worldliveradio.com/ar/articles/' + a.slug + '.html';
      const trio = '\n<link rel="alternate" hreflang="en" href="' + enUrl + '">\n<link rel="alternate" hreflang="ar" href="' + arUrl + '">\n<link rel="alternate" hreflang="x-default" href="' + enUrl + '">';
      let en = fs.readFileSync(srcPath, 'utf8');
      /* زر الرجوع: رابط ثابت بلا history.back إطلاقاً (إصلاح 2026-12-04): الزائر القادم من
         غوغل أو عبر صفحة تحويل يجب أن يبقى داخل الموقع؛ الهيكل يضيف زره الخاص داخل الموقع */
      if (en.includes('history.back()')) {
        en = en.replace(/ onclick="if\(window\.history\.length>1\)\{history\.back\(\);return false;\}"/g, '')
               .replace(/ onclick="if\(document\.referrer[^"]*"/g, '');
        fs.writeFileSync(srcPath, en);
      }
      if (!en.includes('hreflang="ar"')) {
        const en2 = en.replace(/(<link rel="canonical" href="[^"]*">)/, '$1' + trio);
        if (en2 !== en) { fs.writeFileSync(srcPath, en2); en = en2; }
      }
      /* تطبيع ثلاثية hreflang في النسخة الإنجليزية نفسها إن كانت روابطها خاطئة،
         حتى يكون التبادل مع النسخة العربية صحيحاً في الاتجاهين */
      const fixTrio = h => h
        .replace(/(<link rel="alternate" hreflang="en" href=")[^"]*(")/, '$1' + enUrl + '$2')
        .replace(/(<link rel="alternate" hreflang="ar" href=")[^"]*(")/, '$1' + arUrl + '$2')
        .replace(/(<link rel="alternate" hreflang="x-default" href=")[^"]*(")/, '$1' + enUrl + '$2');
      const enFixed = fixTrio(en);
      if (enFixed !== en) { fs.writeFileSync(srcPath, enFixed); en = enFixed; }
      const tAr = (a.title && a.title.ar) || '', dAr = (a.desc && a.desc.ar) || '';
      /* split(enUrl).join(arUrl) أدناه يحوّل canonical وog والبيانات المنظمة للرابط
         العربي، لكنه يحوّل ثلاثية hreflang أيضاً فتصير كلها للعربي ويتجاهل جوجل
         العنقود كله (خلل 2026-12-24) — fixTrio يعيدها: en→الإنجليزي، ar→العربي،
         x-default→الإنجليزي، مطابقة لما في الصفحة الإنجليزية. */
      const h = fixTrio(en
        .replace('<html lang="en" dir="ltr">', '<html lang="ar" dir="rtl">')
        .replace(/<title>[\s\S]*?<\/title>/, '<title>' + esc(tAr) + ' | LiveRadio</title>')
        .replace(/(<meta name="description" content=")[^"]*(")/, (m, p1, p2) => p1 + esc(dAr) + p2)
        .replace(/(<meta property="og:title" content=")[^"]*(")/, (m, p1, p2) => p1 + esc(tAr) + p2)
        .replace(/(<meta property="og:description" content=")[^"]*(")/, (m, p1, p2) => p1 + esc(dAr) + p2)
        .split(enUrl).join(arUrl)
        .replace('</head>', '<script>window.__AR=1;</script></head>')
        .replace("if(s==='ar'||s==='en')return s;", "if(s==='ar'||s==='en')return s;\n  if(window.__AR)return 'ar';")
        .replace(/(["'])\.\.\//g, '$1../../'));
      fs.writeFileSync(path.join(dir, a.slug + '.html'), h);
      keep.add(a.slug + '.html');
      urls.push({ loc: arUrl, mod: a.date || undefined, pr: '0.6' });
    }
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.html') && !keep.has(f)) fs.unlinkSync(path.join(dir, f));
    console.log('ar/articles: ' + urls.length + ' مقالاً عربياً');
  } catch (e) { console.log('ar/articles: تعذّر — ' + e.message); }
  return urls;
}

/* الرئيسية وصفحة المقالات: الشريط العام */
function tickerRootPages() {
  for (const f of ['index.html', 'articles.html']) {
    const fp = path.join(ROOT_DIR, f);
    if (!fs.existsSync(fp)) continue;
    const h = fs.readFileSync(fp, 'utf8');
    const nh = putTicker(h, tickerData().global);
    if (nh !== h) { fs.writeFileSync(fp, nh); console.log(f + ': ticker ' + tickerData().global.length); }
  }
}

/* أكبر صورة في صفحة المقالات (أول بطاقة في «أحدث المقالات» و«اختيار المحرّر») تظهر بعد تحميل البيانات بالجافاسكربت،
   فلا يكتشفها المتصفح إلا متأخراً. نكتب رابطها في رأس الصفحة ليبدأ تحميلها فوراً. */
function preloadArticlesPage() {
  const f = path.join(ROOT_DIR, 'articles.html');
  if (!fs.existsSync(f)) return;
  let arts = [], cfg = {};
  try { arts = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'articles.json'), 'utf8')); } catch (e) { return; }
  try { cfg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'site.json'), 'utf8')); } catch (e) {}
  /* الصورة الموجودة فعلاً في المستودع: المصغّرة إن وُجدت، وإلا الكبيرة. رابط لصورة غير موجودة يهدر طلباً */
  const here = u => u && (/^https?:/.test(u) || fs.existsSync(path.join(ROOT_DIR, String(u).replace(/^(\.\/|\/)+/, ''))));
  const img = a => a && ([a.thumb, a.hero].find(here) || '');
  const latest = arts.slice().sort((x, y) => (y.date || '').localeCompare(x.date || ''))[0];
  const pick = (cfg.picks || []).map(s => arts.find(a => a.slug === s)).find(Boolean) || latest;
  const urls = [...new Set([img(latest), img(pick)].filter(Boolean))]
    .map(u => /^https?:/.test(u) ? u : '/' + u.replace(/^(\.\/|\/)+/, ''));
  const tags = '<!--lcp:start-->' + urls.map(u => `<link rel="preload" as="image" href="${u}" fetchpriority="high">`).join('') + '<!--lcp:end-->';
  let h = fs.readFileSync(f, 'utf8');
  const nh = h.includes('<!--lcp:start-->') ? h.replace(/<!--lcp:start-->[\s\S]*?<!--lcp:end-->/, tags) : h.replace('</head>', tags + '\n</head>');
  if (nh !== h) { fs.writeFileSync(f, nh); console.log('articles.html: preload ' + urls.length + ' image(s)'); }
}

/* ===== روابط داخلية ثابتة في HTML (مرحلة الفهرسة 2، 2026-12-24) =====
   شبكات المحطات والدول والمقالات تُبنى بالجافاسكربت، فلا يجد الزاحف في HTML
   أي رابط لصفحة محطة أو دولة أو مقال — آلاف الصفحات «مكتشفة» بلا زحف.
   الحل: خبز روابط حقيقية في HTML نفسه عند كل بناء. */

/* صفحات الدول ← صفحات محطاتها: تُحقن بعد توليد صفحات المحطات حتى لا نشير
   إلا لصفحات موجودة فعلاً في هذا البناء (لا تحويلات ولا 404). القالب يحمل
   العلامة <!--station-links--> وتُستبدل هنا في النسختين EN وAR. */
function bakeCountryStationLinks(root, pool, pages) {
  if (!pool || !pool.size) { console.log('station links: لا محطات في هذا البناء، تُركت العلامة فارغة'); }
  const byCc = new Map();
  if (pool) for (const s of pool.values()) {
    const cc = (s.countrycode || '').toUpperCase();
    if (!byCc.has(cc)) byCc.set(cc, []);
    byCc.get(cc).push(s);
  }
  byCc.forEach(l => l.sort((a, b) => (b.clickcount || 0) - (a.clickcount || 0)));
  let done = 0, total = 0, maxN = 0;
  for (const p of pages) {
    const list = byCc.get(p.cc) || [];
    const section = prefix => list.length
      ? '<div class="sec" id="stLinksSec"><h2 data-en="' + esc(p.en) + ' radio stations on LiveRadio (' + list.length + ')" data-ar="محطات ' + esc(p.ar) + ' على LiveRadio (' + list.length + ')">' +
        esc(p.en) + ' radio stations on LiveRadio (' + list.length + ')</h2><nav class="stlinks">' +
        list.map(s => '<a href="' + prefix + 'stations/' + stationFile(s) + '">' + esc(s.name.trim()) + '</a>').join('') +
        '</nav></div>'
      : '';
    for (const [file, prefix] of [
      [path.join(root, 'countries', p.slug + '.html'), '../'],
      [path.join(root, 'ar', 'countries', p.slug + '.html'), '../../']
    ]) {
      if (!fs.existsSync(file)) continue;
      const h = fs.readFileSync(file, 'utf8');
      if (!h.includes('<!--station-links-->')) continue;
      fs.writeFileSync(file, h.replace('<!--station-links-->', () => section(prefix)));
    }
    if (list.length) { done++; total += list.length; if (list.length > maxN) maxN = list.length; }
  }
  console.log('station links: ' + total + ' رابط محطة في ' + done + ' دولة (الأكبر ' + maxN + ')');
}

/* الرئيسية ← كل صفحات الدول (تذييل) + أحدث 6 مقالات بطاقات ثابتة في #artList
   (الجافاسكربت يعيد رسمها بلغة الزائر)؛ وarticles.html ← أحدث 100 مقال في
   #list (يُستبدل عند الرسم). العلامات في الملفات نفسها كما في ticker/lcp. */
function bakeHomeAndArticleLinks(root, pages) {
  let arts = [];
  try { arts = JSON.parse(fs.readFileSync(path.join(root, 'articles.json'), 'utf8')); } catch (e) {}
  const latest = arts.slice().sort((x, y) => (y.date || '').localeCompare(x.date || ''));
  const card = (a, i, withThumb) => {
    const tag = esc((a.tag && (a.tag.en || a.tag)) || '');
    const title = esc((a.title && (a.title.en || a.title)) || '');
    const desc = esc(plain((a.desc && (a.desc.en || a.desc)) || '', 110));
    const inner = '<div class="tag">' + tag + '</div><h3>' + title + '</h3><p>' + desc + '</p><div class="when">' + esc(a.date || '') + '</div>';
    if (withThumb && a.thumb) {
      return '<a class="art has-thumb" href="./articles/' + a.slug + '.html"><img class="thumb" width="720" height="401" ' +
        (i === 0 ? 'fetchpriority="high"' : 'loading="lazy"') + ' alt="" src="' + esc(a.thumb) + '"><div class="inner">' + inner + '</div></a>';
    }
    return '<a class="art" href="./articles/' + a.slug + '.html">' + inner + '</a>';
  };
  const put = (file, name, html) => {
    const fp = path.join(root, file);
    if (!fs.existsSync(fp)) return;
    const h = fs.readFileSync(fp, 'utf8');
    const re = new RegExp('<!--' + name + ':start-->[\\s\\S]*?<!--' + name + ':end-->');
    if (!re.test(h)) { console.log(file + ': علامة ' + name + ' غير موجودة'); return; }
    const nh = h.replace(re, () => '<!--' + name + ':start-->' + html + '<!--' + name + ':end-->');
    if (nh !== h) fs.writeFileSync(fp, nh);
  };
  const sortedPages = pages.slice().sort((a, b) => (b.n || 0) - (a.n || 0));
  const clink = p => '<a href="./countries/' + p.slug + '.html" data-en="' + esc(flagEmoji(p.cc) + ' ' + p.en) +
      '" data-ar="' + esc(flagEmoji(p.cc) + ' ' + p.ar) + '">' + esc(flagEmoji(p.cc) + ' ' + p.en) + '</a>';
  put('index.html', 'clinks', sortedPages.slice(0, 12).map(clink).join('') +
    '<a href="./countries.html" data-en="All countries" data-ar="كل الدول">All countries</a>');
  try {
    const all = sortedPages.map(p => '<a href="countries/' + p.slug + '.html">' + esc(flagEmoji(p.cc) + ' ' + p.en) + '</a>').join('');
    fs.writeFileSync(path.join(root, 'countries.html'),
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>Radio Stations by Country | LiveRadio</title><meta name="description" content="Browse live radio stations from 205 countries.">' +
      '<link rel="canonical" href="https://worldliveradio.com/countries.html"><link rel="icon" href="icons/logo.webp">' +
      '<style>body{font:16px/1.6 system-ui,sans-serif;background:#0B1020;color:#F2F0E9;max-width:1000px;margin:auto;padding:20px}' +
      'input{width:100%;padding:11px 16px;border-radius:999px;border:1px solid #263154;background:#141B31;color:#F2F0E9;font-size:15px}' +
      '.grid{display:flex;flex-wrap:wrap;gap:7px;margin-top:18px}.grid a{border:1px solid #263154;background:#141B31;color:#F2F0E9;border-radius:999px;padding:6px 12px;font-size:13.5px;text-decoration:none}' +
      '.grid a:hover{border-color:#F5B841;color:#F5B841}h1{font-size:28px}</style></head><body><main>' +
      '<p><a href="index.html" style="color:#F5B841">LiveRadio</a></p><h1>Radio stations by country</h1>' +
      '<input id="q" type="search" placeholder="Search a country" aria-label="Search a country">' +
      '<nav class="grid" id="grid">' + all + '</nav></main>' +
      '<script>document.getElementById("q").addEventListener("input",function(){var v=this.value.toLowerCase();document.querySelectorAll("#grid a").forEach(function(a){a.style.display=a.textContent.toLowerCase().includes(v)?"":"none"})})</' + 'script></body></html>');
  } catch (e) {}
  put('index.html', 'hart', latest.slice(0, 6).map((a, i) => card(a, i, true)).join(''));
  put('articles.html', 'alist', latest.slice(0, 100).map((a, i) => card(a, i, false)).join(''));
  console.log('home links: ' + pages.length + ' دولة + 6 مقالات؛ articles.html: ' + Math.min(100, latest.length) + ' مقالاً');
}


