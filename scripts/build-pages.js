'use strict';

/*
 * Generates the static landing pages, guides and language versions from
 * scripts/pages/*.js into public/. The output is plain HTML and is committed,
 * so the server still has no build step: run this only after editing a page
 * definition, then commit the regenerated files.
 *
 *   node scripts/build-pages.js
 */

const fs = require('fs');
const path = require('path');

const SITE = 'https://threadsdownloads.com';
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
// Bump a page's `updated` field (YYYY-MM-DD) when its content really changes.
const FIRST_PUBLISHED = '2026-12-07';

const UI = {
  en: {
    home: 'Home', about: 'About', contact: 'Contact', faq: 'FAQ', download: 'Download',
    placeholder: 'Paste Threads post URL here...', getMedia: 'Get Media', fetching: 'Fetching post…',
    hd: 'HD quality', types: 'Videos &amp; carousels', mobile: 'Works on mobile',
    preparing: 'Preparing your download…', faqTitle: 'Frequently asked questions',
    related: 'More Threads download guides', updated: 'Last updated',
    footerTag: 'The fastest way to save any public Threads post — videos, images, and carousels — to your device.',
    notAffiliated: 'Not affiliated with Threads or Meta Platforms, Inc.', personal: 'For personal use only.',
    product: 'Product', company: 'Company', legal: 'Legal', guides: 'Guides', languages: 'Languages',
    moreTools: 'More Tools', downloader: 'Downloader', breadcrumbHome: 'Threads Download'
  },
  hi: {
    home: 'होम', about: 'हमारे बारे में', contact: 'संपर्क', faq: 'सवाल-जवाब', download: 'डाउनलोड',
    placeholder: 'Threads पोस्ट का लिंक यहाँ पेस्ट करें...', getMedia: 'मीडिया पाएँ', fetching: 'पोस्ट लाई जा रही है…',
    hd: 'HD क्वालिटी', types: 'वीडियो और कैरोसेल', mobile: 'मोबाइल पर चलता है',
    preparing: 'आपका डाउनलोड तैयार हो रहा है…', faqTitle: 'अक्सर पूछे जाने वाले सवाल',
    related: 'और गाइड (अंग्रेज़ी में)', updated: 'आख़िरी अपडेट',
    footerTag: 'किसी भी पब्लिक Threads पोस्ट के वीडियो, फ़ोटो और कैरोसेल अपने डिवाइस में सेव करने का सबसे तेज़ तरीका।',
    notAffiliated: 'Threads या Meta Platforms, Inc. से कोई संबंध नहीं।', personal: 'केवल निजी इस्तेमाल के लिए।',
    product: 'टूल', company: 'कंपनी', legal: 'कानूनी', guides: 'गाइड', languages: 'भाषाएँ',
    moreTools: 'और टूल', downloader: 'डाउनलोडर', breadcrumbHome: 'Threads Download'
  },
  id: {
    home: 'Beranda', about: 'Tentang', contact: 'Kontak', faq: 'FAQ', download: 'Unduh',
    placeholder: 'Tempel URL postingan Threads di sini...', getMedia: 'Ambil Media', fetching: 'Mengambil postingan…',
    hd: 'Kualitas HD', types: 'Video &amp; carousel', mobile: 'Bisa di HP',
    preparing: 'Menyiapkan unduhan…', faqTitle: 'Pertanyaan yang sering diajukan',
    related: 'Panduan lainnya (bahasa Inggris)', updated: 'Terakhir diperbarui',
    footerTag: 'Cara tercepat menyimpan video, foto, dan carousel dari postingan Threads publik ke perangkat Anda.',
    notAffiliated: 'Tidak berafiliasi dengan Threads atau Meta Platforms, Inc.', personal: 'Hanya untuk penggunaan pribadi.',
    product: 'Produk', company: 'Perusahaan', legal: 'Legal', guides: 'Panduan', languages: 'Bahasa',
    moreTools: 'Alat Lain', downloader: 'Pengunduh', breadcrumbHome: 'Threads Download'
  }
};

const GUIDE_LINKS = [
  ['/threads-photo-downloader.html', 'Threads photo downloader'],
  ['/threads-carousel-downloader.html', 'Threads carousel downloader'],
  ['/download-threads-video-iphone.html', 'Download Threads videos on iPhone'],
  ['/download-threads-video-android.html', 'Download Threads videos on Android'],
  ['/threads-video-not-downloading.html', 'Threads video not downloading?']
];

const LANG_LINKS = [
  ['/', 'English', 'en'],
  ['/hi/', 'हिन्दी', 'hi'],
  ['/id/', 'Bahasa Indonesia', 'id']
];

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function jsonLd(obj) {
  return `  <script type="application/ld+json">\n${JSON.stringify(obj, null, 2)}\n  </script>`;
}

