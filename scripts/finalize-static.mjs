import { existsSync, readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import path from 'node:path';

const languages = ['zh-TW', 'zh-CN', 'en', 'ja'];
const output = ['dist/client', 'out'].find(p => existsSync(path.join(p, 'zh-TW.html')) || existsSync(path.join(p, 'zh-TW/index.html')));
if (!output) throw new Error('Expected exported language pages.');
for (const language of languages) {
  const flat = path.join(output, language + '.html');
  const folder = path.join(output, language);
  const page = existsSync(flat) ? flat : path.join(folder, 'index.html');
  const markup = readFileSync(page, 'utf8');
  const history = markup.match(/<script id="studio-history">[\s\S]*?<\/script>/)?.[0];
  if (!history) throw new Error(`Missing history bootstrap: ${language}`);
  // Module scripts can be hoisted by the exporter. Register static navigation
  // first even when those modules are already cached in the visitor's browser.
  writeFileSync(page, markup.replace(history, '').replace(/<head[^>]*>/, head => head + history));
  if (existsSync(flat)) { mkdirSync(folder, { recursive: true }); copyFileSync(flat, path.join(folder, 'index.html')); }
  if (!existsSync(path.join(folder, 'index.html'))) throw new Error(`Missing export: ${language}`);
}
const brandHead = '<link rel="icon" type="image/png" sizes="32x32" href="/brand/favicon-32.png"><link rel="icon" type="image/png" sizes="48x48" href="/brand/favicon-48.png"><link rel="shortcut icon" href="/favicon.ico"><link rel="apple-touch-icon" sizes="180x180" href="/brand/apple-touch-icon.png">';
const brandImage = '<img src="/brand/rabbit-mark.png" width="72" height="72" alt="" style="display:block;object-fit:contain" />';
const html = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>兔子接案所 · Rabbit Studio</title>${brandHead}<style>body{font:18px/1.7 system-ui;background:#faf5ee;color:#382e29;max-width:40rem;margin:20vh auto;padding:2rem}a{color:#9c432b;margin-right:2rem}</style></head><body>${brandImage}<h1>兔子接案所 · Rabbit Studio</h1><p><a href="/zh-TW/" lang="zh-Hant">繁體中文</a><a href="/zh-CN/" lang="zh-Hans">简体中文</a><a href="/en/" lang="en">English</a><a href="/ja/" lang="ja">日本語</a></p><script>try{var saved=localStorage.getItem('rabbit-studio-language');var browser=navigator.language.toLowerCase();var detected=browser.startsWith('ja')?'ja':browser.startsWith('zh')?(/hans|cn|sg/.test(browser)?'zh-CN':'zh-TW'):'en';var lang=['zh-TW','zh-CN','en','ja'].includes(saved)?saved:detected;location.replace('/'+lang+'/'+location.search+location.hash)}catch(e){location.replace('/zh-TW/'+location.search+location.hash)}</script></body></html>`;
writeFileSync(path.join(output, 'index.html'), html);
writeFileSync(path.join(output, '404.html'), '<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>404 · Rabbit Studio</title>' + brandHead + '</head><body style="font:18px/1.7 system-ui;background:#faf5ee;color:#382e29;padding:10vh 8vw">' + brandImage + '<h1>404</h1><section lang="zh-Hant"><h2>找不到這個頁面</h2><a href="/zh-TW/">回到首頁</a></section><section lang="zh-Hans"><h2>找不到这个页面</h2><a href="/zh-CN/">返回首页</a></section><section lang="en"><h2>Page not found</h2><a href="/en/">Back to home</a></section><section lang="ja"><h2>ページが見つかりません</h2><a href="/ja/">ホームへ戻る</a></section></body></html>');
console.log(`Static website ready: ${output}`);
