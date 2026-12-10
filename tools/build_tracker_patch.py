import re,sys
V6='/mnt/user-data/attachments/68bad50a-5006-53ee-89fe-8f23ae288277/a99bb182-mba_colleges_ranked_dashboard_v6.html'
M=open('/home/claude/trk/tracker_v5mod.html',encoding='utf8').read().split('\n')
s=open(V6,encoding='utf8').read()
mgr='\n'.join(M[1066:1116])        # manager core (lines 1067-1116)
app='\n'.join(M[2147:2441])        # plan + manager UI (2148-2441)
# --- manager core adaptations
mgr=re.sub(r"let hiddenRanks = mgrLoad\('mba_hidden_ranks_v1', null\);\n.*?\n",
 "let hiddenRanks = mgrLoad('mba_hidden_ranks_v2', null);\n    if (!Array.isArray(hiddenRanks)) { const old = mgrLoad('mba_hidden_ranks_v1', []); hiddenRanks = (Array.isArray(old) ? old : []).filter(r => ![20,41,42,43,44,45].includes(r)); localStorage.setItem('mba_hidden_ranks_v2', JSON.stringify(hiddenRanks)); }\n",mgr,flags=re.S,count=1)
mgr=mgr.replace("localStorage.setItem('mba_hidden_ranks_v1'","localStorage.setItem('mba_hidden_ranks_v2'")
mgr=re.sub(r"const NOMATH_REASONS = \{.*?\};","const NOMATH_REASONS = {};",mgr,flags=re.S,count=1)
# custom-college defaults for fields v6 reads
mgr=mgr.replace("    function mgrApply() {","""    const CUSTOM_DEF = { scFeeNote: 'Added by you', scTotal: 0, scTotalLowInc: 0, hasDirectWaiver: false, eligMinPct: 'N/A', eligDegree: 'any3yr', needsMath12: false, eligibility: 'Added by you: check the official brochure', selectionFormula: 'Added by you', callMarks25: '', assist: '-' };
    function mgrApply() {
        customColleges.forEach(d => { Object.keys(CUSTOM_DEF).forEach(k => { if (d[k] === undefined) d[k] = CUSTOM_DEF[k]; }); if (!d.scTotal) d.scTotal = d.total; if (!d.scTotalLowInc) d.scTotalLowInc = d.total; });""",1)
# --- app block adaptations
app=app.replace("mba_starred_ranks'","mba_starred_ranks_v7'").replace("mba_exam_reg_v5","mba_exam_reg_v7").replace("mba_postcall_v5","mba_postcall_v7")
app=app.replace("appFeeSC: fee, appFeeGen: fee, assist: '-', isOriginal40: false, custom: true","appFeeSC: fee, appFeeGen: fee, assist: '-', isOriginal40: false, custom: true, scTotal: total || 0.01, scTotalLowInc: total || 0.01")
# --- patch v6
mig="""    // one-time carry-over of progress saved by the older tracker (v5 keys) into the v7 keys
    try {
        [['mba_postcall_v5', 'mba_postcall_v7'], ['mba_exam_reg_v5', 'mba_exam_reg_v7']].forEach(p => {
            if (localStorage.getItem(p[1]) == null && localStorage.getItem(p[0]) != null) localStorage.setItem(p[1], localStorage.getItem(p[0]));
        });
    } catch (e) {}
"""
a="    let starredRanks = new Set(JSON.parse(localStorage.getItem('mba_starred_ranks_v7')"
assert s.count(a)==1; s=s.replace(a,mig+a)
b="    function savePostCallState() {"
assert s.count(b)==1; s=s.replace(b,mgr+"\n\n"+b)
c="document.getElementById('trkFormsApplied').textContent = `${appliedCount} / 50`;"
assert s.count(c)==1; s=s.replace(c,"document.getElementById('trkFormsApplied').textContent = `${appliedCount} / ${COLLEGES_DATA.length}`;")
r="""    function renderAll() {
        recalculateDynamicDeadlines();
        renderDashboard();
        renderPostCallTab();
        renderDeadlinesTab();
    }"""
assert s.count(r)==1
s=s.replace(r,"""    function renderAll() {
        recalculateDynamicDeadlines();
        try { renderPlanTab(); const n = plItems().filter(i => i.sev <= 1).length; const nb = document.getElementById('navPlanBadge'); if (nb) nb.textContent = n; } catch (e) { console.error(e); }
        renderDashboard();
        renderPostCallTab();
        renderDeadlinesTab();
        try { renderPlanTab(); } catch (e) {}
    }""")
csv=re.search(r'        const link = document.createElement\("a"\);.*?document.body.removeChild\(link\);\n',s,re.S)
assert csv
s=s.replace(csv.group(0),"        saveOut('mba_sc_verified_simulator_fees_eligibility.csv', csvContent.replace('data:text/csv;charset=utf-8,', ''), 'text/csv');\n")
e=s.rindex('</script>')
s=s[:e]+"\n"+app+"\n"+s[e:]
open('/home/claude/trk/tracker_v6mod.html','w',encoding='utf8').write(s)
print('ok',len(s))
