const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:430,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));
await p.route(/googleapis|gstatic/,r=>r.fulfill({contentType:'text/css',body:''}));
await p.goto('file:///home/claude/index.html');await p.waitForTimeout(1500);
console.log('full str',await p.locator('.xh-full').allInnerTexts());
// CAT: sample, take, ensure behaves
await p.click('[data-x=CAT]');await p.waitForTimeout(300);
await p.evaluate(()=>acts.sample());
console.log('CAT papers',await p.evaluate(()=>PAPS().length),'areas',await p.evaluate(()=>AREAS.join()), 'neg',await p.evaluate(()=>PAPS()[0].questions.map(q=>q.marks+'/'+q.neg).join(' ')));
// XAT
await p.evaluate(()=>acts.hub());await p.waitForTimeout(200);
await p.click('[data-x=XAT]');await p.waitForTimeout(300);
console.log('XAT papers before',await p.evaluate(()=>PAPS().length));
await p.evaluate(()=>acts.sample());
console.log('XAT papers',await p.evaluate(()=>PAPS().length),'all',await p.evaluate(()=>store.papers.length),'areas',await p.evaluate(()=>AREAS.join()));
// attempt: answer only first 2 Qs, skip rest (6 unattempted in part1 beyond 12? only 5 non-GK blank). Make pen testable by lowering free
await p.evaluate(()=>{EXAMS.XAT.pen.free=2;const P=PAPS()[0];V.paperId=P.id;V.mode=defMode();V.scope='all';V.tmv=null;V.untimed=false;V.instant=false;go('instr')});
await p.click('[data-act=begin]');await p.waitForTimeout(300);
await p.locator('input[type=radio][value="2"]').check();await p.click('[data-act=savn]');
await p.waitForTimeout(100);
await p.evaluate(()=>submitExam());await p.waitForTimeout(500);
const A=await p.evaluate(()=>{const a=store.attempts[0];return {exam:a.exam,score:a.score,max:a.max,items:a.qs.map(x=>[x.status,x.got,x.pen||0])}});
console.log(JSON.stringify(A));
console.log('insight',await p.locator('.ins li b').allInnerTexts());
console.log('XAT atts',await p.evaluate(()=>ATTS().length));
await p.evaluate(()=>acts.hub());await p.waitForTimeout(200);
console.log('stats',await p.locator('.xh-st').allInnerTexts());
await p.click('[data-x=CMAT]');await p.waitForTimeout(300);
console.log('CMAT atts',await p.evaluate(()=>ATTS().length),'papers',await p.evaluate(()=>PAPS().length),'hist chip');
await p.click('[data-x=CMAT]').catch(()=>{});
console.log('ERR',errs);await b.close()})();
