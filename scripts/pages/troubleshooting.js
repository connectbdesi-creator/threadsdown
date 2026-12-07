'use strict';

module.exports = {
  path: '/threads-video-not-downloading.html',
  lang: 'en',
  title: 'Threads Video Not Downloading? Every Error and How to Fix It | Threads Download',
  ogTitle: 'Threads Video Not Downloading? How to Fix It',
  description: 'Fix Threads videos and photos that will not download: private posts, expired links, text-only posts, in-app browsers and rate limits. Every error message explained.',
  breadcrumb: 'Threads video not downloading',
  schemaType: 'Article',
  eyebrow: 'Troubleshooting • Every error explained',
  h1: 'Threads video not downloading? Here is how to fix it',
  subhead: 'Most failed downloads come from one of five causes: a private post, a link that is not a post link, an expired media link, an in-app browser, or too many requests at once.',
  body: `
<h2>Quick fixes to try first</h2>
<ol>
  <li>Make sure the post is <strong>public</strong>. Open the link in a private browser window where you are not logged in. If you cannot see the post there, it cannot be downloaded.</li>
  <li>Copy the link to the <strong>post</strong>, not the profile. A post link contains <code>/post/</code>, for example <code>threads.com/@name/post/ABC123</code>.</li>
  <li>Click <strong>Get Media</strong> again and download straight away. Media links from Threads expire.</li>
  <li>Open this page in Safari or Chrome, not inside the Threads or Instagram app.</li>
</ol>

<h2>Error messages and what they mean</h2>
<table>
  <thead><tr><th>Message</th><th>Cause</th><th>Fix</th></tr></thead>
  <tbody>
    <tr><td>This post is private or no longer exists.</td><td>The account is private, or the post was deleted.</td><td>Nothing to fix. Only public posts can be downloaded.</td></tr>
    <tr><td>This post requires login.</td><td>Threads hides the post from logged-out visitors (often age-restricted content).</td><td>Not supported. We never ask you to log in.</td></tr>
    <tr><td>This post is text-only.</td><td>The post has no photo or video.</td><td>Copy the caption by hand. If the media is in a reply, copy the reply's own link.</td></tr>
    <tr><td>Could not find a post ID in this URL.</td><td>The link is cut off, or it points to a profile.</td><td>Copy the link again with Copy Link in the post menu.</td></tr>
    <tr><td>The media link has expired.</td><td>The preview was open too long before you clicked download.</td><td>Click Get Media again, then download right away.</td></tr>
    <tr><td>Threads is temporarily blocking this request.</td><td>Threads is limiting traffic from our server.</td><td>Wait about 30 seconds and try again.</td></tr>
    <tr><td>Too many requests.</td><td>You reached 15 lookups per minute or 10 downloads per 10 minutes.</td><td>Wait a few minutes.</td></tr>
    <tr><td>Could not extract media from this post.</td><td>Threads changed its page format.</td><td>Please <a href="/contact.html">tell us</a> which link failed so we can fix it.</td></tr>
  </tbody>
</table>

<h2>The download starts but the file will not open</h2>
<ul>
  <li><strong>iPhone:</strong> the file is in Files &gt; Downloads, not Photos. Open it there and tap Share &gt; Save Video. Full steps: <a href="/download-threads-video-iphone.html">downloading on iPhone</a>.</li>
  <li><strong>Android:</strong> look in Google Photos &gt; Library &gt; Download, or the Files app. Full steps: <a href="/download-threads-video-android.html">downloading on Android</a>.</li>
  <li><strong>A ZIP file:</strong> it must be extracted first. Tap it in Files (iPhone) or choose Extract (Android).</li>
  <li><strong>A .txt file inside the ZIP:</strong> that item was too large for the ZIP (20 MB per file, 100 MB total). Download it on its own.</li>
</ul>

<h2>Still stuck?</h2>
<p>Send the post link through the <a href="/contact.html">contact page</a>. We read every message, and broken links help us keep the downloader working when Threads changes.</p>
`,
  faq: [
    ['Why does Threads Download say a public post is private?', 'Threads sometimes hides posts from logged-out visitors even when the account is public, for example age-restricted posts. Those cannot be downloaded without a login.'],
    ['Why did my Threads download work yesterday but not today?', 'Threads changes its pages from time to time. If many posts fail at once, we are probably updating the downloader. Try again later or contact us.'],
    ['Why is the downloaded video silent?', 'The original video has no sound, or the creator muted it. Threads Download does not remove audio.'],
    ['Can I download a video from a reply or a quoted post?', 'Yes. Open the reply or the quoted post on its own, copy its link, and paste that link.']
  ]
};
