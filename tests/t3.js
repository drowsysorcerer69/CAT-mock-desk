const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:430,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.route(/googleapis|gstatic/,r=>r.fulfill({contentType:'text/css',body:''}));
await p.goto('file:///home/claude/index.html');await p.waitForTimeout(1500);
console.log('hub cards',await p.locator('.xh-card').count(), (await p.locator('.hm-t').innerText()));
await p.screenshot({path:'hub.png'});
console.log('act keys',(await p.evaluate(()=>Object.keys(acts).filter(k=>/next|save|sub|mark|conf|begin|sec/i.test(k)))).join(','));
// GATE
await p.click('[data-x=GATE]');await p.waitForTimeout(500);
console.log('kicker',await p.locator('.hm-k').innerText(),'areas',await p.locator('.subjgrid .subj').count());
await p.evaluate(()=>acts.sample());await p.waitForTimeout(300);
console.log('papers GATE',await p.evaluate(()=>PAPS().length),'msg',await p.evaluate(()=>V.msg&&V.msg.m));
const info=await p.evaluate(()=>{const q=PAPS()[0].questions;return q.map(x=>[x.type,x.multi,x.marks,x.neg,x.ai,x.answer])});
console.log(JSON.stringify(info));
await p.evaluate(()=>{const P=PAPS()[0];V.paperId=P.id;V.mode=defMode();V.scope='all';V.tmv=null;V.untimed=false;V.instant=false;go('instr')});
console.log('instr text',(await p.locator('.instr .sub').first().innerText()).slice(0,80), '|', await p.locator('.instr ol li').nth(2).innerText().then(t=>t.slice(0,60)));
await p.click('[data-act=begin]');await p.waitForTimeout(400);
// answer all via state: use UI for the MSQ question
const N=await p.evaluate(()=>X.paper.questions.length);
for(let i=0;i<N;i++){
  const q=await p.evaluate(()=>X.paper.questions[X.cur]);
  if(q.type==='mcq'&&q.multi){await p.locator('input[data-multi][value="0"]').check();await p.locator('input[data-multi][value="1"]').check();await p.locator('input[data-multi][value="2"]').check();await p.locator('input[data-multi][value="2"]').uncheck();console.log('hdr',await p.locator('.xqhead .mk').innerText())}
  else if(q.type==='mcq'){const k=i===0?3:1;await p.locator(`input[type=radio][value="${k}"]`).check()}
  else {await p.fill('#tita',i===1?'5':'60')}
  await p.click('[data-act=savn]');await p.waitForTimeout(80);
}
console.log('modal?',await p.locator('.dlg h2').count());
await p.evaluate(()=>submitExam());await p.waitForTimeout(500);
const A=await p.evaluate(()=>{const a=store.attempts[0];return {exam:a.exam,score:a.score,max:a.max,items:a.qs.map(x=>[x.status,x.got,x.given])}});
console.log(JSON.stringify(A));
await p.screenshot({path:'gate_an.png'});
console.log('ERR',errs);await b.close()})();
