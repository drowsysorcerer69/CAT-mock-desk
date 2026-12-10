import re,sys
P='/home/claude/cat/cat-mock-desk.html'
s=open('/home/claude/w/backup_v82.html',encoding='utf8').read()
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    if n!=cnt: sys.exit('COUNT %d != %d for: %s'%(n,cnt,old[:90]))
    s=s.replace(old,new)

# ---------- 1. r1 + FRAC
rep("const r1=n=>Math.round(n*10)/10;","let FRAC=false;const r1=n=>FRAC?Math.round(n*100)/100:Math.round(n*10)/10;")

# ---------- 2. registry (before paper parsing)
REG=r'''/* ---------- exam registry: every exam has its own areas, marking, timing and prompt ---------- */
const ML=m=>{const a=[];for(let k=0;k<12;k++)if((m>>k)&1)a.push(String.fromCharCode(65+k));return a.join(', ')};
const mlet=ML;
const bon=(v,k,q)=>q&&q.multi?(v!=null&&v!==''&&!!((v>>k)&1)):k===v;
const EXAMS={
 CAT:{id:'CAT',name:'CAT',full:'Common Admission Test',field:'MBA · IIMs and other top B-schools',tint:'--accent-soft',mode:'cat',marks:3,secMin:40,tracker:true,frac:false,
  negOf:m=>1,areas:[['VARC','VA / RC'],['DILR','DILR'],['QA','Quant']],
  nameRe:{VARC:/varc|verbal|reading|\brc\b|\bva\b/i,DILR:/dilr|lrdi|data|logic|interpret/i,QA:/quant|\bqa\b|arithmetic|algebra|geometry/i},
  topicRe:{VARC:/comprehension|jumble|summar|odd sentence|completion|vocab|grammar|inference|passage/i,DILR:/table|graph|chart|arrangement|seating|puzzle|caselet|venn|network|schedul|tournament|games|bar |pie|set\b/i,QA:/algebra|geometry|arith|number|percent|ratio|profit|time|speed|work|mixture|permut|probab|progress|logarithm|equation|mensur|trigon|interest|average|inequal|function|quadratic|partnership|simple|compound|combinat/i},
  secs:[['VARC',40,24],['DILR',40,20],['QA',40,22]],
  pattern:'3 sections · 66 questions · 120 min · sectional timing',marking:'+3 correct · −1 wrong MCQ · no penalty on type-in answers',
  catDesc:{full:'Complete CAT papers with all three sections, timed like the real exam.',sectional:'One section at a time, with its own 40 minute clock.',topic:'Short drills on one area: VA / RC, DILR or Quant.'},
  modeLabel:'CAT sectional timing',
  rule:'Multiple-choice answers lose the stated negative marks when wrong. Type-in answers carry no negative marks unless the paper says so.'},
 XAT:{id:'XAT',name:'XAT',full:'Xavier Aptitude Test',field:'MBA · XLRI and XAT-accepting B-schools',tint:'--good-soft',mode:'free',marks:1,secMin:45,tracker:true,frac:true,
  negOf:m=>0.25,areas:[['VALR','Verbal & Logical'],['DM','Decision Making'],['QADI','Quant & DI'],['GK','General Knowledge']],
  nameRe:{VALR:/valr|verbal|logical|reading|\bva\b/i,DM:/decision|\bdm\b/i,QADI:/qadi|quant|\bqa\b|\bdi\b|data/i,GK:/general knowledge|\bgk\b|awareness/i},
  topicRe:{GK:/general knowledge|\bgk\b|current affairs|static|business|economy|polity|history|geograph|sports|award|constitution|corporate|banking|awareness|science/i,DM:/decision|dilemma|ethic|stakeholder|judg|situation|case study/i,QADI:/algebra|geometry|arith|number|percent|ratio|profit|time|speed|work|mixture|permut|probab|progress|logarithm|equation|mensur|trigon|interest|average|inequal|function|quadratic|data|table|graph|chart|\bdi\b|interpret|quant|venn|set\b/i,VALR:/comprehension|reading|\brc\b|grammar|vocab|jumble|summar|odd|critical|inference|para|sentence|syllog|logic|deduction|arrangement|puzzle|verbal|analogy|idiom|fill/i},
  secs:[['Verbal & Logical Ability',60,26],['Decision Making',45,21],['Quant & Data Interpretation',65,28],['General Knowledge',10,20]],
  pen:{free:12,per:0.1,skip:/general knowledge|\bgk\b/i},
  pattern:'4 sections · 95 questions · 180 min · one timer for Part 1',marking:'+1 correct · −0.25 wrong · −0.10 per unattempted question beyond 12 (GK has no negative)',
  catDesc:{full:'Full XAT papers: Verbal & Logical, Decision Making, Quant & DI and GK.',sectional:'One XAT section at a time with its own timer.',topic:'Short drills on one area: Verbal & Logical, Decision Making, Quant & DI or GK.'},
  modeLabel:'Sectional timing',
  rule:'Each correct answer gives +1 and each wrong answer costs 0.25. In the real XAT, every unattempted question beyond the first 12 in Part 1 costs 0.10, and this mock applies the same rule. GK has no negative marking. Check the official XAT notification for the latest limits.'},
 CMAT:{id:'CMAT',name:'CMAT',full:'Common Management Admission Test',field:'MBA · NTA, AICTE-approved colleges',tint:'--warn-soft',mode:'free',marks:4,secMin:36,tracker:true,frac:false,
  negOf:m=>1,areas:[['QTDI','Quant & DI'],['LR','Logical Reasoning'],['LC','Language'],['GA','Gen. Awareness'],['IE','Innovation & Ent.']],
  nameRe:{IE:/innovation|entrepreneur|\bie\b/i,GA:/general aware|\bga\b|\bgk\b|general know/i,LC:/language|comprehension|\blc\b|verbal|english/i,LR:/logical|\blr\b|reasoning/i,QTDI:/quant|\bqt|data interp|\bdi\b|mathem/i},
  topicRe:{IE:/innovation|entrepreneur|startup|start-up|business model|venture|funding|design thinking|intellectual property|\bmvp\b/i,GA:/general|current affairs|static|polity|history|geograph|economy|business|sports|award|science|\bgk\b|awareness/i,LC:/comprehension|grammar|vocab|jumble|summar|sentence|idiom|synonym|antonym|cloze|error|passage|reading|verbal/i,LR:/reasoning|arrangement|seating|puzzle|syllog|blood|coding|direction|series|venn|logic|deduct|critical/i,QTDI:/algebra|geometry|arith|number|percent|ratio|profit|time|speed|work|mixture|permut|probab|progress|logarithm|equation|mensur|trigon|interest|average|inequal|function|quadratic|data|table|graph|chart|\bdi\b|interpret|quant/i},
  secs:[['Quant & Data Interpretation',36,20],['Logical Reasoning',36,20],['Language Comprehension',36,20],['General Awareness',36,20],['Innovation & Entrepreneurship',36,20]],
  pattern:'5 sections · 100 questions · 180 min · free navigation',marking:'+4 correct · −1 wrong · no penalty for unattempted',
  catDesc:{full:'Full CMAT papers: five sections of 20 questions, 3 hours, free movement.',sectional:'One CMAT section at a time.',topic:'Short drills on one area: Quant & DI, Reasoning, Language, GA or Innovation.'},
  modeLabel:'Sectional timing',
  rule:'Each correct answer gives +4 and each wrong answer costs 1. Unattempted questions carry no penalty. All five sections count and there is no sectional time limit.'},
 GATE:{id:'GATE',name:'GATE BT',full:'GATE Biotechnology',field:'M.Tech · PhD · PSU recruitment',tint:'--mark-soft',mode:'free',marks:1,secMin:60,tracker:false,frac:true,
  negOf:m=>Math.round(m/3*10000)/10000,areas:[['GA','Gen. Aptitude'],['EM','Engg. Maths'],['BIO','Biochem, Micro & Immuno'],['GEN','Genetics, Cell & Mol. Bio'],['FBE','Bio-engineering & Bioprocess'],['PAM','Plant, Animal & Microbial'],['RDT','rDNA & Tools']],
  nameRe:{GA:/aptitude|\bga\b/i,EM:/engineering math|engg\.? math|mathematics|\bem\b/i},
  topicRe:{EM:/linear algebra|calculus|differential equation|probability|statistic|numerical method|matri|eigen|laplace|\bode\b|integral|mathem/i,GA:/aptitude|verbal|english|reading comprehension|analogy|spatial|numerical ability|data interpretation|critical reasoning|sentence|grammar|vocab/i,FBE:/bioprocess|bioreactor|fermentation|kinetic|mass transfer|heat transfer|thermodynamic|downstream|fluid|reactor|monod|engineering/i,RDT:/recombinant|rdna|vector|plasmid|cloning|pcr|sequencing|blot|crispr|restriction|library|expression|genomic|proteomic|bioinformatic|blast|microarray|elisa|electrophores|chromatograph|spectroscop|centrifug|microscop/i,PAM:/plant|animal|tissue culture|transgenic|stem cell|microbial biotech|bioremediation|biofertili|biopesticide|industrial microbio/i,GEN:/genetic|mendel|linkage|cell|chromosom|molecular|replication|transcription|translation|gene regulation|mutation|signal|cancer|operon/i,BIO:/biochem|enzym|metabol|microbio|immun|antibod|protein|carbohydrate|lipid|bioenerget|bacteri|virus|vaccine|antigen|glycoly|krebs|tca/i},
  secs:[['General Aptitude',20,10],['Engineering Mathematics',30,8],['Biotechnology',130,47]],
  pattern:'65 questions · 100 marks · 180 min · MCQ, MSQ and NAT',marking:'MCQ: −1/3 (1 mark) or −2/3 (2 marks) · MSQ and NAT: no negative',
  catDesc:{full:'Full GATE BT papers: General Aptitude (15 marks), Engineering Maths and Biotechnology, 3 hours.',sectional:'One part at a time: Aptitude, Engineering Maths or Biotechnology.',topic:'Short drills on one subject area, for example Genetics, Bioprocess or rDNA tools.'},
  modeLabel:'Sectional timing',
  rule:'MCQ: a wrong answer costs 1/3 of the question marks for 1-mark questions and 2/3 for 2-mark questions. MSQ: select every correct option; there is no partial credit and no negative marking. NAT: type the numerical value, no negative marking.'}
};
const EXORDER=['CAT','XAT','CMAT','GATE'];
let EXID=null;
const EXC=()=>EXAMS[EXID]||EXAMS.CAT;
const examKey=v=>{v=String(v||'').toLowerCase();if(!v)return null;if(/xat/.test(v))return'XAT';if(/cmat/.test(v))return'CMAT';if(/gate|\bbt\b|biotech/.test(v))return'GATE';if(/cat/.test(v))return'CAT';return null};
const pExam=p=>{if(!p)return'CAT';if(p.exam&&EXAMS[p.exam])return p.exam;if(p.srcPaper){const o=store.papers.find(x=>x.id===p.srcPaper);if(o&&o!==p)return pExam(o)}return'CAT'};
const attExam=a=>{if(a.exam&&EXAMS[a.exam])return a.exam;const p=a.vp||store.papers.find(x=>x.id===a.paperId);return pExam(p)};
const PAPS=()=>{const e=EXC().id;return store.papers.filter(p=>pExam(p)===e)};
const ATTS=()=>{const e=EXC().id;return store.attempts.filter(a=>attExam(a)===e)};
const defMode=()=>EXC().mode;
function applyExamScope(){const E=EXC();FRAC=!!E.frac;AREAS.length=0;E.areas.forEach(a=>AREAS.push(a[0]));Object.keys(AREA_LABEL).forEach(k=>delete AREA_LABEL[k]);E.areas.forEach(a=>{AREA_LABEL[a[0]]=a[1]});
  ['full','sectional','topic'].forEach(c=>{if(CATS[c])CATS[c].desc=E.catDesc[c]})}
function useExam(id){EXID=EXAMS[id]?id:'CAT';applyExamScope()}
function aiPrompt(){
  const E=EXC();if(E.id==='CAT')return AI_PROMPT;
  const secs=E.secs.map(f=>`    { "name": "${f[0]}", "minutes": ${f[1]}, "questions": [ ...${f[2]} questions... ] }`).join(',\n');
  const gate=E.id==='GATE',xat=E.id==='XAT';
  return `Create a ${E.name} (${E.full}) mock test as ONE valid JSON object. Output only the JSON, no commentary, no markdown fences.

Structure:
{
  "exam": "${E.id}",
  "title": "${E.name} Mock 1",
  "sections": [
${secs}
  ]
}

Each question:
{
  "type": "${gate?'mcq, msq or nat':'mcq'}",
  "topic": "${E.areas.map(a=>a[1]).slice(0,4).join(', ')}",
  "subtopic": "the question type inside the topic",
  "difficulty": "easy" or "medium" or "hard",
  "passage": "full passage / case / data set shared by a group of questions (repeat the identical text on every question of the group; omit for standalone questions)",
  "question": "question text",
  "options": [${xat?'"option A text", "option B text", "option C text", "option D text", "option E text"':'"option A text", "option B text", "option C text", "option D text"'}],
  "answer": "${gate?'B (or A,C for msq)':'B'}",
  "marks": ${E.marks},
  "negative": ${gate?'1/3 of the marks for mcq (0.3333 for 1 mark, 0.6667 for 2 marks), 0 for msq and nat':E.negOf(E.marks)},
  "solution": "short step-by-step explanation"
}

Rules:
- Follow the real ${E.name} pattern: ${E.pattern}. Marking: ${E.marking}.
${gate?'- For "mcq": 4 options WITHOUT letter prefixes, one correct, "answer" is the letter. For "msq": 4 options, one or more correct, "answer" lists the letters separated by commas (for example "A,C"). For "nat": omit "options" and set "answer" to the number as a string (use "4.5 to 4.7" for an accepted range). Use 1-mark and 2-mark questions as in GATE (General Aptitude 10 questions for 15 marks).':(xat?'- Every MCQ has 5 options WITHOUT letter prefixes and "answer" is the letter A to E.':'- Every MCQ has 4 options WITHOUT letter prefixes and "answer" is the letter A, B, C or D.')}
- Put tables in "passage" as plain text rows, one row per line.
- Every question needs topic, subtopic, difficulty and solution.`}
const SAMPLES={
 XAT:{exam:'XAT',title:'XAT Sample Mini Mock (7 questions)',sections:[
  {name:'Verbal & Logical Ability',minutes:10,questions:[
   {type:'mcq',topic:'Logical Reasoning',difficulty:'easy',question:'All roses are flowers. Some flowers fade quickly. Which conclusion must be true?',options:['Some roses fade quickly','All flowers are roses','Some flowers are roses','No rose fades quickly','All roses fade quickly'],answer:'C',solution:'All roses are flowers, so at least some flowers are roses. The rest do not follow.',marks:1,negative:0.25},
   {type:'mcq',topic:'Grammar',difficulty:'medium',question:'Choose the sentence that is grammatically correct.',options:['Neither of the managers were ready.','Neither of the managers was ready.','Neither of the manager were ready.','Neither of managers was ready.','Neither the managers is ready.'],answer:'B',solution:'"Neither" takes a singular verb: "Neither of the managers was ready."',marks:1,negative:0.25}]},
  {name:'Decision Making',minutes:8,questions:[
   {type:'mcq',topic:'Decision Making',difficulty:'medium',passage:'You manage a team of five. A senior member has been leaking minor project details to a competitor friend. The deadline for the project is in three days and he is the only one who knows the billing module.',question:'What is the most appropriate first action?',options:['Fire him immediately and finish the module yourself','Ignore it until the deadline passes','Have a private, factual conversation, restrict sensitive access, and escalate to HR with evidence','Announce the leak in a team meeting','Ask a junior to monitor his emails secretly'],answer:'C',solution:'Protect the business and process: confirm facts, limit access, and involve HR, without public blame or secret surveillance.',marks:1,negative:0.25}]},
  {name:'Quant & Data Interpretation',minutes:10,questions:[
   {type:'mcq',topic:'Percentages',difficulty:'easy',question:'A price rises by 20% and then falls by 20%. The net change in price is',options:['No change','4% decrease','4% increase','2% decrease','1% decrease'],answer:'B',solution:'1.2 x 0.8 = 0.96, a 4% decrease.',marks:1,negative:0.25},
   {type:'mcq',topic:'Time, Speed, Distance',difficulty:'medium',question:'A car covers 60 km at 30 km/h and the next 60 km at 60 km/h. Its average speed for the whole trip is',options:['40 km/h','45 km/h','50 km/h','36 km/h','42 km/h'],answer:'A',solution:'Total time = 2 + 1 = 3 h for 120 km, so 40 km/h.',marks:1,negative:0.25}]},
  {name:'General Knowledge',minutes:4,questions:[
   {type:'mcq',topic:'Polity',difficulty:'easy',question:'Which Article of the Indian Constitution guarantees equality before the law?',options:['Article 12','Article 14','Article 19','Article 21','Article 32'],answer:'B',solution:'Article 14.',marks:1,negative:0},
   {type:'mcq',topic:'Business',difficulty:'easy',question:'SEBI, the securities market regulator of India, has its headquarters in',options:['Delhi','Kolkata','Mumbai','Chennai','Bengaluru'],answer:'C',solution:'SEBI is headquartered in Mumbai.',marks:1,negative:0}]}]},
 CMAT:{exam:'CMAT',title:'CMAT Sample Mini Mock (5 questions)',sections:[
  {name:'Quant & Data Interpretation',minutes:6,questions:[{type:'mcq',topic:'Algebra',difficulty:'easy',question:'If 3x + 7 = 25, the value of x is',options:['5','6','7','8'],answer:'B',solution:'3x = 18, x = 6.',marks:4,negative:1}]},
  {name:'Logical Reasoning',minutes:6,questions:[{type:'mcq',topic:'Series',difficulty:'easy',question:'Find the next number: 2, 6, 12, 20, 30, ?',options:['40','42','44','46'],answer:'B',solution:'Differences 4, 6, 8, 10, 12: next is 30 + 12 = 42.',marks:4,negative:1}]},
  {name:'Language Comprehension',minutes:6,questions:[{type:'mcq',topic:'Vocabulary',difficulty:'easy',question:'Choose the word closest in meaning to "ephemeral".',options:['Lasting','Short-lived','Ancient','Fragile'],answer:'B',solution:'Ephemeral means lasting a very short time.',marks:4,negative:1}]},
  {name:'General Awareness',minutes:6,questions:[{type:'mcq',topic:'Economy',difficulty:'easy',question:'The Reserve Bank of India was established in which year?',options:['1925','1935','1947','1949'],answer:'B',solution:'RBI was established on 1 April 1935.',marks:4,negative:1}]},
  {name:'Innovation & Entrepreneurship',minutes:6,questions:[{type:'mcq',topic:'Entrepreneurship',difficulty:'medium',question:'A "minimum viable product" (MVP) is best described as',options:['The cheapest product on the market','A version with just enough features to test the idea with early users','A product that is fully finished and ready for mass production','A prototype used only inside the company'],answer:'B',solution:'An MVP tests the core assumption with the least effort.',marks:4,negative:1}]}]},
 GATE:{exam:'GATE',title:'GATE BT Sample Mini Mock (6 questions)',sections:[
  {name:'General Aptitude',minutes:6,questions:[{type:'mcq',topic:'Verbal Ability',difficulty:'easy',question:'Choose the word closest in meaning to "ephemeral".',options:['Lasting','Short-lived','Ancient','Fragile'],answer:'B',solution:'Ephemeral means short-lived.',marks:1,negative:0.3333}]},
  {name:'Engineering Mathematics',minutes:8,questions:[
   {type:'tita',topic:'Linear Algebra',difficulty:'easy',question:'The determinant of the matrix [[2, 1], [1, 3]] is ______ .',answer:'5',solution:'2 x 3 - 1 x 1 = 5.',marks:1,negative:0},
   {type:'mcq',topic:'Calculus',difficulty:'medium',question:'The value of the integral of x e^x from 0 to 1 is',options:['0','1','e','e - 1'],answer:'B',solution:'By parts: [x e^x - e^x] from 0 to 1 = (e - e) - (0 - 1) = 1.',marks:2,negative:0.6667}]},
  {name:'Biotechnology',minutes:16,questions:[
   {type:'mcq',topic:'Molecular Biology',difficulty:'easy',question:'Which enzyme joins Okazaki fragments on the lagging strand?',options:['DNA polymerase I','DNA ligase','Helicase','Primase'],answer:'B',solution:'DNA ligase seals the nicks between fragments.',marks:1,negative:0.3333},
   {type:'msq',topic:'Cell Signalling',difficulty:'medium',question:'Which of the following are second messengers?',options:['cAMP','IP3','Insulin','Glucose'],answer:'A,B',solution:'cAMP and IP3 are second messengers. Insulin is a hormone (first messenger).',marks:2,negative:0},
   {type:'tita',topic:'Bioprocess',difficulty:'easy',question:'A bacterial culture doubles every 30 minutes. Starting from a single cell, how many cells are there after 3 hours?',answer:'64',solution:'3 hours = 6 doublings, 2^6 = 64.',marks:1,negative:0}]}]}
};
const sampleFor=()=>SAMPLES[EXID]||SAMPLE;
const secFree=(p,list)=>0;
/* XAT-style penalty for unattempted questions beyond a free allowance */
function applyPen(p,list){const E=EXAMS[pExam(p)];if(!E||!E.pen||p.sections.length<2)return;let free=E.pen.free;
  list.forEach(x=>{if(x.status!=='skipped'&&x.status!=='unseen')return;const sn=(p.sections[x.sec]||{}).name||'';if(E.pen.skip&&E.pen.skip.test(sn))return;
    if(free>0){free--;return}x.got=-E.pen.per;x.pen=E.pen.per})}
function qMarks(q,type,multi,EX){const m=q.marks!=null?+q.marks:EX.marks;const n=q.negative!=null?Math.abs(+q.negative):(q.negative_marks!=null?Math.abs(+q.negative_marks):(type==='mcq'&&!multi?EX.negOf(m):0));return{m,n}}
'''
rep("/* ---------- paper parsing ---------- */",REG+"/* ---------- paper parsing ---------- */")

