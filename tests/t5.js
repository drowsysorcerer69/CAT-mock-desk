const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const p=await b.newPage({viewport:{width:430,height:900}});
const errs=[];p.on('pageerror',e=>errs.push('PE '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push('CE '+m.text().slice(0,150))});
await p.route(/googleapis|gstatic/,r=>r.fulfill({contentType:'text/css',body:''}));
await p.goto('file:///home/claude/index.html');await p.waitForTimeout(1500);
for(const id of ['CAT','XAT','CMAT','GATE']){
  await p.evaluate(()=>{EXID&&acts.hub()});await p.click(`[data-x=${id}]`);await p.waitForTimeout(250);
  await p.evaluate(()=>acts.sample());
  await p.evaluate(()=>{const P=PAPS()[0];V.paperId=P.id;V.mode=defMode();V.scope='all';V.tmv=null;V.untimed=false;V.instant=false;go('instr')});
  await p.click('[data-act=begin]');await p.waitForTimeout(200);
  await p.evaluate(()=>{X.qs.forEach((s,i)=>{s.v=1;s.ans=i%2?null:(X.paper.questions[i].type==='mcq'?(X.paper.questions[i].multi?3:1):'64')})});
  await p.evaluate(()=>submitExam());await p.waitForTimeout(300);
  for(const v of ['overview','sections','topics','time','review']){await p.evaluate(v=>{V.tab=v;renderAnalysis()},v).catch(e=>errs.push(id+' an '+v+' '+e.message))}
  for(const v of ['home','weak','notebook','practice','combo','papers']){await p.evaluate(v=>{go(v)},v).catch(e=>errs.push(id+' '+v+' '+e.message));await p.waitForTimeout(120)}
  await p.evaluate(()=>go('cat',{cat:'full'})).catch(e=>errs.push(id+' cat '+e.message));
  await p.evaluate(()=>go('home'));await p.waitForTimeout(150);
  if(id==='GATE'||id==='CAT'){await p.waitForTimeout(500);await p.screenshot({path:'home_'+id+'.png'})}
  console.log(id,'ok trk',await p.locator('[data-act=trkopen]').count(),'subj',await p.locator('.subjgrid .subj').count());
}
console.log('ERR',errs);await b.close()})();