function head(page) {
  const url = SITE + page.path;
  const alternates = (page.alternates || [])
    .map(([lang, href]) => `  <link rel="alternate" hreflang="${lang}" href="${SITE + href}">`)
    .join('\n');
  const ogLocale = { en: 'en_US', hi: 'hi_IN', id: 'id_ID' }[page.lang];

  const schemas = [];
  schemas.push({
    '@context': 'https://schema.org',
    '@type': page.schemaType || 'WebPage',
    name: page.title,
    description: page.description,
    url,
    inLanguage: page.lang,
    datePublished: page.published || FIRST_PUBLISHED,
    dateModified: page.updated || page.published || FIRST_PUBLISHED,
    ...(page.schemaType === 'Article'
      ? { headline: page.h1, author: { '@type': 'Organization', name: 'Threads Download', url: SITE + '/' } }
      : {}),
    isPartOf: { '@type': 'WebSite', name: 'Threads Download', url: SITE + '/' },
    publisher: {
      '@type': 'Organization',
      name: 'Threads Download',
      url: SITE + '/',
      logo: SITE + '/icon-512.png'
    }
  });
  if (page.webApp) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: page.webApp.name,
      url,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any',
      inLanguage: page.lang,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      description: page.description
    });
  }
  if (page.breadcrumb) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: UI[page.lang].breadcrumbHome, item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: page.breadcrumb, item: url }
      ]
    });
  }
  if (page.faq && page.faq.length) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faq.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a }
      }))
    });
  }

  return `<!DOCTYPE html>
<html lang="${page.lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="format-detection" content="telephone=no">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="default">

  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <meta name="robots" content="${page.robots || 'index, follow'}">
  <meta name="theme-color" content="#fafafa">
${page.robots ? '' : `  <link rel="canonical" href="${url}">\n`}${alternates}

  <meta property="og:title" content="${esc(page.ogTitle || page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${SITE}/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:site_name" content="Threads Download">
  <meta property="og:locale" content="${ogLocale}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(page.ogTitle || page.title)}">
  <meta name="twitter:description" content="${esc(page.description)}">
  <meta name="twitter:image" content="${SITE}/og-image.png">

  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">

  <link rel="preconnect" href="https://www.googletagmanager.com" crossorigin>
  <link rel="dns-prefetch" href="https://www.google-analytics.com">

  <link rel="stylesheet" href="/css/style.css?v=6">

  <!-- Google Analytics (gtag.js) — deferred to first interaction / idle -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-TMW93N2TWM');
    (function () {
      var loaded = false;
      function loadGA() {
        if (loaded) return; loaded = true;
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=G-TMW93N2TWM';
        document.head.appendChild(s);
      }
      ['scroll', 'keydown', 'mousemove', 'touchstart', 'click'].forEach(function (e) {
        window.addEventListener(e, loadGA, { once: true, passive: true });
      });
      window.addEventListener('load', function () { setTimeout(loadGA, 3000); });
    })();
  </script>

${schemas.map(jsonLd).join('\n\n')}
</head>`;
}

function nav(page) {
  const t = UI[page.lang];
  const home = page.lang === 'en' ? '/' : `/${page.lang}/`;
  return `<body>

  <header class="site-nav">
    <div class="container nav-inner">
      <a href="${home}" class="brand" aria-label="Threads Download home">
        <span class="brand-mark" aria-hidden="true"></span>
        <span>Threads Download</span>
      </a>

      <input type="checkbox" id="nav-toggle" class="nav-toggle" aria-label="Open menu">
      <label for="nav-toggle" class="nav-toggle-label" aria-hidden="true"><span class="bar"></span></label>

      <ul class="nav-links">
        <li><a href="${home}">${t.home}</a></li>
        <li><a href="/about.html">${t.about}</a></li>
        <li><a href="/contact.html">${t.contact}</a></li>
        <li><a href="#faq">${t.faq}</a></li>
        <li><a href="https://pingrab.click/" target="_blank" rel="noopener noreferrer">Pinterest</a></li>
      </ul>

      <div class="nav-cta"><a href="#downloader">${t.download}</a></div>

      <div class="nav-drawer">
        <a href="${home}">${t.home}</a>
        <a href="/about.html">${t.about}</a>
        <a href="/contact.html">${t.contact}</a>
        <a href="#faq">${t.faq}</a>
        <a href="https://pingrab.click/" target="_blank" rel="noopener noreferrer">Pinterest Downloader</a>
        <a href="#downloader" class="drawer-cta">${t.download}</a>
      </div>
    </div>
  </header>`;
}