# ---------- 3. normalizePaper
rep("  const errs=[];\n  const pmap=raw.passages||{};","  const errs=[];\n  const EX=EXAMS[examKey(raw.exam)]||EXC();\n  const pmap=raw.passages||{};")
rep("secIn=Object.keys(g).map(n=>({name:n,minutes:40,questions:g[n]}));","secIn=Object.keys(g).map(n=>({name:n,minutes:EX.secMin,questions:g[n]}));")
rep("minutes:+s.minutes||40,count:qs.length","minutes:+s.minutes||EX.secMin,count:qs.length")
rep("let type=(q.type||(opts&&opts.length?'mcq':'tita')).toLowerCase();","let type=(q.type||(opts&&opts.length?'mcq':'tita')).toLowerCase();const multi=/msq|multi/.test(type);")
rep("||type==='input'?'tita':'mcq';","||type==='input'||type==='nat'?'tita':'mcq';")
rep("        const a=String(ans).trim();\n        if(/^[A-Ha-h]$/.test(a))ai=a.toUpperCase().charCodeAt(0)-65;",
    "        const a=String(Array.isArray(ans)?ans.join(','):ans).trim();\n        if(multi){const Lt=a.toUpperCase().match(/[A-H]/g)||[];ai=Lt.length?Lt.reduce((m,c)=>m|(1<<(c.charCodeAt(0)-65)),0):null;if(ai!=null&&(32-Math.clz32(ai))>opts.length)ai=null}\n        else if(/^[A-Ha-h]$/.test(a))ai=a.toUpperCase().charCodeAt(0)-65;")
