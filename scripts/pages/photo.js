'use strict';

module.exports = {
  path: '/threads-photo-downloader.html',
  lang: 'en',
  title: 'Threads Photo Downloader — Save Threads Images in Full Size | Threads Download',
  ogTitle: 'Threads Photo Downloader — Threads Download',
  description: 'Download photos from any public Threads post in the original resolution. Free Threads image downloader, no signup, no watermark. Works on iPhone, Android and desktop.',
  breadcrumb: 'Threads photo downloader',
  webApp: { name: 'Threads Photo Downloader' },
  eyebrow: 'Free • Full-size images • No watermark',
  h1: 'Threads photo downloader',
  subhead: 'Paste the link to any public Threads post and save its photos in the original resolution Threads stores. Single images and multi-photo posts both work.',
  body: `
<h2>How to download a photo from Threads</h2>
<p>Copy the post link, paste it above, and click <strong>Get Media</strong>. Then click <strong>Download Image</strong>. The photo saves as a JPG in the highest resolution Threads serves for that post.</p>
<ol>
  <li>Open the post in the Threads app or on threads.com.</li>
  <li>Tap the three-dot menu (or the share icon) and choose <strong>Copy Link</strong>.</li>
  <li>Paste the link into the box at the top of this page and click <strong>Get Media</strong>.</li>
  <li>Check the preview, then click <strong>Download Image</strong>. For a post with several photos, download each one or click <strong>Download All as ZIP</strong>.</li>
</ol>

<h2>Why not just take a screenshot?</h2>
<p>A screenshot captures your screen, not the photo. It is cropped to your phone's shape, includes the app interface, and is limited to your screen's resolution. Downloading gets the actual image file the creator uploaded, usually at a higher resolution and without anything drawn over it.</p>

<h2>What resolution do the photos download in?</h2>
<p>Threads stores several sizes of every image. Threads Download picks the largest one available in the post data and passes it to your browser without compressing or resizing it. The exact size depends on what the creator uploaded: Threads does not keep anything larger than that.</p>

<h2>Posts with several photos</h2>
<p>When a post has more than one image, it is a carousel. The downloader shows every image as a tile with its own download button, plus one button that bundles them all into a ZIP. See the <a href="/threads-carousel-downloader.html">Threads carousel downloader</a> page for details.</p>

<h2>Where do the photos go?</h2>
<ul>
  <li><strong>iPhone:</strong> Safari saves to the Downloads folder in the Files app. Open the image and tap Share, then <strong>Save Image</strong>, to put it in Photos. Step-by-step: <a href="/download-threads-video-iphone.html">downloading from Threads on iPhone</a>.</li>
  <li><strong>Android:</strong> Chrome saves to the Download folder, and the image shows in Google Photos or your gallery within a few seconds.</li>
  <li><strong>Desktop:</strong> your browser's normal downloads folder.</li>
</ul>

<h2>Use photos responsibly</h2>
<p>Every image on Threads belongs to the person who posted it. Saving a photo to look at later is fine. Reposting it, editing it, or using it commercially needs the creator's permission.</p>
`,
  faq: [
    ['Can I download Threads photos in HD?', 'Yes. Threads Download saves the largest version of the image that Threads stores, without compression. It cannot be larger than what the creator originally uploaded.'],
    ['Does the photo have a watermark?', 'No. Threads Download adds nothing to the image. You get the same file Threads serves.'],
    ['Can I download a Threads profile picture?', 'Not yet. Threads Download works with post links. Profile pictures are not supported.'],
    ['Can I download photos from a private Threads account?', 'No. Only public posts work, because private posts need a login and we never ask for one.'],
    ['Why is my downloaded photo smaller than expected?', 'The creator probably uploaded a smaller image. Threads only keeps the sizes it received, so the downloaded file is already the largest available.']
  ]
};
