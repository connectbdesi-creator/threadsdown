'use strict';

module.exports = {
  path: '/threads-to-mp4',
  published: '2026-12-24',
  lang: 'en',
  title: 'Threads to MP4: Save a Threads Video as an MP4 File | Threads Download',
  ogTitle: 'Threads to MP4: Save a Threads Video as an MP4 File',
  description: 'Turn a Threads link into an MP4 file with sound. Paste the link, click Get Media, then Download MP4. No conversion, no app. See the size and format you get.',
  breadcrumb: 'Threads to MP4',
  webApp: { name: 'Threads to MP4' },
  eyebrow: 'Free • MP4 with sound • No conversion',
  h1: 'Threads to MP4',
  subhead: 'Paste the link to a public Threads post, click Get Media, then Download MP4. Threads already stores its videos as MP4, so nothing is converted and no quality is lost.',
  body: `
<h2>How to save a Threads video as MP4</h2>
<ol>
  <li>Open the post in Threads, tap the three dots and choose <strong>Copy Link</strong>.</li>
  <li>Paste the link into the box above and click <strong>Get Media</strong>.</li>
  <li>Click <strong>Download MP4</strong>. If the post has several videos or photos, each one has its own button.</li>
</ol>

<h2>What is in the MP4 file?</h2>
<p>We downloaded a video from a public Threads post on 24 December 2026 and checked the file:</p>
<table>
  <thead><tr><th>Detail</th><th>Our test file</th></tr></thead>
  <tbody>
    <tr><td>Length</td><td>24 seconds</td></tr>
    <tr><td>File size</td><td>1.9 MB</td></tr>
    <tr><td>Resolution</td><td>720 × 900 pixels</td></tr>
    <tr><td>Video format</td><td>H.264</td></tr>
    <tr><td>Sound</td><td>AAC, included in the file</td></tr>
  </tbody>
</table>
<p>H.264 video with AAC sound plays on iPhones, Android phones, Windows and Mac without extra software. Your file will differ in size and resolution, because that depends on what the creator uploaded.</p>

<h2>Can I get 1080p or 4K?</h2>
<p>Only if Threads has it. We pick the largest version Threads offers for that post and pass it on unchanged. A tool that promises a higher resolution than that is stretching the picture, which does not add detail.</p>

<h2>Can I get an MP3 instead?</h2>
<p>Not here. We only save the MP4. If you need the sound alone, download the MP4 first and export the audio with a video editor or a player such as VLC. Music in a post usually belongs to someone else, so check before you reuse it.</p>

<h2>Where is my MP4?</h2>
<ul>
  <li><strong>iPhone:</strong> in the Files app under Downloads. Here is how to <a href="/download-threads-video-iphone">move it to Photos</a>.</li>
  <li><strong>Android:</strong> in the Download folder. See the <a href="/download-threads-video-android">Android steps</a>.</li>
  <li><strong>Computer:</strong> in your browser's downloads folder.</li>
</ul>
<p>No file, or an error? See <a href="/threads-video-not-downloading">Threads video not downloading</a>.</p>
`,
  faq: [
    ['Does the MP4 have sound?', 'Yes, if the video on Threads has sound. The sound is part of the MP4, so there is nothing to merge.'],
    ['Is there a watermark on the MP4?', 'We add none. You get the file as Threads serves it.'],
    ['Can I convert a Threads GIF to MP4?', 'No. GIFs from the Threads GIF picker are not supported. Videos, photos and carousels are.'],
    ['Does it work with threads.net and threads.com links?', 'Yes. Both work, and so do short /t/ links.']
  ]
};