rep("if(ai==null||ai>=opts.length){","if(ai==null||(!multi&&ai>=opts.length)){")
rep("options:type==='mcq'?opts:null,ai,","options:type==='mcq'?opts:null,ai,multi:multi&&type==='mcq',")
rep("marks:q.marks!=null?+q.marks:3,neg:q.negative!=null?Math.abs(+q.negative):(q.negative_marks!=null?Math.abs(+q.negative_marks):(type==='mcq'?1:0)),","marks:qMarks(q,type,multi,EX).m,neg:qMarks(q,type,multi,EX).n,")
rep("return {id:uid('p_'),kind:'paper',title:String(raw.title||'Untitled paper'),created:Date.now(),sections:","return {id:uid('p_'),kind:'paper',exam:EX.id,title:String(raw.title||'Untitled paper'),created:Date.now(),sections:")

# NAT range + correctText
rep("  return q.type==='mcq'?given===q.ai:q.answer.some(a=>numEq(given,a));","  return q.type==='mcq'?given===q.ai:q.answer.some(a=>{const r=String(a).match(/^\\s*(-?[\\d.]+)\\s*(?:to|\\.\\.|–)\\s*(-?[\\d.]+)\\s*$/i);if(r){const g=parseFloat(given),lo=Math.min(+r[1],+r[2]),hi=Math.max(+r[1],+r[2]);return !isNaN(g)&&g>=lo-1e-9&&g<=hi+1e-9}return numEq(given,a)});")
rep("const correctText=q=>q.type==='mcq'?String.fromCharCode(65+q.ai)+'. '+q.options[q.ai]:q.answer.join(' / ');","const correctText=q=>q.type==='mcq'?(q.multi?mlet(q.ai):String.fromCharCode(65+q.ai)+'. '+q.options[q.ai]):q.answer.join(' / ');")

