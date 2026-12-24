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
    moreTools: 'और टूल', downloader: 'डाउनलोडर', photoTool: 'Threads फ़ोटो डाउनलोडर', carouselTool: 'Threads कैरोसेल डाउनलोडर',
    breadcrumbHome: 'Threads Download'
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
    moreTools: 'Alat Lain', downloader: 'Pengunduh', photoTool: 'Pengunduh foto Threads', carouselTool: 'Pengunduh carousel Threads',
    breadcrumbHome: 'Threads Download'
  },
  es: {
    home: 'Inicio', about: 'Acerca de', contact: 'Contacto', faq: 'Preguntas', download: 'Descargar',
    placeholder: 'Pega aquí el enlace de la publicación de Threads...', getMedia: 'Obtener', fetching: 'Buscando la publicación…',
    hd: 'Calidad HD', types: 'Videos y carruseles', mobile: 'Funciona en el móvil',
    preparing: 'Preparando tu descarga…', faqTitle: 'Preguntas frecuentes',
    related: 'Más guías (en inglés)', updated: 'Última actualización',
    footerTag: 'La forma más rápida de guardar videos, fotos y carruseles de cualquier publicación pública de Threads.',
    notAffiliated: 'Sin relación con Threads ni Meta Platforms, Inc.', personal: 'Solo para uso personal.',
    product: 'Producto', company: 'Empresa', legal: 'Legal', guides: 'Guías', languages: 'Idiomas',
    moreTools: 'Más herramientas', downloader: 'Descargador', photoTool: 'Descargador de fotos de Threads', carouselTool: 'Descargador de carruseles de Threads',
    breadcrumbHome: 'Threads Download'
  },
  pt: {
    home: 'Início', about: 'Sobre', contact: 'Contato', faq: 'Perguntas', download: 'Baixar',
    placeholder: 'Cole aqui o link do post do Threads...', getMedia: 'Buscar', fetching: 'Buscando o post…',
    hd: 'Qualidade HD', types: 'Vídeos e carrosséis', mobile: 'Funciona no celular',
    preparing: 'Preparando seu download…', faqTitle: 'Perguntas frequentes',
    related: 'Mais guias (em inglês)', updated: 'Última atualização',
    footerTag: 'O jeito mais rápido de salvar vídeos, fotos e carrosséis de qualquer post público do Threads.',
    notAffiliated: 'Sem vínculo com o Threads ou a Meta Platforms, Inc.', personal: 'Apenas para uso pessoal.',
    product: 'Produto', company: 'Empresa', legal: 'Legal', guides: 'Guias', languages: 'Idiomas',
    moreTools: 'Mais ferramentas', downloader: 'Downloader', photoTool: 'Baixar fotos do Threads', carouselTool: 'Baixar carrossel do Threads',
    breadcrumbHome: 'Threads Download'
  },
  vi: {
    home: 'Trang chủ', about: 'Giới thiệu', contact: 'Liên hệ', faq: 'Hỏi đáp', download: 'Tải về',
    placeholder: 'Dán link bài đăng Threads vào đây...', getMedia: 'Lấy media', fetching: 'Đang lấy bài đăng…',
    hd: 'Chất lượng HD', types: 'Video và carousel', mobile: 'Dùng được trên điện thoại',
    preparing: 'Đang chuẩn bị file…', faqTitle: 'Câu hỏi thường gặp',
    related: 'Hướng dẫn khác (tiếng Anh)', updated: 'Cập nhật lần cuối',
    footerTag: 'Cách nhanh nhất để lưu video, ảnh và carousel từ bài đăng Threads công khai.',
    notAffiliated: 'Không liên kết với Threads hay Meta Platforms, Inc.', personal: 'Chỉ dành cho mục đích cá nhân.',
    product: 'Sản phẩm', company: 'Công ty', legal: 'Pháp lý', guides: 'Hướng dẫn', languages: 'Ngôn ngữ',
    moreTools: 'Công cụ khác', downloader: 'Trình tải', photoTool: 'Tải ảnh Threads', carouselTool: 'Tải carousel Threads',
    breadcrumbHome: 'Threads Download'
  },
  ja: {
    home: 'ホーム', about: '運営について', contact: 'お問い合わせ', faq: 'よくある質問', download: 'ダウンロード',
    placeholder: 'Threadsの投稿リンクを貼り付け...', getMedia: '取得', fetching: '投稿を取得中…',
    hd: 'HD画質', types: '動画とカルーセル', mobile: 'スマホ対応',
    preparing: 'ダウンロードを準備中…', faqTitle: 'よくある質問',
    related: 'その他のガイド（英語）', updated: '最終更新',
    footerTag: '公開されているThreads投稿の動画・画像・カルーセルをいちばん速く保存する方法。',
    notAffiliated: 'Threads および Meta Platforms, Inc. とは無関係です。', personal: '個人利用に限ります。',
    product: 'サービス', company: '運営', legal: '規約', guides: 'ガイド', languages: '言語',
    moreTools: 'その他のツール', downloader: 'ダウンローダー', photoTool: 'Threads画像ダウンローダー', carouselTool: 'Threadsカルーセルダウンローダー',
    breadcrumbHome: 'Threads Download'
  },
  ko: {
    home: '홈', about: '소개', contact: '문의', faq: '자주 묻는 질문', download: '다운로드',
    placeholder: '스레드 게시물 링크를 붙여넣으세요...', getMedia: '가져오기', fetching: '게시물을 가져오는 중…',
    hd: 'HD 화질', types: '동영상과 캐러셀', mobile: '모바일 지원',
    preparing: '다운로드 준비 중…', faqTitle: '자주 묻는 질문',
    related: '다른 가이드 (영어)', updated: '마지막 업데이트',
    footerTag: '공개된 스레드 게시물의 동영상, 사진, 캐러셀을 가장 빠르게 저장하는 방법.',
    notAffiliated: 'Threads 및 Meta Platforms, Inc.와 관련이 없습니다.', personal: '개인적인 용도로만 사용하세요.',
    product: '서비스', company: '회사', legal: '약관', guides: '가이드', languages: '언어',
    moreTools: '다른 도구', downloader: '다운로더', photoTool: '스레드 사진 다운로더', carouselTool: '스레드 캐러셀 다운로더',
    breadcrumbHome: 'Threads Download'
  },
  'zh-TW': {
    home: '首頁', about: '關於我們', contact: '聯絡我們', faq: '常見問題', download: '下載',
    placeholder: '在此貼上 Threads 貼文連結...', getMedia: '取得', fetching: '正在取得貼文…',
    hd: 'HD 畫質', types: '影片與輪播', mobile: '支援手機',
    preparing: '正在準備下載…', faqTitle: '常見問題',
    related: '更多教學（英文）', updated: '最後更新',
    footerTag: '最快速的方式，儲存任何公開 Threads 貼文的影片、圖片與輪播內容。',
    notAffiliated: '與 Threads 及 Meta Platforms, Inc. 無關。', personal: '僅限個人使用。',
    product: '產品', company: '公司', legal: '法律', guides: '教學', languages: '語言',
    moreTools: '更多工具', downloader: '下載器', photoTool: 'Threads 圖片下載器', carouselTool: 'Threads 輪播下載器',
    breadcrumbHome: 'Threads Download'
  }

};