function hero(page) {
  const t = UI[page.lang];
  const check = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
  return `
  <main>
    <section class="hero" id="downloader">
      <div class="container">
        <span class="hero-eyebrow">
          <span class="dot" aria-hidden="true"></span>
          ${page.eyebrow}
        </span>
        <h1>${page.h1}</h1>
        <p class="subhead">${page.subhead}</p>

        <form id="downloadForm" class="input-card" autocomplete="off" novalidate>
          <div class="input-group">
            <input
              type="url"
              id="urlInput"
              name="url"
              inputmode="url"
              placeholder="${t.placeholder}"
              aria-label="${t.placeholder}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              required
            />
            <button id="getMediaBtn" type="submit">
              ${t.getMedia}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </button>
          </div>
        </form>

        <div class="hero-meta">
          <span>${check}${t.hd}</span>
          <span>${check}${t.types}</span>
          <span>${check}${t.mobile}</span>
        </div>

        <div id="error" class="error hidden" role="alert"></div>
        <div id="loader" class="loader hidden" role="status" aria-live="polite">
          <span class="spinner" aria-hidden="true"></span>
          <span>${t.fetching}</span>
        </div>
      </div>
    </section>

    <div class="container">
      <section id="result" class="result hidden" aria-live="polite">
        <div class="post-card">
          <div class="post-card-media">
            <img id="thumbnail" src="" alt="Post thumbnail" referrerpolicy="no-referrer" />
            <span id="mediaTypeBadge" class="media-badge"></span>
          </div>
          <div class="post-card-info">
            <p id="authorName" class="author"></p>
            <p id="postText" class="post-text"></p>
          </div>
        </div>
        <div id="downloadActions" class="download-actions"></div>
        <div id="downloadProgress" class="progress-msg hidden" role="status" aria-live="polite">
          ${t.preparing}
        </div>
      </section>
    </div>
`;
}

function faqBlock(page) {
  if (!page.faq || !page.faq.length) return '';
  const t = UI[page.lang];
  const items = page.faq
    .map(([q, a]) => `          <details>\n            <summary>${esc(q)}</summary>\n            <p>${esc(a)}</p>\n          </details>`)
    .join('\n');
  return `
    <section class="section" id="faq">
      <div class="container">
        <div class="section-head">
          <span class="section-eyebrow">FAQ</span>
          <h2>${t.faqTitle}</h2>
        </div>
        <div class="faq faq-list">
${items}
        </div>
      </div>
    </section>
`;
}

function related(page) {
  const t = UI[page.lang];
  const links = GUIDE_LINKS.filter(([href]) => href !== page.path)
    .map(([href, label]) => `          <li><a href="${href}">${esc(label)}</a></li>`)
    .join('\n');
  return `
    <section class="section section-tight">
      <div class="container container-prose prose">
        <h2>${t.related}</h2>
        <ul>
          <li><a href="/">Threads video downloader</a></li>
${links}
        </ul>
        <p><small>${t.updated}: ${page.updated || page.published || FIRST_PUBLISHED}</small></p>
      </div>
    </section>
`;
}

function footer(page) {
  const t = UI[page.lang];
  const home = page.lang === 'en' ? '/' : `/${page.lang}/`;
  const guides = GUIDE_LINKS.map(([href, label]) => `            <li><a href="${href}">${esc(label)}</a></li>`).join('\n');
  const langs = LANG_LINKS.map(([href, label, lang]) => `            <li><a href="${href}" hreflang="${lang}" lang="${lang}">${label}</a></li>`).join('\n');
  return `  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${home}" class="brand"><span class="brand-mark"></span><span>Threads Download</span></a>
          <p>${t.footerTag}</p>
        </div>
        <div class="footer-col">
          <h4>${t.guides}</h4>
          <ul>
${guides}
          </ul>
        </div>
        <div class="footer-col">
          <h4>${t.company}</h4>
          <ul>
            <li><a href="/about.html">${t.about}</a></li>
            <li><a href="/contact.html">${t.contact}</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>${t.legal}</h4>
          <ul>
            <li><a href="/privacy.html">Privacy Policy</a></li>
            <li><a href="/terms.html">Terms of Use</a></li>
            <li><a href="/disclaimer.html">Disclaimer</a></li>
            <li><a href="/dmca.html">DMCA</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>${t.languages}</h4>
          <ul>
${langs}
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 Threads Download. ${t.notAffiliated}</p>
        <p>${t.personal}</p>
      </div>
    </div>
  </footer>

  <script src="/js/app.js?v=4" defer></script>
</body>
</html>
`;
}

function render(page) {
  return [
    head(page),
    nav(page),
    hero(page),
    `
    <section class="section section-tight">
      <div class="container container-prose prose">
${page.body.trim().split('\n').map((l) => '        ' + l).join('\n')}
      </div>
    </section>
`,
    faqBlock(page),
    page.lang === 'en' ? related(page) : '',
    footer(page)
  ].join('\n');
}

function build() {
  const dir = path.join(__dirname, 'pages');
  const pages = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.js'))
    .sort()
    .map((f) => require(path.join(dir, f)));

  for (const page of pages) {
    const rel = page.path.endsWith('/') ? page.path + 'index.html' : page.path;
    const out = path.join(PUBLIC_DIR, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, render(page));
    console.log('wrote', path.relative(process.cwd(), out));
  }
}

build();