# ---------- 4. AREAS dynamic
rep("const AREAS=['VARC','DILR','QA'],AREA_LABEL={VARC:'VA / RC',DILR:'DILR',QA:'Quant'};","const AREAS=['VARC','DILR','QA'],AREA_LABEL={VARC:'VA / RC',DILR:'DILR',QA:'Quant'};IC_PLACEHOLDER")
s=s.replace("IC_PLACEHOLDER","")
# areaOfName / topicArea
a=s.index("function areaOfName(n){")
b=s.index("function paperArea(p){")
s=s[:a]+"""function areaOfName(n){n=String(n||'');const E=EXC();for(const k of Object.keys(E.nameRe)){if(E.nameRe[k].test(n))return k}return''}
function topicArea(t){t=String(t||'');const E=EXC();for(const k of Object.keys(E.topicRe)){if(E.topicRe[k].test(t))return k}return''}
"""+s[b:]

# ---------- 5. scoped reads
rep("(atts||store.attempts).filter(","(atts||ATTS()).filter(")
rep("atts=store.attempts;\n  const papers=store.papers.filter(p=>!p.derived&&fl(p)),sets=store.papers.filter(p=>p.derived&&fl(p));","atts=ATTS();\n  const papers=PAPS().filter(p=>!p.derived&&fl(p)),sets=PAPS().filter(p=>p.derived&&fl(p));")
rep("const papers=store.papers.filter(p=>!p.derived),sets=store.papers.filter(p=>p.derived),atts=store.attempts;","const papers=PAPS().filter(p=>!p.derived),sets=PAPS().filter(p=>p.derived),atts=ATTS();")
rep("const ps=store.papers.filter(p=>paperCat(p)===c),as=atts.filter","const ps=PAPS().filter(p=>paperCat(p)===c),as=atts.filter")
rep("function qPool(){const o=[];store.papers.filter(p=>!p.derived)","function qPool(){const o=[];PAPS().filter(p=>!p.derived)")
n=s.count("[...store.attempts].sort(");assert n==4,n
s=s.replace("[...store.attempts].sort(","[...ATTS()].sort(")
rep("return [...store.attempts].filter(a=>c==='all'","return [...ATTS()].filter(a=>c==='all'")
rep("n=store.papers.length;","n=PAPS().length;")
rep("return store.papers.filter(p=>paperCat(p)===c&&(","return PAPS().filter(p=>paperCat(p)===c&&(")
rep("function catAttempts(c,area){return store.attempts.filter(","function catAttempts(c,area){return ATTS().filter(")
rep("(store.papers.filter(p=>paperCat(p)===c).length)","(PAPS().filter(p=>paperCat(p)===c).length)")
rep("  const atts=store.attempts;\n","  const atts=ATTS();\n")
rep("<span class=\"chip\">${store.attempts.length}</span></h2>","<span class=\"chip\">${ATTS().length}</span></h2>")
rep("if(c)c.textContent=store.attempts.length}},120);","if(c)c.textContent=ATTS().length}},120);")
rep("if(c)c.textContent=store.attempts.length;","if(c)c.textContent=ATTS().length;")
rep("if(!store.attempts.length){const b=document.querySelector('#hist .hs-body')","if(!ATTS().length){const b=document.querySelector('#hist .hs-body')")
rep("[...store.attempts].filter(B=>B.id!==A.id)","[...ATTS()].filter(B=>B.id!==A.id)")
rep("[...store.attempts].filter(B=>!B.virtual)","[...ATTS()].filter(B=>!B.virtual)")
rep("'|'+store.attempts.length+'|'+store.papers.length+'|'+store.notes.length+'|'","'|'+EXID+'|'+store.attempts.length+'|'+store.papers.length+'|'+store.notes.length+'|'")

