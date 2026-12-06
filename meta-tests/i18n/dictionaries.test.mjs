import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const all=JSON.parse(fs.readFileSync(new URL('../../content/messages.json',import.meta.url),'utf8'));
function shape(value,prefix='') {
  if(Array.isArray(value))return value.flatMap((x,i)=>shape(x,`${prefix}[${i}]`));
  if(value && typeof value==='object')return Object.keys(value).sort().flatMap(key=>shape(value[key],`${prefix}.${key}`));
  return [`${prefix}:${value===null?'null':typeof value}`];
}
function leaves(value) {if(value && typeof value==='object')return Object.values(value).flatMap(leaves);return [value];}
test('all four complete locale dictionaries have identical fields',()=>{
  assert.deepEqual(Object.keys(all).sort(),['en','ja','zh-CN','zh-TW']);
  for(const [locale,data] of Object.entries(all)){
    assert.deepEqual(shape(data),shape(all['zh-TW']),locale);
    assert.ok(leaves(data).every(x=>typeof x!=='string'||x.trim().length>0),locale);
  }
});
test('translation preserves public destinations and stable project IDs',()=>{
  for(const data of Object.values(all)){
    assert.equal(data.contact.groupUrl,'https://t.me/YOUR_GROUP_INVITE');
    assert.deepEqual(data.work.items.map(x=>[x.id,x.url]),all['zh-TW'].work.items.map(x=>[x.id,x.url]));
  }
});
