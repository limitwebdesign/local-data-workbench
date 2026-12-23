// Run with node test.mjs. DOM controls are simulated. No third-party modules.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const code=html.split('<script>')[1].split('</script>')[0];
const elements=new Map();
function getElementById(id){
  if(!elements.has(id))elements.set(id,{value:'',setAttribute(){},focus(){},click(){this.onclick()}});
  return elements.get(id);
}
const scope={document:{getElementById},TextEncoder,TextDecoder,confirm:()=>true};
runInNewContext(code,scope);
const json=x=>JSON.parse(JSON.stringify(x));
const {compareJSON,parseCSV,inspectCSV,markdown}=scope;
assert.equal(compareJSON({x:1,y:0},{y:0,x:1}).length,0);
assert.equal(compareJSON(null,0)[0].path,'');
assert.equal(compareJSON({'x/y~':1},{'x/y~':2})[0].path,'/x~1y~0');
assert.equal(compareJSON([1,2],[1])[0].kind,'removed');
assert.equal(compareJSON({},JSON.parse('{"__proto__":42}'))[0].kind,'added');
assert.deepEqual(json(parseCSV('a,b\r\n"one,two","a""b"\r\n')), [['a','b'],['one,two','a"b']]);
assert.deepEqual(json(parseCSV('a,b\n"one\ntwo",')), [['a','b'],['one\ntwo','']]);
assert.throws(()=>parseCSV('"bad'));
assert.throws(()=>parseCSV('a"bad'));
assert.throws(()=>parseCSV('"a"b'));
assert.throws(()=>markdown(parseCSV('a,b\nc')));
assert.equal(inspectCSV(parseCSV('A,a\n1')).duplicates.length,1);
assert.equal(inspectCSV(parseCSV('A,a\n1')).irregularRecords[0].record,2);
assert.equal(markdown([['city'],['<b>|']]).includes('&lt;b&gt;\\|'),true);
const el=getElementById;
for(const mode of ['json','csv','md']){
  el(mode).click();el('sample').click();
  assert.ok(el('out').textContent.length>0);
  assert.equal(el('save').disabled,false);
  el('clear').click();
  assert.equal(el('save').disabled,true);
}
el('json').click();el('left').value='invalid';el('run').click();
assert.match(el('status').textContent,/Invalid JSON/);
console.log('Workbench checks passed');