# ---------- 6. modes
rep("const mode=V.mode||'cat';\n  const scope=","const mode=V.mode||defMode();\n  const scope=")
rep("V.mode=dr?'free':'cat';V.scope='all';V.tmv=null;V.untimed=dr;V.instant=false;go('instr')},\n  retake","V.mode=dr?'free':defMode();V.scope='all';V.tmv=null;V.untimed=dr;V.instant=false;go('instr')},\n  retake")
rep("retake(t){V.paperId=t.dataset.id;const dr=isDrill(t.dataset.id);V.mode=dr?'free':'cat';","retake(t){V.paperId=t.dataset.id;const dr=isDrill(t.dataset.id);V.mode=dr?'free':defMode();")
rep("startExam(run,V.mode||'cat',null,","startExam(run,V.mode||defMode(),null,")
n=s.count("V.paperId=d.id;V.mode='cat';");assert n==3,n
s=s.replace("V.paperId=d.id;V.mode='cat';","V.paperId=d.id;V.mode=defMode();")
rep("CAT sectional timing</button>","${EXC().modeLabel}</button>")
rep("<li>Multiple-choice answers lose the stated negative marks when wrong. Type-in answers carry no negative marks unless the paper says so.</li>","<li>${EXC().rule}</li>")
rep("const TXT={cat:'Each section","const TXT={cat:'Each section")

