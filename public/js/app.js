'use strict';

(function () {
  const form = document.getElementById('downloadForm');
  const urlInput = document.getElementById('urlInput');
  const getMediaBtn = document.getElementById('getMediaBtn');

  const errorEl = document.getElementById('error');
  const loaderEl = document.getElementById('loader');
  const resultEl = document.getElementById('result');
  const progressEl = document.getElementById('downloadProgress');

  const thumbnailEl = document.getElementById('thumbnail');
  const badgeEl = document.getElementById('mediaTypeBadge');
  const authorEl = document.getElementById('authorName');
  const postTextEl = document.getElementById('postText');
  const actionsEl = document.getElementById('downloadActions');

  // ── UI strings for the /hi/ and /id/ pages (server errors stay English) ──
  const LANG = (document.documentElement.lang || 'en').slice(0, 2);
  const STRINGS = {
    hi: {
      'Please paste a Threads post URL.': 'कृपया Threads पोस्ट का लिंक पेस्ट करें।',
      'Please enter a valid Threads post URL (e.g. threads.com/@user/post/...).': 'कृपया सही Threads पोस्ट लिंक डालें (जैसे threads.com/@user/post/...)।',
      "Couldn't reach the server. Please try again.": 'सर्वर से कनेक्ट नहीं हो पाया। कृपया दोबारा कोशिश करें।',
      'Video': 'वीडियो', 'Image': 'फ़ोटो', 'Items': 'आइटम',
      'Download MP4': 'MP4 डाउनलोड करें', 'Download Image': 'फ़ोटो डाउनलोड करें', 'Download': 'डाउनलोड',
      'Download All as ZIP': 'सब ZIP में डाउनलोड करें', 'items': 'आइटम',
      'Preparing your download…': 'आपका डाउनलोड तैयार हो रहा है…', 'Creating ZIP file…': 'ZIP फ़ाइल बन रही है…',
      'Download failed.': 'डाउनलोड नहीं हो पाया।'
    },
    id: {
      'Please paste a Threads post URL.': 'Silakan tempel URL postingan Threads.',
      'Please enter a valid Threads post URL (e.g. threads.com/@user/post/...).': 'Masukkan URL postingan Threads yang valid (contoh: threads.com/@user/post/...).',
      "Couldn't reach the server. Please try again.": 'Tidak dapat terhubung ke server. Silakan coba lagi.',
      'Video': 'Video', 'Image': 'Foto', 'Items': 'Item',
      'Download MP4': 'Unduh MP4', 'Download Image': 'Unduh Foto', 'Download': 'Unduh',
      'Download All as ZIP': 'Unduh Semua (ZIP)', 'items': 'item',
      'Preparing your download…': 'Menyiapkan unduhan…', 'Creating ZIP file…': 'Membuat file ZIP…',
      'Download failed.': 'Unduhan gagal.'
    },
    es: {
      'Please paste a Threads post URL.': 'Pega el enlace de una publicación de Threads.',
      'Please enter a valid Threads post URL (e.g. threads.com/@user/post/...).': 'Introduce un enlace válido de Threads (p. ej. threads.com/@usuario/post/...).',
      "Couldn't reach the server. Please try again.": 'No se pudo conectar con el servidor. Inténtalo de nuevo.',
      'Video': 'Video', 'Image': 'Imagen', 'Items': 'elementos',
      'Download MP4': 'Descargar MP4', 'Download Image': 'Descargar imagen', 'Download': 'Descargar',
      'Download All as ZIP': 'Descargar todo (ZIP)', 'items': 'elementos',
      'Preparing your download…': 'Preparando tu descarga…', 'Creating ZIP file…': 'Creando el archivo ZIP…',
      'Download failed.': 'La descarga falló.'
    },
    pt: {
      'Please paste a Threads post URL.': 'Cole o link de um post do Threads.',
      'Please enter a valid Threads post URL (e.g. threads.com/@user/post/...).': 'Digite um link válido do Threads (ex.: threads.com/@usuario/post/...).',
      "Couldn't reach the server. Please try again.": 'Não foi possível conectar ao servidor. Tente de novo.',
      'Video': 'Vídeo', 'Image': 'Imagem', 'Items': 'itens',
      'Download MP4': 'Baixar MP4', 'Download Image': 'Baixar imagem', 'Download': 'Baixar',
      'Download All as ZIP': 'Baixar tudo (ZIP)', 'items': 'itens',
      'Preparing your download…': 'Preparando seu download…', 'Creating ZIP file…': 'Criando o arquivo ZIP…',
      'Download failed.': 'O download falhou.'
    },
    vi: {
      'Please paste a Threads post URL.': 'Vui lòng dán link bài đăng Threads.',
      'Please enter a valid Threads post URL (e.g. threads.com/@user/post/...).': 'Vui lòng nhập link Threads hợp lệ (ví dụ threads.com/@user/post/...).',
      "Couldn't reach the server. Please try again.": 'Không kết nối được máy chủ. Vui lòng thử lại.',
      'Video': 'Video', 'Image': 'Ảnh', 'Items': 'mục',
      'Download MP4': 'Tải MP4', 'Download Image': 'Tải ảnh', 'Download': 'Tải',
      'Download All as ZIP': 'Tải tất cả (ZIP)', 'items': 'mục',
      'Preparing your download…': 'Đang chuẩn bị file…', 'Creating ZIP file…': 'Đang tạo file ZIP…',
      'Download failed.': 'Tải về thất bại.'
    },
    ja: {
      'Please paste a Threads post URL.': 'Threadsの投稿リンクを貼り付けてください。',
      'Please enter a valid Threads post URL (e.g. threads.com/@user/post/...).': '正しいThreadsの投稿リンクを入力してください（例: threads.com/@user/post/...）。',
      "Couldn't reach the server. Please try again.": 'サーバーに接続できませんでした。もう一度お試しください。',
      'Video': '動画', 'Image': '画像', 'Items': '件',
      'Download MP4': 'MP4をダウンロード', 'Download Image': '画像をダウンロード', 'Download': 'ダウンロード',
      'Download All as ZIP': 'すべてZIPでダウンロード', 'items': '件',
      'Preparing your download…': 'ダウンロードを準備中…', 'Creating ZIP file…': 'ZIPファイルを作成中…',
      'Download failed.': 'ダウンロードに失敗しました。'
    },
    ko: {
      'Please paste a Threads post URL.': '스레드 게시물 링크를 붙여넣어 주세요.',
      'Please enter a valid Threads post URL (e.g. threads.com/@user/post/...).': '올바른 스레드 게시물 링크를 입력해 주세요 (예: threads.com/@user/post/...).',
      "Couldn't reach the server. Please try again.": '서버에 연결할 수 없습니다. 다시 시도해 주세요.',
      'Video': '동영상', 'Image': '이미지', 'Items': '개',
      'Download MP4': 'MP4 다운로드', 'Download Image': '이미지 다운로드', 'Download': '다운로드',
      'Download All as ZIP': '전체 ZIP 다운로드', 'items': '개',
      'Preparing your download…': '다운로드 준비 중…', 'Creating ZIP file…': 'ZIP 파일 만드는 중…',
      'Download failed.': '다운로드에 실패했습니다.'
    },
    zh: {
      'Please paste a Threads post URL.': '請貼上 Threads 貼文連結。',
      'Please enter a valid Threads post URL (e.g. threads.com/@user/post/...).': '請輸入有效的 Threads 貼文連結（例如 threads.com/@user/post/...）。',
      "Couldn't reach the server. Please try again.": '無法連線到伺服器，請再試一次。',
      'Video': '影片', 'Image': '圖片', 'Items': '項',
      'Download MP4': '下載 MP4', 'Download Image': '下載圖片', 'Download': '下載',
      'Download All as ZIP': '全部下載 (ZIP)', 'items': '項',
      'Preparing your download…': '正在準備下載…', 'Creating ZIP file…': '正在建立 ZIP 檔…',
      'Download failed.': '下載失敗。'
    }

  };
  function t(en) {
    const table = STRINGS[LANG];
    return (table && table[en]) || en;
  }

  let errorTimer = null;
  let progressTimer = null;

  // ── Helpers ──────────────────────────────────────────────────────────
  function escapeHtml(s) {
    if (s == null) return '';
    return String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function isValidThreadsUrl(value) {
    try {
      const u = new URL(value);
      return (
        u.hostname === 'www.threads.net' ||
        u.hostname === 'threads.net' ||
        u.hostname === 'www.threads.com' ||
        u.hostname === 'threads.com'
      );
    } catch {
      return false;
    }
  }

  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.classList.remove('hidden');
    if (errorTimer) clearTimeout(errorTimer);
    errorTimer = setTimeout(() => errorEl.classList.add('hidden'), 12000);
  }
  function clearError() {
    errorEl.classList.add('hidden');
    if (errorTimer) clearTimeout(errorTimer);
  }

  function showLoader(v) {
    loaderEl.classList.toggle('hidden', !v);
    getMediaBtn.disabled = !!v;
  }
  function hideResult() {
    resultEl.classList.add('hidden');
  }

  function showProgress(msg) {
    progressEl.textContent = msg;
    progressEl.classList.remove('hidden');
    if (progressTimer) clearTimeout(progressTimer);
    progressTimer = setTimeout(() => progressEl.classList.add('hidden'), 14000);
  }
  function hideProgress() {
    progressEl.classList.add('hidden');
    if (progressTimer) clearTimeout(progressTimer);
  }

  // ── Submit handler ───────────────────────────────────────────────────
  async function handleSubmit(e) {
    e.preventDefault();
    const url = urlInput.value.trim();

    if (!url) {
      showError(t('Please paste a Threads post URL.'));
      return;
    }
    if (!isValidThreadsUrl(url)) {
      showError(t('Please enter a valid Threads post URL (e.g. threads.com/@user/post/...).'));
      return;
    }

    clearError();
    hideResult();
    showLoader(true);

    try {
      const res = await fetch('/api/info', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });

      let data = null;
      try { data = await res.json(); } catch {}

      if (!res.ok || !data || data.success === false) {
        const msg = (data && data.error) || `Request failed (${res.status}).`;
        showError(msg);
        return;
      }

      renderResult(data);
    } catch (err) {
      showError(
        err && err.message
          ? `Couldn't reach the server: ${err.message}`
          : t("Couldn't reach the server. Please try again.")
      );
    } finally {
      showLoader(false);
    }
  }

  form.addEventListener('submit', handleSubmit);

  // Bookmarklet / share links: /?url=<threads post> fills the box and loads it.
  try {
    const shared = new URLSearchParams(window.location.search).get('url');
    if (shared && isValidThreadsUrl(shared)) {
      urlInput.value = shared;
      history.replaceState(null, '', window.location.pathname + window.location.hash);
      if (form.requestSubmit) form.requestSubmit();
      else form.dispatchEvent(new Event('submit', { cancelable: true }));
    }
  } catch {}
  // Pressing Enter inside the input also triggers submit, since it's a real form.

  // ── Render based on media type ───────────────────────────────────────
  function renderResult(data) {
    const author = data.author ? '@' + data.author : '';
    authorEl.textContent = author;

    const txt = (data.postText || '').trim();
    postTextEl.textContent = txt.length > 160 ? txt.slice(0, 160) + '…' : txt;

    const thumbSrc = data.thumbnail || (data.media && data.media[0] && data.media[0].thumbnail) || (data.media && data.media[0] && data.media[0].url) || '';
    if (thumbSrc) {
      thumbnailEl.src = thumbSrc;
      thumbnailEl.style.visibility = 'visible';
    } else {
      thumbnailEl.removeAttribute('src');
      thumbnailEl.style.visibility = 'hidden';
    }

    if (data.type === 'video') {
      badgeEl.textContent = t('Video');
      badgeEl.className = 'media-badge badge-video';
      actionsEl.innerHTML = renderVideoActions(data.media[0], data.author);
    } else if (data.type === 'image') {
      badgeEl.textContent = t('Image');
      badgeEl.className = 'media-badge badge-image';
      actionsEl.innerHTML = renderSingleImageActions(data.media[0], data.author);
    } else if (data.type === 'carousel') {
      badgeEl.textContent = data.media.length + ' ' + t('Items');
      badgeEl.className = 'media-badge badge-carousel';
      actionsEl.innerHTML = renderCarouselActions(data);
    } else {
      showError('Unknown media type returned.');
      return;
    }

    resultEl.classList.remove('hidden');
    attachDownloadListeners(data);
  }

  function fileBaseName(author, suffix) {
    const safe = (author || 'post').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'post';
    return suffix ? `${safe}-${suffix}` : safe;
  }

  function renderVideoActions(media, author) {
    const fname = fileBaseName(author, 'video');
    return `
      <button class="btn-download btn-primary" type="button"
        data-action="download-single"
        data-url="${encodeURIComponent(media.url)}"
        data-type="video"
        data-filename="${escapeHtml(fname)}">
        ${t('Download MP4')}
      </button>`;
  }

  function renderSingleImageActions(media, author) {
    const fname = fileBaseName(author, 'image');
    return `
      <button class="btn-download btn-primary" type="button"
        data-action="download-single"
        data-url="${encodeURIComponent(media.url)}"
        data-type="image"
        data-filename="${escapeHtml(fname)}">
        ${t('Download Image')}
      </button>`;
  }

  function renderCarouselActions(data) {
    const urlList = data.media.map((m) => encodeURIComponent(m.url)).join(',');
    const author = data.author || '';

    const tiles = data.media
      .map((m, i) => {
        const idx = i + 1;
        const isVideo = m.type === 'video';
        const fname = fileBaseName(author, (isVideo ? 'video-' : 'image-') + idx);
        const thumb = m.thumbnail || m.url;
        return `
          <div class="carousel-item">
            <img src="${escapeHtml(thumb)}" alt="${isVideo ? 'Video' : 'Image'} ${idx}" referrerpolicy="no-referrer" />
            <button class="btn-download btn-sm" type="button"
              data-action="download-single"
              data-url="${encodeURIComponent(m.url)}"
              data-type="${isVideo ? 'video' : 'image'}"
              data-filename="${escapeHtml(fname)}">
              ${t('Download')}
            </button>
          </div>`;
      })
      .join('');

    return `
      <div class="carousel-grid">${tiles}</div>
      <button class="btn-download btn-primary btn-zip" type="button"
        data-action="download-zip"
        data-urls="${urlList}"
        data-author="${escapeHtml(author)}">
        ${t('Download All as ZIP')} (${data.media.length} ${t('items')})
      </button>`;
  }

  // ── Download trigger ─────────────────────────────────────────────────
  function attachDownloadListeners() {
    actionsEl.querySelectorAll('[data-action="download-single"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const params = new URLSearchParams({
          mediaUrl: decodeURIComponent(btn.dataset.url),
          type: btn.dataset.type,
          filename: btn.dataset.filename
        });
        triggerDownload(
          `/api/download?${params.toString()}`,
          btn.dataset.filename || 'threadsave',
          t('Preparing your download…')
        );
      });
    });

    const zipBtn = actionsEl.querySelector('[data-action="download-zip"]');
    if (zipBtn) {
      zipBtn.addEventListener('click', () => {
        const params = new URLSearchParams({
          urls: zipBtn.dataset.urls,
          author: zipBtn.dataset.author
        });
        triggerDownload(
          `/api/download-zip?${params.toString()}`,
          `${zipBtn.dataset.author || 'threadsave'}-carousel.zip`,
          t('Creating ZIP file…')
        );
      });
    }
  }

  // Use a programmatic anchor click — same-origin Content-Disposition: attachment
  // makes the browser stream the download without navigating away. Works on
  // desktop, Android Chrome, and iOS Safari.
  //
  // Before triggering, we issue a HEAD-like fetch to detect JSON error responses
  // (rate limit, expired CDN URL, etc.) so we can surface the actual error to
  // the user instead of silently triggering a useless download.
  async function triggerDownload(url, suggestedName, msg) {
    showProgress(msg || t('Preparing your download…'));
    try {
      const probe = await fetch(url, { method: 'GET', headers: { Range: 'bytes=0-0' } });

      if (!probe.ok) {
        let errMsg = `Download failed (${probe.status}).`;
        try {
          const data = await probe.json();
          if (data && data.error) errMsg = data.error;
        } catch {}
        hideProgress();
        showError(errMsg);
        return;
      }

      const ct = (probe.headers.get('content-type') || '').toLowerCase();
      if (ct.includes('application/json')) {
        let errMsg = t('Download failed.');
        try {
          const data = await probe.json();
          if (data && data.error) errMsg = data.error;
        } catch {}
        hideProgress();
        showError(errMsg);
        return;
      }

      // Cancel the probe stream so we don't waste bandwidth — browser will refetch via the anchor.
      try { probe.body && probe.body.cancel && probe.body.cancel(); } catch {}
    } catch (err) {
      // Network error before the server even responded; still try the anchor.
    }

    const a = document.createElement('a');
    a.href = url;
    a.rel = 'noopener';
    a.download = suggestedName || '';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      hideProgress();
    }, 4000);
  }
})();
