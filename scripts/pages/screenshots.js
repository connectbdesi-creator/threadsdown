'use strict';

module.exports = {
  path: '/does-threads-notify-screenshots',
  published: '2026-12-24',
  lang: 'en',
  title: 'Does Threads Notify Screenshots or Saved Photos? | Threads Download',
  ogTitle: 'Does Threads Notify When You Screenshot or Save a Photo?',
  description: 'No. Threads does not tell people when you screenshot a post, save it or download a photo. See what does send a notification, and what to know about messages.',
  breadcrumb: 'Does Threads notify screenshots?',
  schemaType: 'Article',
  eyebrow: 'Threads privacy • Short answer first',
  h1: 'Does Threads notify when you screenshot or save a photo?',
  subhead: 'No. Threads does not tell the person when you screenshot their post or profile, save the post, or download a photo or video from it.',
  body: `
<h2>What sends a notification and what does not</h2>
<table>
  <thead><tr><th>What you do</th><th>Does the person find out?</th></tr></thead>
  <tbody>
    <tr><td>Screenshot a post, photo or profile</td><td>No</td></tr>
    <tr><td>Record your screen while a video plays</td><td>No</td></tr>
    <tr><td>Save a post with the Save option in Threads</td><td>No. It goes to your own Saved list.</td></tr>
    <tr><td>Download a photo or video with this site</td><td>No. You are not logged in here.</td></tr>
    <tr><td>Like, reply, repost, quote, mention or follow</td><td>Yes, with your name</td></tr>
  </tbody>
</table>

<h2>How sure is this?</h2>
<p>We found no Meta page that answers the question in one line. What Meta does publish points the same way. Its <a href="https://developers.facebook.com/docs/threads/insights/" target="_blank" rel="noopener noreferrer">Threads insights documentation</a> lists what the owner of a post can measure: views, likes, replies, reposts, quotes and shares. Screenshots, saves and downloads are not on that list. We last checked on 24 December 2026.</p>

<h2>What about direct messages?</h2>
<p>We found no announcement of screenshot alerts for Threads messages. Read receipts are a separate thing: the other person can see that you read a message, unless you switch receipts off. Instagram has its own rules for disappearing photos in chats, so do not assume the two apps work the same way.</p>

<h2>Saving the photo instead of a screenshot</h2>
<p>A screenshot is limited to the size of your screen and picks up the app around the picture. To get the image file itself:</p>
<ol>
  <li>Open the post, tap the three dots and choose <strong>Copy Link</strong>.</li>
  <li>Paste the link into the box above and click <strong>Get Media</strong>.</li>
  <li>Click <strong>Download Image</strong>, or <strong>Download MP4</strong> for a video.</li>
</ol>
<p>In our test on 24 December 2026, the two photos in one public post were offered at 1200 × 1600 and 1512 × 2016 pixels. More on this: <a href="/threads-photo-downloader">Threads photo downloader</a>.</p>

<h2>If you want to protect your own posts</h2>
<p>Anyone who can see a post can copy it, and you will not be told. A private profile limits who sees your posts, but approved followers can still take screenshots.</p>
<p>Also asked: <a href="/does-threads-show-who-viewed-your-profile">does Threads show who viewed your profile?</a></p>
`,
  faq: [
    ['Does Threads notify when you save a post?', 'No. The post goes to your own Saved list and the person who posted it is not told.'],
    ['Does Threads notify when you screenshot a profile picture?', 'No. There is no screenshot alert for profiles or profile pictures.'],
    ['Will the creator know if I download their photo here?', 'No. You are not logged in to Threads on this site, so there is no account name to show. The photo still belongs to its creator, so ask before you repost it.'],
    ['Does Threads notify you when someone screenshots your post?', 'No. You cannot find out who took a screenshot of your post, or how many people did.']
  ]
};