# ---------- 7. exam render: MSQ
rep("""  if(q.type==='mcq'){
    ans=q.options.map((o,k)=>`<label class="opt"><input type="radio" name="o" """,
"""  if(q.type==='mcq'&&q.multi){
    ans=q.options.map((o,k)=>`<label class="opt"><input type="checkbox" name="o" value="${k}" ${val!=null&&val!==''&&((val>>k)&1)?'checked':''} ${rv?'disabled':''} data-sel="1" data-multi="1"><span>${String.fromCharCode(65+k)}.&nbsp; ${stepHtml(o)}</span></label>`).join('')+
     `<div class="sub" style="margin-top:8px;font-size:12.5px">Select every correct option. No partial credit and no negative marking.</div>`;
  }else if(q.type==='mcq'){
    ans=q.options.map((o,k)=>`<label class="opt"><input type="radio" name="o" """)
rep("<span class=\"mk\">${q.type==='mcq'?'Single choice':'Type in the answer'}","<span class=\"mk\">${q.type==='mcq'?(q.multi?'Multiple select':'Single choice'):'Type in the answer'}")
rep("if(t.dataset.sel&&X){X.pend=+t.value}","if(t.dataset.sel&&X){if(t.dataset.multi){let m=0;app.querySelectorAll('input[data-multi]:checked').forEach(i=>{m|=1<<+i.value});X.pend=m||''}else X.pend=+t.value}")

# ---------- 8. submit: multi flag + penalty
rep("status:st,given:s.ans,marks:q.marks,neg:q.neg,got,time:Math.round(s.t)","status:st,given:s.ans,multi:!!q.multi,marks:q.marks,neg:q.neg,got,time:Math.round(s.t)")
rep("  const score=qs.reduce((a,x)=>a+x.got,0),correct=","  applyPen(p,qs);\n  const score=qs.reduce((a,x)=>a+x.got,0),correct=",2)
rep("kind:'attempt',paperId:p.id,","kind:'attempt',exam:pExam(p),paperId:p.id,",2)
rep("  const mcq=agg(qs.filter(q=>q.type==='mcq'));\n","  const mcq=agg(qs.filter(q=>q.type==='mcq'));\n  {const pn=qs.filter(x=>x.pen);if(pn.length)add('warn','Unattempted penalty cost you '+r1(pn.length*pn[0].pen)+' marks',pn.length+' unattempted question'+(pn.length>1?'s were':' was')+' beyond the free allowance, each costing '+pn[0].pen+' marks. Attempt a safe guess instead of leaving questions blank when you can eliminate options.')}\n")

# log screen (manual entry) multi support
rep("""      const inp=q.type==='mcq'
        ?`<select""","""      const inp=q.type==='mcq'&&q.multi?`<input class="nm" data-lg="${i}" data-f="ans" value="${esc(r.ans==null||r.ans===''?'':(/^\\d+$/.test(String(r.ans))?mlet(+r.ans).replace(/, /g,''):r.ans))}" placeholder="e.g. AC" style="width:110px" aria-label="Answer letters for question ${i+1}">`:q.type==='mcq'
        ?`<select""")
