const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:430,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.route(/googleapis|gstatic/,r=>r.fulfill({contentType:'text/css',body:''}));
await p.goto('file:///home/claude/index.html');await p.waitForTimeout(1500);
// per-exam name
await p.fill('#candname','Default Me');await p.locator('#candname').dispatchEvent('change');
await p.click('[data-x=XAT]');await p.waitForTimeout(300);
console.log('xat name prefill',await p.inputValue('#candname'));
await p.fill('#candname','XAT Rohan');await p.locator('#candname').dispatchEvent('change');
await p.evaluate(()=>acts.hub());await p.click('[data-x=CAT]');await p.waitForTimeout(300);
console.log('cat name',await p.inputValue('#candname'));
await p.evaluate(()=>acts.hub());await p.click('[data-x=XAT]');await p.waitForTimeout(300);
console.log('xat name again',await p.inputValue('#candname'));
// CAT: two attempts of same paper with mistakes
await p.evaluate(()=>acts.hub());await p.click('[data-x=CAT]');await p.waitForTimeout(300);
await p.evaluate(()=>acts.sample());
async function attempt(){
  await p.evaluate(()=>{const P=PAPS()[0];V.paperId=P.id;V.mode=defMode();V.scope='all';V.tmv=null;V.untimed=false;V.instant=false;go('instr')});
  await p.click('[data-act=begin]');await p.waitForTimeout(150);
  await p.evaluate(()=>{X.qs.forEach((s,i)=>{s.v=1;s.ans=(X.paper.questions[i].type==='mcq'?0:'999')});submitExam()});await p.waitForTimeout(300);
}
await attempt();await p.waitForTimeout(1100);await attempt();
await p.evaluate(()=>{aiAsk=async()=>'Hence the answer is 6.'});
const ids=await p.evaluate(()=>store.attempts.map(a=>a.id+'|'+a.date));
console.log('attempts',ids.length);
// open older attempt review, ask AI on a question
await p.evaluate(()=>{const old=[...store.attempts].sort((a,b)=>a.date-b.date)[0];go('analysis',{analysisId:old.id,tab:'review',filter:'all',secFilter:'all'})});await p.waitForTimeout(300);
await p.locator('details.rev').first().locator(':scope > summary').click();
await p.locator('details.rev').first().locator('[data-m=explain]').click();await p.waitForTimeout(500);
console.log('old attempt shows AI',await p.locator('details.rev').first().locator('.qo .sol').count());
// newer attempt review should show same AI
await p.evaluate(()=>{const nw=[...store.attempts].sort((a,b)=>b.date-a.date)[0];go('analysis',{analysisId:nw.id,tab:'review',filter:'all',secFilter:'all'})});await p.waitForTimeout(300);
await p.locator('details.rev').first().locator(':scope > summary').click();
console.log('new attempt shows AI',await p.locator('details.rev').first().locator('.qo .sol').count());
// notebook
await p.evaluate(()=>go('notebook'));await p.waitForTimeout(300);
await p.locator('details.nbr').first().locator(':scope > summary').click();
console.log('notebook has ask block',await p.locator('details.nbr[open] .qai').count(),'AI results',await p.locator('details.nbr[open] .qo .sol').count());
// revision
await p.evaluate(()=>go('revision'));await p.waitForTimeout(500);
const k=await p.evaluate(()=>document.querySelectorAll('.rvp details.pdet').length);
await p.evaluate(()=>{document.querySelectorAll('details.pdet').forEach(d=>d.open=true);document.querySelectorAll('.rvp details.rev').forEach(d=>d.open=true)});
console.log('revision ask blocks',await p.locator('.rvp .qai').count(),'with results',await p.locator('.rvp .qai .qo .sol').count());
// ask from revision, check data lands
const before=await p.evaluate(()=>store.attempts.reduce((n,a)=>n+Object.values(a.qai||{}).reduce((m,l)=>m+l.length,0),0));
await p.locator('.rvp .qai').first().locator('[data-m=trick]').click();await p.waitForTimeout(500);
const after=await p.evaluate(()=>store.attempts.reduce((n,a)=>n+Object.values(a.qai||{}).reduce((m,l)=>m+l.length,0),0));
console.log('records before/after',before,after);
// delete from revision removes everywhere
await p.locator('.rvp .qai').first().locator('[data-act=qaidel]').first().click();await p.waitForTimeout(200);
console.log('after delete',await p.evaluate(()=>store.attempts.reduce((n,a)=>n+Object.values(a.qai||{}).reduce((m,l)=>m+l.length,0),0)));
await p.screenshot({path:'rev.png'});
console.log('ERR',errs);await b.close()})();