const GUIDE_LINKS = [
  ['/threads-photo-downloader', 'Threads photo downloader'],
  ['/threads-carousel-downloader', 'Threads carousel downloader'],
  ['/download-threads-video-iphone', 'Download Threads videos on iPhone'],
  ['/download-threads-video-android', 'Download Threads videos on Android'],
  ['/threads-video-not-downloading', 'Threads video not downloading?']
];

// English how-to pages (24 Dec 2026). Linked from the English pages' related list and the homepage, not from the
// shared footer, so the language homepages do not change.
const HOWTO_LINKS = [
  ['/threads-to-mp4', 'Threads to MP4'],
  ['/does-threads-show-who-viewed-your-profile', 'Does Threads show who viewed your profile?'],
  ['/does-threads-notify-screenshots', 'Does Threads notify screenshots?']
];

const { LANGS } = require('./languages');
const LANG_LINKS = LANGS.map(([lang, href, label]) => [href, label, lang]);
const homeFor = (lang) => (LANGS.find(([l]) => l === lang) || [null, '/'])[1];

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
  const ogLocale = { en: 'en_US', hi: 'hi_IN', id: 'id_ID', es: 'es_ES', pt: 'pt_BR', vi: 'vi_VN', ja: 'ja_JP', ko: 'ko_KR', 'zh-TW': 'zh_TW' }[page.lang];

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

  <link rel="stylesheet" href="/css/style.css?v=10">

  <!-- Google Analytics (gtag.js) — deferred to first interaction / idle -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    // Consent Mode v2: analytics waits for a yes in the EEA, UK and Switzerland (js/consent.js); no ad storage anywhere.
    gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
      region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'],
      wait_for_update: 500
    });
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    });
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
  const home = homeFor(page.lang);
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
        <li><a href="/about">${t.about}</a></li>
        <li><a href="/contact">${t.contact}</a></li>
        <li><a href="#faq">${t.faq}</a></li>
        <li><a href="https://pingrab.click/" target="_blank" rel="noopener noreferrer">Pinterest</a></li>
      </ul>

      <div class="nav-cta"><a href="#downloader">${t.download}</a></div>

      <div class="nav-drawer">
        <a href="${home}">${t.home}</a>
        <a href="/about">${t.about}</a>
        <a href="/contact">${t.contact}</a>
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
  const links = [...GUIDE_LINKS, ...HOWTO_LINKS].filter(([href]) => href !== page.path)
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

