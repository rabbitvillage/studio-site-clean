import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const messages = JSON.parse(fs.readFileSync(new URL('../content/messages.json', import.meta.url), 'utf8'));
const root = new URL('../dist/client/', import.meta.url);
const siteOrigin = fs.readFileSync(new URL('../lib/site.ts', import.meta.url), 'utf8').match(/siteOrigin = "([^"]+)"/)[1];
const languageTags = {'zh-TW':'zh-Hant','zh-CN':'zh-Hans',en:'en',ja:'ja'};
for (const [locale,lang] of Object.entries(languageTags)) {
  test(`export ${locale}: translated HTML, metadata, contact and assets`,()=>{
    const html=fs.readFileSync(new URL(locale+'/index.html',root),'utf8');
    assert.ok(html.includes(`<html lang="${lang}"`));
    const firstScript = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/);
    assert.ok(firstScript?.[0].startsWith('<script id="studio-history">'), 'Static navigation must register before framework scripts');
    assert.doesNotThrow(() => new vm.Script(firstScript[1]));
    assert.ok(html.includes(messages[locale].metadata.title));
    assert.ok(html.includes(messages[locale].contact.groupNotice));
    assert.ok(html.includes(messages[locale].services.items[0].title));
    assert.ok(html.includes('href="https://t.me/YOUR_GROUP_INVITE"'));
    assert.ok(html.includes(`rel="canonical" href="${siteOrigin}/${locale}/"`));
    for (const language of Object.keys(languageTags)) {
      assert.ok(html.includes(`href="${siteOrigin}/${language}/"`));
    }
    for(const match of html.matchAll(/(?:src|href)="(\/(?:_next|work|brand)\/[^"?]+)(?:\?[^\"]*)?"/g)) {
      assert.ok(fs.existsSync(new URL('.'+match[1],root)), `Missing public asset ${match[1]}`);
    }
  });
}
const entry=fs.readFileSync(new URL('index.html',root),'utf8');
const script=entry.match(/<script>([\s\S]*?)<\/script>/)[1];
for (const [language,saved,expected] of [['ja-JP',null,'ja'],['zh-Hans',null,'zh-CN'],['zh-CN',null,'zh-CN'],['zh-SG',null,'zh-CN'],['zh-HK',null,'zh-TW'],['en-US','ja','ja'],['fr-FR',null,'en']]) {
  test(`entry language ${language}, saved ${saved}`,()=>{
    let destination;
    vm.runInNewContext(script,{navigator:{language},localStorage:{getItem:()=>saved},location:{search:'?project=luma-garden',hash:'#work',replace:value=>destination=value}});
    assert.equal(destination,`/${expected}/?project=luma-garden#work`);
  });
}
test('entry remains navigable without browser storage',()=>{
  let destination;
  vm.runInNewContext(script,{navigator:{language:'en'},localStorage:{getItem:()=>{throw Error('disabled')}},location:{search:'',hash:'',replace:value=>destination=value}});
  assert.equal(destination,'/zh-TW/');
  for(const locale of Object.keys(messages))assert.ok(entry.includes(`href="/${locale}/"`));
});
