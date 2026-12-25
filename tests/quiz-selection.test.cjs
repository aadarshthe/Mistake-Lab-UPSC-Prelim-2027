const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = p => fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const exam = read('js/03-exam-and-reports.js');
const mistake = read('js/07-smart-practice.js');
const conf = read('js/32-quick-confidence.js');
const line = (s,prefix) => s.split('\n').find(l=>l.startsWith(prefix));
function choice(selected) {
  return {className:selected?'':'alt',style:{display:'block'},attrs:{},
    classList:{contains(c){return this.owner.className.split(/\s+/).includes(c)}},
    setAttribute(k,v){this.attrs[k]=v}};
}
function buttonsFor(answer) {
  return Array.from({length:4},(_,i)=>{const b=choice(i===answer);b.classList.owner=b;return b;});
}
test('actual timed-question wrapper exposes only selected answer, including changes and clearing',()=>{
  let buttons;
  const question={querySelectorAll:()=>buttons};
  const el={querySelectorAll:()=>[{querySelectorAll:()=>[]},question]};
  const ctx=vm.createContext({$:()=>el,persistLive:()=>{},drawQuestion:()=>{}});
  vm.runInContext(line(exam,'const baseDraw=drawQuestion;'),ctx);
  for(const answer of [undefined,0,2,undefined,3]){
    buttons=buttonsFor(answer);
    vm.runInContext('drawQuestion()',ctx);
    assert.deepEqual(buttons.map(b=>b.className.includes('selected')),[0,1,2,3].map(i=>i===answer));
    assert.deepEqual(buttons.map(b=>b.attrs['aria-pressed']),[0,1,2,3].map(i=>String(i===answer)));
  }
});
test('actual practice and mistake quiz render selection, correct and incorrect feedback',()=>{
  const q={text:'Test?',opts:['One','Two','Three','Four'],key:1,topic:'Test',explanation:'Explanation'};
  const smart={quiz:[q],index:0,answers:{0:2},checked:{}};
  const mb={quiz:[q],index:0,answers:{0:1}};
  const host={innerHTML:''};
  const ctx=vm.createContext({smart,mb,$:()=>host,letters:['A','B','C','D'],esc:s=>s});
  vm.runInContext(line(exam,'function drawPractice()')+'\n'+line(mistake,'function mbQuestion()'),ctx);
  vm.runInContext('drawPractice()',ctx);
  assert.match(host.innerHTML,/class="choice selected" aria-pressed="true"[^>]*>C\. Three/);
  assert.equal((host.innerHTML.match(/aria-pressed="true"/g)||[]).length,1);
  smart.checked[0]=true;
  vm.runInContext('drawPractice()',ctx);
  assert.match(host.innerHTML,/class="choice good" aria-pressed="false"/);
  assert.match(host.innerHTML,/class="choice bad" aria-pressed="true"/);
  vm.runInContext('mbQuestion()',ctx);
  assert.match(host.innerHTML,/class="choice selected" aria-pressed="true"[^>]*>B\. Two/);
});
test('actual confidence controller updates one pressed state and clears correctly',()=>{
  const levels=['High','Medium','Low','Guess','Random',''];
  const buttons=levels.map(v=>({dataset:{ml46Confidence:v},attrs:{},setAttribute(k,val){this.attrs[k]=val;}}));
  const handlers={};
  const active={confidence:{}};
  const ctx=vm.createContext({active,idx:0,tab:'exam',window:{},persistLive:()=>{},$:()=>({querySelector:()=>({querySelectorAll:()=>buttons})}),document:{addEventListener:(event,cb)=>handlers[event]=cb}});
  vm.runInContext(conf,ctx);
  assert.match(ctx.window.ml46Confidence(active,0),/data-ml46-confidence="" aria-pressed="true"/);
  for(const v of ['High','Low','']){
    handlers.click({target:{closest:()=>buttons.find(b=>b.dataset.ml46Confidence===v)}});
    assert.deepEqual(buttons.map(b=>b.attrs['aria-pressed']),levels.map(l=>String(l===v)));
    assert.equal(active.confidence[0],v||undefined);
  }
});
test('stylesheet contract excludes choices from global orange rule and loads light-only overrides after mobile styles',()=>{
  const html=read('index.html'), editorial=read('css/editorial.css'), css=read('css/quiz-selection.css');
  assert.match(editorial,/button:not\(\.alt\):not\(\.heat-cell\):not\(\.danger\):where\(:not\(\.choice\):not\(\[data-ml46-confidence\]\)\)/);
  assert.ok(html.indexOf('css/quiz-selection.css')>html.indexOf('css/mobile-web.css'));
  assert.match(css,/button\.choice:not\(\.selected,\.good,\.bad\)[\s\S]*?aria-pressed=false\]\s*\{\s*background: #f8f5ef/);
  assert.match(css,/button\.choice\.selected:not\(\.good,\.bad\)[\s\S]*?aria-pressed=true\]\s*\{\s*background: #e5efff/);
  assert.match(css,/button\.choice\.selected:not\(\.good,\.bad\)::after/);
  assert.match(css,/button\.choice\.good\s*\{\s*background: #e5f3e9/);
  assert.match(css,/button\.choice\.bad\s*\{\s*background: #f8e0dc/);
  for (const rule of css.replace(/\/\*[\s\S]*?\*\//g,'').matchAll(/([^{}]+)\{[^{}]+\}/g)) {
    for (const selector of rule[1].split(/,(?![^()]*\))/)) assert.match(selector.trim(),/^body:not\(\.dark\)/);
  }
  // WCAG contrast calculation for the chosen fixed color pairs.
  function lum(hex){const parts=hex.match(/\w\w/g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return parts[0]*.2126+parts[1]*.7152+parts[2]*.0722;}
  const contrast=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
  for(const [a,b] of [['25231f','f8f5ef'],['123e86','e5efff'],['22563a','e5f3e9'],['842e27','f8e0dc']]) assert.ok(contrast(a,b)>=4.5);
});
