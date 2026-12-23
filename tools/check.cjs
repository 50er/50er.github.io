'use strict';

// Check all local page, image, stylesheet, script and fragment references.
// No network requests. Run after "npm run build".
const fs = require('node:fs');
const path = require('node:path');
const base = path.resolve(__dirname, '..', 'public');
const origin = 'https://50er.github.io';
const errors = [];
const files = new Set();
const pages = new Map();
function walk(folder) {
  for (const ent of fs.readdirSync(folder, { withFileTypes: true })) {
    const name = path.join(folder, ent.name);
    if (ent.isDirectory()) walk(name);
    else if (ent.isFile()) files.add(path.relative(base, name).split(path.sep).join('/'));
  }
}
if (!fs.existsSync(path.join(base, 'index.html'))) throw Error('请先运行 npm run build');
walk(base);
for (const f of files) {
  if (!f.endsWith('.html') || f.startsWith('lib/')) continue;
  const text = fs.readFileSync(path.join(base, f), 'utf8');
  if (!/<title>[^<]+<\/title>/i.test(text)) errors.push(f + ' 没有标题或渲染为空');
  const ids = new Set([...text.matchAll(/\sid="([^"]+)"/gi)].map(m => m[1]));
  pages.set(f, { text, ids });
}
let links = 0, anchors = 0;
for (const [f, { text }] of pages) {
  const all = text.matchAll(/<(a|link|script|img|source)\b[^>]*?\s(?:href|src)\s*=\s*(["'])(.*?)\2/gi);
  for (const [, tag, , raw] of all) {
    const value = raw.trim();
    if (!value) {
      if (tag.toLowerCase() !== 'a') errors.push(f + ' 中的 <' + tag + '> 资源地址为空');
      continue;
    }
    try {
      const url = new URL(value, origin + '/' + f);
      if (url.origin !== origin) continue;
      links++;
      let target = decodeURIComponent(url.pathname).slice(1);
      if (!files.has(target)) target = (target ? target.replace(/\/?$/, '/') : '') + 'index.html';
      if (!files.has(target)) errors.push(f + ' → ' + value);
      if (url.hash && pages.has(target)) {
        anchors++;
        if (!pages.get(target).ids.has(decodeURIComponent(url.hash.slice(1)))) errors.push(f + ' → ' + value);
      }
    } catch (error) { errors.push(f + ' → ' + value + ' (' + error.message + ')'); }
  }
}
console.log(pages.size + ' 个页面，' + links + ' 个站内引用，含 ' + anchors + ' 个锚点。');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('本地链接检查通过。');
}
