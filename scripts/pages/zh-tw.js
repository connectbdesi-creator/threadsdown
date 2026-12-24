'use strict';

const { ALTERNATES } = require('../languages');

module.exports = {
  path: '/zh-tw/',
  lang: 'zh-TW',
  alternates: ALTERNATES,
  title: 'Threads 影片下載（脆影片下載）— 免費下載影片與圖片 | Threads Download',
  ogTitle: 'Threads 影片下載 — Threads Download',
  description: '免費下載公開 Threads（脆）貼文的影片、圖片與輪播內容。貼上連結即可線上儲存，免註冊、免安裝 App、無浮水印。支援 iPhone、Android 與電腦。',
  webApp: { name: 'Threads Download' },
  eyebrow: '免費 • 免註冊 • 無浮水印',
  h1: 'Threads 影片下載',
  subhead: '貼上任何公開 Threads（脆）貼文的連結，即可儲存影片、圖片或整組輪播內容。不需要 App，也不需要帳號。',
  body: `
<h2>如何下載 Threads 影片</h2>
<ol>
  <li>在 Threads App 開啟貼文，點選「⋯」或分享圖示，選擇<strong>複製連結</strong>。</li>
  <li>將連結貼到上方的輸入框，點選<strong>取得</strong>。</li>
  <li>影片請點<strong>下載 MP4</strong>，圖片請點<strong>下載圖片</strong>，多個項目的貼文可點<strong>全部下載 (ZIP)</strong>。</li>
</ol>

<h2>可以下載哪些內容？</h2>
<p>影片、單張圖片，以及輪播貼文（一則貼文中有多張圖片與影片）。檔案以 Threads 儲存的原始畫質下載，不重新壓縮，也不加浮水印。純文字貼文沒有可下載的媒體。</p>

<h2>檔案會存在哪裡？</h2>
<ul>
  <li><strong>Android：</strong>Chrome 會存到「Download」資料夾，幾秒內就會出現在 Google 相簿或圖庫。</li>
  <li><strong>iPhone：</strong>Safari 會存到「檔案」App 的「下載項目」。打開影片，點選分享，再選<strong>儲存影片</strong>，就會存進「照片」App。</li>
  <li><strong>電腦：</strong>瀏覽器的下載資料夾。</li>
</ul>

<h2>安全嗎？</h2>
<p>安全。我們不要求登入，也不會保存你的下載檔案或連結。檔案直接從 Meta 的伺服器傳到你的瀏覽器。我們只使用 Google Analytics 統計造訪人數。</p>

<h2>請尊重創作者</h2>
<p>每則貼文都屬於發文者。儲存下來自己觀看沒有問題，但重新發布或用於商業用途前，請先取得創作者同意。</p>
`,
  faq: [
    ['如何下載 Threads 影片？', '從貼文的「⋯」選單或分享圖示複製連結，貼到本頁，點選「取得」，再點「下載 MP4」。'],
    ['Threads Download 是免費的嗎？', '是的，完全免費。不需要帳號、不需要 App，下載的檔案也沒有浮水印。'],
    ['iPhone 和 Android 可以用嗎？', '可以。任何新版瀏覽器都能使用，包括 iPhone 的 Safari 和 Android 的 Chrome，不需要安裝任何東西。'],
    ['下載的影片有聲音嗎？', '有，只要原始影片有聲音。你拿到的是 Threads 提供的同一個 MP4 檔案，包含音訊。'],
    ['可以一次下載輪播貼文的所有圖片嗎？', '可以。點選「全部下載 (ZIP)」即可把所有圖片和影片打包成一個檔案，也可以逐一下載。'],
    ['為什麼我的 Threads 影片無法下載？', '常見原因：貼文是私人的或已刪除、複製到的是個人檔案連結而不是貼文連結，或預覽開太久導致連結過期。請再點一次「取得」。'],
    ['可以下載私人帳號的貼文嗎？', '不行。私人貼文需要登入，因此只支援公開貼文，我們也從不要求登入。'],
    ['下載次數有限制嗎？', '為防止濫用，每個 IP 每分鐘可查詢 15 則貼文，每 10 分鐘可下載 10 個檔案。一般使用不會達到上限。']
  ]
};
