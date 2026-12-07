'use strict';

// Every language version of the homepage. Used for hreflang on each of them.
// When you add a language: add it here, add a page in pages/, add UI strings in
// build-pages.js and public/js/app.js, and add it to public/sitemap.xml.
const LANGS = [
  ['en', '/', 'English'],
  ['hi', '/hi/', 'हिन्दी'],
  ['id', '/id/', 'Bahasa Indonesia'],
  ['es', '/es/', 'Español'],
  ['pt', '/pt/', 'Português'],
  ['vi', '/vi/', 'Tiếng Việt'],
  ['ja', '/ja/', '日本語'],
  ['ko', '/ko/', '한국어'],
  ['zh-TW', '/zh-tw/', '繁體中文']
];

const ALTERNATES = [...LANGS.map(([lang, href]) => [lang, href]), ['x-default', '/']];

module.exports = { LANGS, ALTERNATES };