rep("<td>${q.type==='mcq'?'MCQ':'TITA'}</td><td>${inp}</td>","<td>${q.type==='mcq'?(q.multi?'MSQ':'MCQ'):'TITA'}</td><td>${inp}</td>")
rep("    if(q.type==='mcq'){const k=blank?'':tok.toUpperCase()","    if(q.type==='mcq'&&!q.multi){const k=blank?'':tok.toUpperCase()")
rep("    if(q.type==='mcq'){if(r.ans!==''&&r.ans!=null)given=+r.ans}else{","    if(q.type==='mcq'&&q.multi){const Lt=String(r.ans==null?'':r.ans).toUpperCase().match(/[A-H]/g)||[];if(Lt.length)given=Lt.reduce((m,c)=>m|(1<<(c.charCodeAt(0)-65)),0)}else if(q.type==='mcq'){if(r.ans!==''&&r.ans!=null)given=+r.ans}else{")
rep("status:st,given,marks:q.marks,neg:q.neg,got:st==='correct'?q.marks:","status:st,given,multi:!!q.multi,marks:q.marks,neg:q.neg,got:st==='correct'?q.marks:")

# ---------- 9. display helpers for multi
rep("  return x.type==='mcq'?String.fromCharCode(65+x.given)+(pq?'. '+pq.options[x.given]:''):String(x.given);","  return x.type==='mcq'?((x.multi||(pq&&pq.multi))?mlet(x.given):String.fromCharCode(65+x.given)+(pq?'. '+pq.options[x.given]:'')):String(x.given);")
rep("<div class=\"${k===pq.ai?'c':(k===x.given?'w':'')}\">${String.fromCharCode(65+k)}. ${stepHtml(o)}${k===pq.ai?'  ✓ correct':''}${k===x.given&&k!==pq.ai?'  ✗ your answer':''}${k===x.given&&k===pq.ai?'  (your answer)':''}</div>",
    "<div class=\"${bon(pq.ai,k,pq)?'c':(bon(x.given,k,pq)?'w':'')}\">${String.fromCharCode(65+k)}. ${stepHtml(o)}${bon(pq.ai,k,pq)?'  ✓ correct':''}${bon(x.given,k,pq)&&!bon(pq.ai,k,pq)?'  ✗ your answer':''}${bon(x.given,k,pq)&&bon(pq.ai,k,pq)?'  (your answer)':''}</div>")
rep("(x.type==='mcq'?String.fromCharCode(65+x.given)+'. '+clip(q.options[x.given],160):String(x.given))","(x.type==='mcq'?(q&&q.multi?mlet(x.given):String.fromCharCode(65+x.given)+'. '+clip(q.options[x.given],160)):String(x.given))")
rep("<div class=\"${k===q.ai?'c':''}\">${String.fromCharCode(65+k)}. ${stepHtml(o)}</div>","<div class=\"${bon(q.ai,k,q)?'c':''}\">${String.fromCharCode(65+k)}. ${stepHtml(o)}</div>",2)
rep("if(q.type==='mcq'){o.options=q.options;o.answer=String.fromCharCode(65+q.ai)}else","if(q.type==='mcq'){o.options=q.options;o.answer=q.multi?mlet(q.ai).replace(/, /g,','):String.fromCharCode(65+q.ai);if(q.multi)o.type='msq'}else")
rep("(x.type==='mcq'?String.fromCharCode(65+v):String(v))","(x.type==='mcq'?(x.multi?mlet(v):String.fromCharCode(65+v)):String(v))")
rep("        if(q.type==='mcq'){const g=x.given!=null&&x.given!==q.ai?","        if(q.type==='mcq'&&q.multi){L.push('  Right options: '+mlet(q.ai)+(x.given!=null&&x.given!==q.ai?' | chose '+mlet(x.given):''))}else if(q.type==='mcq'){const g=x.given!=null&&x.given!==q.ai?")
rep("${k===q.ai?'   <-- correct':''}${k===x.given&&k!==q.ai?'   <-- student chose':''}","${bon(q.ai,k,q)?'   <-- correct':''}${bon(x.given,k,q)&&!bon(q.ai,k,q)?'   <-- student chose':''}")
rep("const isC=k===q.ai,isG=k===x.given;","const isC=bon(q.ai,k,q),isG=bon(x.given,k,q);")
rep("x.type==='mcq'?String.fromCharCode(65+x.given):T(x.given)),{size:8.5,ital:true,col:K.mute}","x.type==='mcq'?(x.multi?mlet(x.given):String.fromCharCode(65+x.given)):T(x.given)),{size:8.5,ital:true,col:K.mute}")
# import defaults
rep("const defMarks=marksM?+marksM[1]:3,defNeg=negM?+negM[1]:1;","const defMarks=marksM?+marksM[1]:EXC().marks,defNeg=negM?+negM[1]:EXC().negOf(EXC().marks);")

