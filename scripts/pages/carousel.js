'use strict';

module.exports = {
  path: '/threads-carousel-downloader.html',
  lang: 'en',
  title: 'Threads Carousel Downloader — Save All Photos & Videos as ZIP | Threads Download',
  ogTitle: 'Threads Carousel Downloader — Threads Download',
  description: 'Download every photo and video from a Threads carousel post in one click. Save items one by one or all together as a ZIP. Free, no signup, no watermark.',
  breadcrumb: 'Threads carousel downloader',
  webApp: { name: 'Threads Carousel Downloader' },
  eyebrow: 'Free • Photos and videos • No watermark',
  h1: 'Threads carousel downloader',
  subhead: 'Save every photo and video from a multi-item Threads post. Pick the items you want, or download the whole carousel as one ZIP file.',
  body: `
<h2>How to download a whole Threads carousel</h2>
<p>Paste the post link above and click <strong>Get Media</strong>. Threads Download detects the carousel and shows every item. Click <strong>Download All as ZIP</strong> to get them all in one file, or use the button under any single item.</p>
<ol>
  <li>Copy the link of the carousel post from the Threads app or threads.com.</li>
  <li>Paste it into the box at the top of this page and click <strong>Get Media</strong>.</li>
  <li>Click <strong>Download All as ZIP</strong>, or download individual photos and videos.</li>
  <li>Open the ZIP. Every item is numbered in the order it appears in the post.</li>
</ol>

<h2>Mixed carousels with photos and videos</h2>
<p>A Threads carousel can mix images and videos. Each item is detected on its own: photos download as JPG, videos as MP4, and both go into the same ZIP. Nothing is converted or re-encoded.</p>

<h2>Opening the ZIP on your phone</h2>
<ul>
  <li><strong>iPhone and iPad:</strong> the ZIP saves to Files &gt; Downloads. Tap it once and iOS unzips it into a folder next to it. Open a photo or video and tap Share to save it to Photos.</li>
  <li><strong>Android:</strong> open the Files app (or Files by Google), find the ZIP in Downloads, and tap <strong>Extract</strong>.</li>
  <li><strong>Windows and Mac:</strong> double-click the ZIP.</li>
</ul>
<p>If you only need two or three items, downloading them one by one skips the unzipping step.</p>

<h2>Limits</h2>
<p>A single ZIP holds up to 20 items. Each file in it can be up to 20 MB and the whole ZIP up to 100 MB, so a long video may be left out of the ZIP with a note explaining why. Download that video on its own with its own button. To protect the service, each IP address can build 3 ZIPs per 10 minutes.</p>
`,
  faq: [
    ['How many items can I download from one carousel?', 'Up to 20 items go into one ZIP. Every item also has its own download button.'],
    ['Are the carousel items downloaded in order?', 'Yes. Files are numbered in the same order they appear in the post.'],
    ['Can I download just one photo from a carousel?', 'Yes. Every item has its own download button, so you can save only the ones you want.'],
    ['Why did my ZIP download fail?', 'Media links from Threads expire after a while. If you left the preview open for a long time, click Get Media again and retry. You may also have hit the limit of 3 ZIPs per 10 minutes.'],
    ['Does the ZIP include the post caption?', 'No. The ZIP contains only the photos and videos. You can copy the caption from the preview.']
  ]
};