// Language homepages: in-language links to the photo and carousel tools (Auditor 9 Dec,
// "threads photo downloader" 3,400/mo global, KD 6). The tool pages are in English; the heading says so.
function langTools(page) {
  const t = UI[page.lang];
  if (page.lang === 'en' || !t.photoTool) return '';
  return `
    <section class="section section-tight">
      <div class="container container-prose prose">
        <h2>${t.related}</h2>
        <ul>
          <li><a href="/threads-photo-downloader">${esc(t.photoTool)}</a></li>
          <li><a href="/threads-carousel-downloader">${esc(t.carouselTool)}</a></li>
        </ul>
      </div>
    </section>
`;
}

function footer(page) {
  const t = UI[page.lang];
  const home = homeFor(page.lang);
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
          <h2>${t.guides}</h2>
          <ul>
${guides}
          </ul>
        </div>
        <div class="footer-col">
          <h2>${t.company}</h2>
          <ul>
            <li><a href="/about">${t.about}</a></li>
            <li><a href="/contact">${t.contact}</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h2>${t.legal}</h2>
          <ul>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms of Use</a></li>
            <li><a href="/disclaimer">Disclaimer</a></li>
            <li><a href="/dmca">DMCA</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h2>${t.languages}</h2>
          <ul>
${langs}
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 Threads Download. ${t.notAffiliated}</p>
        <p>${t.personal}</p>
        <p><button type="button" class="cookie-settings" data-cookie-settings>Cookie settings</button></p>
      </div>
    </div>
  </footer>

  <script src="/js/app.js?v=5" defer></script>
  <script src="/js/consent.js?v=1" defer></script>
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
    page.lang === 'en' ? related(page) : langTools(page),
    footer(page)
  ].join('\n');
}

// Hand-written pages that are not generated here, with the date their content last changed.
const STATIC_PAGES = [
  ['/about', '2026-12-07'],
  ['/contact', '2026-06-09'],
  ['/privacy', '2026-06-09'],
  ['/terms', '2026-06-09'],
  ['/disclaimer', '2026-06-09'],
  ['/dmca', '2026-06-09']
];

function writeSitemap(pages) {
  const { ALTERNATES } = require('./languages');
  const alt = ALTERNATES.map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE + href}"/>`).join('\n');
  const langPaths = new Set(ALTERNATES.map(([, href]) => href));
  const entries = [];
  // English homepage is hand-written; language homepages and guides are generated.
  entries.push(['/', '2026-12-24']);
  for (const p of pages) {
    if (p.robots) continue; // 404 and other noindex pages
    entries.push([p.path, p.updated || p.published || FIRST_PUBLISHED]);
  }
  entries.push(...STATIC_PAGES);
  const xml = entries
    .map(([loc, mod]) => `  <url>\n    <loc>${SITE + loc}</loc>\n    <lastmod>${mod}</lastmod>\n${langPaths.has(loc) ? alt + '\n' : ''}  </url>`)
    .join('\n');
  fs.writeFileSync(
    path.join(PUBLIC_DIR, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${xml}\n</urlset>\n`
  );
  console.log('wrote public/sitemap.xml (' + entries.length + ' URLs)');
}

function build() {
  const dir = path.join(__dirname, 'pages');
  const pages = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.js'))
    .sort()
    .map((f) => require(path.join(dir, f)));

  writeSitemap(pages);

  for (const page of pages) {
    // Clean URLs: /name is written to public/name.html, /dir/ to public/dir/index.html.
    const rel = page.path.endsWith('/')
      ? page.path + 'index.html'
      : page.path.endsWith('.html') ? page.path : page.path + '.html';
    const out = path.join(PUBLIC_DIR, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, render(page));
    console.log('wrote', path.relative(process.cwd(), out));
  }
}

build();