# ---------- 10. home -> exam home + hub
rep("function renderHome(){\n  const sess=LS.get('cmd.session');","function renderHome(){if(!EXID){renderHub();return}renderExamHome()}\nfunction renderExamHome(){\n  const sess=LS.get('cmd.session');")
# extract the menu
m=re.search(r'<details class="more">.*?</details>',s[s.index('function renderExamHome'):],re.S)
menu=m.group(0)
menu_fn_body=menu.replace("Exam watermark (CAT ID)","Exam watermark")
start=s.index('function renderExamHome')
seg=s[start:]
seg=seg.replace(menu,"${moreMenu()}",1)
s=s[:start]+seg
s=s.replace("function renderHome(){if(!EXID)","const moreMenu=()=>`"+menu_fn_body+"`;\nfunction renderHome(){if(!EXID)",1)
rep('<header class="hm-head"><div class="hm-hi"><div class="hm-hello">Hello,</div>','<div class="xh-bar"><button class="btn sm" data-act="hub" aria-label="All exams">${ic(\'back\')} All exams</button><span class="chip on">${esc(EXC().name)}</span></div>\n  <header class="hm-head"><div class="hm-hi"><div class="hm-hello">Hello,</div>')
rep('<div class="hm-k">CAT Mock Desk</div>','<div class="hm-k">${esc(EXC().name)} Mock Desk</div>')
rep('<button class="hm-ic" data-act="trkopen" aria-label="MBA tracker" title="MBA college tracker">${ic(\'trk\')}</button>','${EXC().tracker?`<button class="hm-ic" data-act="trkopen" aria-label="MBA tracker" title="MBA college tracker">${ic(\'trk\')}</button>`:\'\'}')
rep('<pre class="prompt" id="aiprompt">${esc(AI_PROMPT)}</pre>','<pre class="prompt" id="aiprompt">${esc(aiPrompt())}</pre>')
rep("copyprompt(){copyText(AI_PROMPT)}","copyprompt(){copyText(aiPrompt())}")
rep("sample(){store.save(normalizePaper(SAMPLE));V.msg={t:'ok',m:'Sample paper added. It has 10 questions and 18 minutes in total.'};","sample(){const sp=normalizePaper(sampleFor());store.save(sp);V.msg={t:'ok',m:'Sample paper added. It has '+sp.questions.length+' questions and '+sp.sections.reduce((a,x)=>a+x.minutes,0)+' minutes in total.'};")
rep("resume(){const s=LS.get('cmd.session');const p=s&&paperById(s.paperId);if(!p)return;startExam(p,s.mode,s)}","resume(){const s=LS.get('cmd.session');const p=s&&paperById(s.paperId);if(!p)return;useExam(pExam(p));startExam(p,s.mode,s)}")

HUB=r'''
/* ---------- exam hub ---------- */
function examStats(id){const ps=store.papers.filter(p=>!p.derived&&pExam(p)===id),as=store.attempts.filter(a=>attExam(a)===id);
  const avg=as.length?Math.round(as.reduce((t,x)=>t+(x.max?x.score/x.max*100:0),0)/as.length):null;return{ps:ps.length,as:as.length,avg}}
function renderHub(){
  const sess=LS.get('cmd.session'),inprog=sess&&store.papers.find(p=>p.id===sess.paperId);
  app.innerHTML=`<div class="wrap hm xh">
  <header class="hm-head"><div class="hm-hi"><div class="hm-hello">Hello,</div><input class="nm hm-name" id="candname" value="${esc(candName())}" placeholder="Your name" aria-label="Your name" maxlength="40"></div>
   <div class="hm-tools">${moreMenu()}</div></header>
  <section class="hm-hero">${inprog?`<div class="hm-hl"><div class="hm-k">Test in progress</div><div class="hm-t">${esc(sess.title)}</div><div class="hm-s">Answers and timers were saved when you left.</div></div><div class="hm-ha"><button class="btn pri" data-act="resume">${ic('play')} Resume test</button><button class="btn" data-act="discard">Discard</button></div>`
   :`<div class="hm-hl"><div class="hm-k">Mock Desk</div><div class="hm-t">Choose your exam</div><div class="hm-s">Each exam has its own papers, sections, marking scheme and analysis.</div></div>`}</section>
  <div class="xh-grid">${EXORDER.map(id=>{const E=EXAMS[id],st=examStats(id);
   return `<button class="xh-card" style="--tile:var(${E.tint})" data-act="pickexam" data-x="${id}"><span class="xh-top"><span class="xh-name">${esc(E.name)}</span><span class="xh-go">Open ${ic('play')}</span></span><span class="xh-full">${esc(E.full)}</span><span class="xh-field">${esc(E.field)}</span><span class="xh-pat">${esc(E.pattern)}</span><span class="xh-mk">${esc(E.marking)}</span><span class="xh-st"><b>${st.ps}</b> paper${st.ps===1?'':'s'} · <b>${st.as}</b> attempt${st.as===1?'':'s'}${st.avg!=null?` · avg <b>${st.avg}%</b>`:''}</span></button>`}).join('')}</div>
  </div>`;
}
acts.pickexam=t=>{useExam(t.dataset.x);go('home',{msg:null})};
acts.hub=()=>{EXID=null;go('home',{msg:null})};
IC.back='M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z';
{const st=document.createElement('style');st.textContent=`
.xh-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-top:6px}
@media(max-width:700px){.xh-grid{grid-template-columns:minmax(0,1fr)}}
.xh-card{display:flex;flex-direction:column;gap:6px;text-align:left;border:0;background:var(--tile);color:var(--ink);border-radius:28px;padding:20px 22px;transition:box-shadow .2s,transform .15s;min-height:190px}
.xh-card:hover{box-shadow:var(--m3-shadow2);transform:translateY(-2px)}
.xh-card:active{transform:scale(.985)}
.xh-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.xh-name{font:700 26px/1.1 var(--f-ui);letter-spacing:-.01em}
.xh-go{display:inline-flex;align-items:center;gap:4px;font:600 13px var(--f-ui);color:var(--accent)}
.xh-go svg{width:18px;height:18px}
.xh-full{font:600 14px var(--f-ui)}
.xh-field{font-size:12.5px;color:var(--ink2)}
.xh-pat,.xh-mk{font-size:12.5px;color:var(--ink2);line-height:1.4}
.xh-pat{margin-top:6px}
.xh-st{margin-top:auto;padding-top:8px;font-size:13px;color:var(--ink2)}
.xh-st b{color:var(--ink)}
.xh-bar{display:flex;align-items:center;gap:10px;padding:2px 2px 4px}.xh-bar .btn{display:inline-flex;align-items:center;gap:6px}.xh-bar .btn svg{width:18px;height:18px}
`;document.head.appendChild(st)}
'''
rep("if(!IDBMODE)renderHome();",HUB+"if(!IDBMODE)renderHome();")
rep('<meta name="app-build" content="2026-11-26.82">','<meta name="app-build" content="2026-11-26.83">')
open(P,'w',encoding='utf8').write(s)
print('patched',len(s))
