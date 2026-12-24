'use strict';

module.exports = {
  path: '/does-threads-show-who-viewed-your-profile',
  published: '2026-12-24',
  lang: 'en',
  title: 'Does Threads Show Who Viewed Your Profile? | Threads Download',
  ogTitle: 'Does Threads Show Who Viewed Your Profile?',
  description: 'No. Threads counts profile views but never shows names. See where to find your own count, what people can see about you, and why viewer apps cannot help.',
  breadcrumb: 'Does Threads show who viewed your profile?',
  schemaType: 'Article',
  eyebrow: 'Threads privacy • Short answer first',
  h1: 'Does Threads show who viewed your profile?',
  subhead: 'No. Threads can tell you how many times your profile was viewed, but not who viewed it. The people you look at do not get your name either.',
  body: `
<h2>What Threads does show</h2>
<table>
  <thead><tr><th>What happens</th><th>What the other person sees</th></tr></thead>
  <tbody>
    <tr><td>You open their profile</td><td>Nothing with your name. It can only add to a total.</td></tr>
    <tr><td>You read their post</td><td>Nothing with your name. The post has a view count.</td></tr>
    <tr><td>You like, reply, repost, quote or follow</td><td>Your name.</td></tr>
    <tr><td>You read their direct message</td><td>That you have seen it, unless you switch read receipts off.</td></tr>
    <tr><td>You are online with activity status on</td><td>That you are active. You can switch this off.</td></tr>
  </tbody>
</table>

<h2>How to see your own profile views</h2>
<ol>
  <li>Open your profile in the Threads app.</li>
  <li>Tap the insights icon at the top left. On a computer, go to <code>threads.com/insights</code>.</li>
  <li>Look at the views for the period you want. You get totals and, once enough people follow you, groups such as country and age. You do not get names.</li>
</ol>
<p>Meta describes the number the same way in its <a href="https://developers.facebook.com/docs/threads/insights/" target="_blank" rel="noopener noreferrer">Threads insights documentation</a>: profile views are the number of times your profile was viewed. Nothing in that list identifies a viewer.</p>

<h2>Can an app show who viewed your Threads profile?</h2>
<p>We found no official way for an app to do it. The insights Meta offers to outside apps have the count and no names, so an app that promises a list of viewers has no official source for it. Do not give one your Threads or Instagram password.</p>

<h2>Does this site tell anyone you looked at a post?</h2>
<p>No. When you paste a link above, our server opens the public post without any Threads account. You never log in here, so there is no account name to pass on.</p>
<p>Next question: <a href="/does-threads-notify-screenshots">does Threads notify people when you screenshot or save a post?</a></p>
`,
  faq: [
    ['Can someone tell if I looked at their Threads profile?', 'Not from Threads. It does not name profile viewers. They will see your name if you like, reply, repost, quote or follow.'],
    ['Can I see who viewed my Threads post?', 'No. A post shows how many views it has, not who they came from. You can see who liked it and who replied.'],
    ['Do ghost posts show who viewed them?', 'No. Meta says only the person who posted a ghost post can see who liked and replied to it. It does not mention a list of viewers.'],
    ['Does a private Threads profile show who viewed it?', 'No. A private profile limits who can read your posts. It does not add a list of viewers.']
  ]
};
