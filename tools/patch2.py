import sys
P='/home/claude/cat/cat-mock-desk.html'
s=open('/home/claude/w/backup_v83.html',encoding='utf8').read()
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    if n!=cnt: sys.exit('COUNT %d != %d for: %s'%(n,cnt,old[:100]))
    s=s.replace(old,new)
# per-exam name
rep("const candName=()=>LS.get('cmd.name')||'';","const candName=()=>(EXID&&LS.get('cmd.name.'+EXID))||LS.get('cmd.name')||'';")
rep("if(e.target.id==='candname'){LS.set('cmd.name',e.target.value.trim());toast('Name saved')}","if(e.target.id==='candname'){LS.set(EXID?'cmd.name.'+EXID:'cmd.name',e.target.value.trim());toast(EXID?'Name saved for '+EXC().name:'Default name saved')}")
i=s.index('id="candname" value="${esc(candName())}" placeholder="Your name"')
s=s[:i]+'id="candname" value="${esc(candName())}" placeholder="Your name for ${esc(EXC().name)}"'+s[i+len('id="candname" value="${esc(candName())}" placeholder="Your name"'):]
j=s.index('id="candname" value="${esc(candName())}" placeholder="Your name"')
s=s[:j]+'id="candname" value="${esc(candName())}" placeholder="Default name for all exams"'+s[j+len('id="candname" value="${esc(candName())}" placeholder="Your name"'):]
# exam-aware AI prompts
rep("You are a CAT (Common Admission Test, India) coach.","You are a '+EXC().name+' ('+EXC().full+') coach.")
rep("legitimate CAT shortcut","legitimate '+EXC().name+' shortcut")
rep("an experienced CAT (Common Admission Test, India) coach","an experienced '+EXC().name+' ('+EXC().full+') coach")
rep("data a CAT (Common Admission Test, India) student","data a '+EXC().name+' ('+EXC().full+') student")
# shared AI data
a=s.index("function qaiBlock(A,x){")
NEW=r'''const QKI={sig:null,map:{}};
function qkIndex(){const sig=store.attempts.length+'|'+store.papers.length+'|'+EXID;if(QKI.sig===sig)return QKI.map;
  const map={};[...ATTS()].filter(B=>!B.virtual).sort((a,b)=>b.date-a.date).forEach(B=>{const PB=attPaper(B);B.qs.forEach(x=>{const q=PB&&PB.questions[x.n-1];const k=(q&&q.srcKey)||(B.paperId+':'+x.id);if(!map[k])map[k]={B,x}})});
  QKI.sig=sig;QKI.map=map;return map}
function qkOf(B,y){const PB=attPaper(B),q=PB&&PB.questions[y.n-1];return (q&&q.srcKey)||(B.paperId+':'+y.id)}
/* every AI answer saved for this question in any attempt, so it shows wherever the question opens */
function qaiAll(A,x){let k=null;try{k=starKey(A,x)}catch(e){}
  const seen=new Set(),out=[];const add=l=>(l||[]).forEach(r=>{const u=r.at+'|'+r.m;if(seen.has(u))return;seen.add(u);out.push(r)});
  add((A.qai||{})[x.id]);
  if(k)store.attempts.forEach(B=>{if(B===A||B.virtual||!B.qai)return;Object.keys(B.qai).forEach(id=>{const y=B.qs.find(z=>z.id===id);if(y&&qkOf(B,y)===k)add(B.qai[id])})});
  return out.sort((a,b)=>a.at-b.at)}
function qaiByKey(key){const h=qkIndex()[key];return h?qaiBlock(h.B,h.x):''}
'''
s=s[:a]+NEW+s[a:]
rep("<div class=\"qo\">${qaiOut((A.qai||{})[x.id])}</div></div>`;","<div class=\"qo\">${qaiOut(qaiAll(A,x))}</div></div>`;")
b=s.index("acts.qaidel=t=>{");c=s.index("acts.qai=async t=>{")
s=s[:b]+r'''acts.qaidel=t=>{
  const box=t.closest('.qai');if(!box)return;
  const A=findAtt(box.dataset.aid);if(!A)return;
  const x=A.qs.find(q=>q.id===box.dataset.qid);if(!x)return;
  const at=t.dataset.at;let k=null;try{k=starKey(A,x)}catch(e){}
  [A].concat(store.attempts.filter(B=>B!==A&&B.qai&&!B.virtual)).forEach(B=>{
    if(!B.qai)return;let ch=false;
    Object.keys(B.qai).forEach(id=>{
      if(B===A?id!==x.id:false)return;
      if(B!==A){const y=B.qs.find(z=>z.id===id);if(!y||qkOf(B,y)!==k)return}
      const keep=B.qai[id].filter(r=>String(r.at)!==at);
      if(keep.length!==B.qai[id].length){if(keep.length)B.qai[id]=keep;else delete B.qai[id];ch=true}
    });
    if(ch)saveAtt(B);
  });
  box.querySelector('.qo').innerHTML=qaiOut(qaiAll(A,x));toast('AI result removed');
};
'''+s[c:]
rep("out.innerHTML=qaiOut(A.qai[x.id]);","out.innerHTML=qaiOut(qaiAll(A,x));")
rep("((a.qai||{})[x.id]||[]).forEach(r=>{L.push(","qaiAll(a,x).forEach(r=>{L.push(")
rep("((A.qai||{})[x.id]||[]).forEach(r=>{D.para('AI - '","qaiAll(A,x).forEach(r=>{D.para('AI - '")
# notebook row
rep("      ${q.solution?solBlock(q.solution):''}`:''}\n     <div class=\"row\" style=\"margin-top:10px;gap:8px\">${m.disc?","      ${q.solution?solBlock(q.solution):''}`:''}\n     ${m.pool?qaiByKey(m.key):''}\n     <div class=\"row\" style=\"margin-top:10px;gap:8px\">${m.disc?")
# revision row
rep("solBlock(q.solution):''}`:'<div class=\"sub\">The paper was deleted, so the question text is not available.</div>'}</div></details>`};","solBlock(q.solution):''}${qaiByKey(m.key)}`:'<div class=\"sub\">The paper was deleted, so the question text is not available.</div>'}</div></details>`};")
rep('<meta name="app-build" content="2026-11-26.83">','<meta name="app-build" content="2026-11-26.84">')
open(P,'w',encoding='utf8').write(s);print('ok')
