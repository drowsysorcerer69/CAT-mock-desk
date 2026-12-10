import { Tabs as BaseTabs } from '@base-ui/react/tabs'
import NumberFlow from '@number-flow/react'
import {
  ArrowRight,
  Bookmark,
  Calculator,
  CheckCircle2,
  Clock,
  Command as CommandIcon,
  FileText,
  Flame,
  History,
  Layers,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { toast } from 'sonner'
import { LibraryTag } from '../components/shared/LibraryTag'
import { TitaKeypad } from '../components/shared/TitaKeypad'
import {
  EXAMS,
  PAPER_CATEGORIES,
  SAMPLE_QUESTIONS,
  SUBJECT_TRENDS,
  TOPIC_LOSSES,
  type ExamId,
} from '../data/mockDeskData'
import type { MockDeskController } from '../hooks/useMockDeskState'
import { cn } from '../lib/utils'

function formatTimer(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function EditorialLook({ ctrl }: { ctrl: MockDeskController }) {
  const isMobile = ctrl.viewport === 'mobile'
  const q = ctrl.currentQuestion
  const ans = ctrl.answers[q.id]

  return (
    <div className="min-h-full bg-[#FAF9F5] text-[#1C1B18]">
      {/* Top Academic Header */}
      <header className="border-b border-[#E5E2D8] bg-[#FAF9F5]/95 px-5 py-3.5 backdrop-blur-xs">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#D4D0C5] bg-white font-serif-passage text-sm font-semibold text-[#1D4ED8]">
              C
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-passage text-lg font-semibold tracking-tight">
                  CAT Mock Desk
                </span>
                <span className="rounded border border-[#D8D4C8] bg-white px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5C594F]">
                  {EXAMS[ctrl.exam].name}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LibraryTag lib="Base UI Tabs + shadcn/ui" visible={ctrl.showLibBadges} />
            <BaseTabs.Root
              value={ctrl.screen}
              onValueChange={(v) => ctrl.setScreen(v as typeof ctrl.screen)}
              className="inline-flex rounded-lg border border-[#E2DFD5] bg-[#F1EFE7] p-0.5 text-xs font-medium"
            >
              <BaseTabs.List className="relative flex gap-0.5">
                {[
                  ['home', 'Home'],
                  ['exam', 'Exam Console'],
                  ['analysis', 'Analysis'],
                ].map(([val, label]) => (
                  <BaseTabs.Tab
                    key={val}
                    value={val}
                    className={cn(
                      'rounded-md px-3 py-1.5 transition',
                      ctrl.screen === val
                        ? 'bg-white text-[#1C1B18] shadow-2xs'
                        : 'text-[#66635A] hover:text-[#1C1B18]',
                    )}
                  >
                    {label}
                  </BaseTabs.Tab>
                ))}
              </BaseTabs.List>
            </BaseTabs.Root>

            <button
              onClick={() => ctrl.setHistoryOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#44423B] hover:border-[#1D4ED8]/50"
            >
              <History className="h-3.5 w-3.5" />
              {!isMobile && 'History'}
            </button>

            <button
              onClick={() => ctrl.setCmdOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD5] bg-white px-2.5 py-1.5 text-xs font-medium text-[#44423B] hover:border-[#1D4ED8]/50"
              title="Open cmdk command palette"
            >
              <CommandIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">⌘K</span>
            </button>
          </div>
        </div>
      </header>

      {/* SCREEN 1: HOME */}
      {ctrl.screen === 'home' && (
        <main className="mx-auto max-w-6xl space-y-6 px-5 py-6">
          {/* Exam Switcher + Hero */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-[#706C61]">
                Good evening, {ctrl.candidateName}
              </p>
              <h1 className="mt-0.5 font-serif-passage text-2xl font-semibold tracking-tight sm:text-3xl">
                {EXAMS[ctrl.exam].full} Workspace
              </h1>
              <p className="mt-1 text-xs text-[#66635A]">{EXAMS[ctrl.exam].pattern}</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(EXAMS) as ExamId[]).map((eid) => (
                <button
                  key={eid}
                  onClick={() => ctrl.setExam(eid)}
                  className={cn(
                    'rounded-full border px-3 py-1 text-xs font-medium transition',
                    ctrl.exam === eid
                      ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                      : 'border-[#DCD8CC] bg-white text-[#524F46] hover:border-[#1D4ED8]/50',
                  )}
                >
                  {EXAMS[eid].name}
                </button>
              ))}
            </div>
          </div>

          {/* Resume / Mistakes Hero Banner */}
          <section className="rounded-xl border border-[#DFDBD0] bg-white p-5 shadow-2xs">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 ring-1 ring-amber-200">
                    <Flame className="h-3 w-3" /> Test in Progress
                  </span>
                  <LibraryTag lib="NumberFlow + Sonner" visible={ctrl.showLibBadges} />
                </div>
                <h2 className="font-serif-passage text-xl font-semibold">
                  AIMCAT 2418 · Full Syllabus Mock
                </h2>
                <p className="text-xs text-[#66635A]">
                  Timers & responses synced ·{' '}
                  <span className="font-mono-num font-semibold text-[#1C1B18]">
                    <NumberFlow value={Object.values(ctrl.answers).filter((v) => v != null && v !== '').length} /> /{' '}
                    {SAMPLE_QUESTIONS.length}
                  </span>{' '}
                  sample items answered · 14 mistakes due for spaced review
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => ctrl.setScreen('exam')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1E40AF]"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> Resume Mock
                </button>
                <button
                  onClick={() => {
                    toast('Opened Mistake Notebook (14 due)', {
                      description: 'Prioritized by marks lost in Time & Work & DILR',
                    })
                    ctrl.setScreen('analysis')
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD8CC] bg-[#FAF9F5] px-3.5 py-2.5 text-xs font-medium hover:border-[#1D4ED8]/50"
                >
                  Revise Mistakes
                </button>
              </div>
            </div>
          </section>

          {/* 4 Paper Categories */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#706C61]">
                Paper Library
              </h2>
              <button
                onClick={() => toast.info('Drop PDF or JSON paper to import')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
              >
                <Plus className="h-3.5 w-3.5" /> Import PDF / JSON
              </button>
            </div>
            <div className={cn('grid gap-3', isMobile ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-4')}>
              {PAPER_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    toast(`Opening ${cat.name} papers`)
                    ctrl.setScreen('exam')
                  }}
                  className="group flex flex-col justify-between rounded-xl border border-[#E2DFD5] bg-white p-4 text-left transition hover:border-[#1D4ED8]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-serif-passage text-base font-semibold">{cat.name}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#8A8578] transition group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]" />
                    </div>
                    <p className="mt-1 text-xs text-[#66635A]">{cat.desc}</p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[#F0EDE4] pt-2.5 text-xs">
                    <span className="text-[#66635A]">{cat.papers} papers · {cat.attempts} runs</span>
                    <span className="font-mono-num font-semibold text-[#1D4ED8]">
                      avg <NumberFlow value={cat.avgPct} suffix="%" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Subject Progress Chart + Quick Study Tiles */}
          <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'lg:grid-cols-3')}>
            <div className="rounded-xl border border-[#E2DFD5] bg-white p-5 lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="font-serif-passage text-base font-semibold">Subject Progress</h3>
                  <p className="text-xs text-[#66635A]">Percentage score across last 6 full/sectional mocks</p>
                </div>
                <LibraryTag lib="Recharts" visible={ctrl.showLibBadges} />
              </div>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SUBJECT_TRENDS}>
                    <CartesianGrid stroke="#EFECE3" strokeDasharray="3 3" />
                    <XAxis dataKey="mock" tick={{ fontSize: 11, fill: '#66635A' }} axisLine={false} tickLine={false} />
                    <YAxis domain={[40, 90]} tick={{ fontSize: 11, fill: '#66635A' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFF',
                        border: '1px solid #E2DFD5',
                        borderRadius: '8px',
                        fontSize: '12px',
                      }}
                    />
                    <Area type="monotone" dataKey="VARC" stroke="#1D4ED8" fill="#1D4ED8" fillOpacity={0.08} strokeWidth={2} />
                    <Area type="monotone" dataKey="DILR" stroke="#0F766E" fill="#0F766E" fillOpacity={0.06} strokeWidth={2} />
                    <Area type="monotone" dataKey="QA" stroke="#B45309" fill="#B45309" fillOpacity={0.05} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E2DFD5] bg-white p-5">
              <div>
                <h3 className="font-serif-passage text-base font-semibold">Quick Actions</h3>
                <p className="mt-0.5 text-xs text-[#66635A]">Jump straight into focused workflows</p>
              </div>
              <div className="mt-4 space-y-2">
                {[
                  { label: 'Daily Practice Problem (DPP)', sub: '12 mixed Qs · 20m', icon: Flame, action: () => ctrl.setScreen('exam') },
                  { label: 'Weak Area Radar', sub: 'Time & Work · Tournaments', icon: Layers, action: () => ctrl.setScreen('analysis') },
                  { label: 'Attempt History Sheet', sub: '5 recent mocks synced', icon: FileText, action: () => ctrl.setHistoryOpen(true) },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className="flex w-full items-center gap-3 rounded-lg border border-[#ECE9DF] bg-[#FAF9F5] p-3 text-left transition hover:border-[#1D4ED8]/60 hover:bg-white"
                  >
                    <item.icon className="h-4 w-4 shrink-0 text-[#1D4ED8]" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-semibold">{item.label}</div>
                      <div className="text-[11px] text-[#66635A]">{item.sub}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* SCREEN 2: EXAM CONSOLE */}
      {ctrl.screen === 'exam' && (
        <main className="mx-auto max-w-6xl px-5 py-5">
          {/* Exam Console Header Bar */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2DFD5] bg-white px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="font-serif-passage text-sm font-semibold">AIMCAT 2418 · Live Console</span>
              <span className="rounded bg-[#EFF4FF] px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8]">
                {q.sec}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => ctrl.setCalcOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD5] px-2.5 py-1 text-xs font-medium hover:border-[#1D4ED8]"
              >
                <Calculator className="h-3.5 w-3.5" /> Calculator
              </button>
              <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#1C1B18] px-3 py-1 font-mono-num text-xs font-semibold text-white">
                <Clock className="h-3.5 w-3.5 text-amber-300" />
                {formatTimer(ctrl.secSecondsLeft)}
              </div>
            </div>
          </div>

          {/* Section Switcher */}
          <div className="mb-4 flex items-center justify-between gap-2 overflow-x-auto pb-1">
            <div className="flex gap-1.5">
              {(['VARC', 'DILR', 'QA'] as const).map((sec) => (
                <button
                  key={sec}
                  onClick={() => {
                    const idx = SAMPLE_QUESTIONS.findIndex((x) => x.sec === sec)
                    if (idx >= 0) ctrl.goToQuestion(idx)
                  }}
                  className={cn(
                    'rounded-lg border px-3 py-1.5 text-xs font-semibold transition',
                    q.sec === sec
                      ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                      : 'border-[#E2DFD5] bg-white text-[#5C594F] hover:border-[#1D4ED8]/50',
                  )}
                >
                  {sec}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-[#66635A]">
              Marking: +{q.marks} / {q.neg ? `−${q.neg}` : 'no negative (TITA)'}
            </span>
          </div>

          <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'lg:grid-cols-12')}>
            {/* Passage + Question */}
            <div className={cn('space-y-4', isMobile ? '' : 'lg:col-span-9')}>
              <div className={cn('grid gap-4 rounded-xl border border-[#DFDBD0] bg-white p-5', q.passage && !isMobile ? 'md:grid-cols-2' : 'grid-cols-1')}>
                {q.passage && (
                  <div className={cn('space-y-2.5', !isMobile && 'border-r border-[#EFECE3] pr-4')}>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                      {q.passageTitle}
                    </div>
                    <p className="whitespace-pre-line font-serif-passage text-[14.5px] leading-relaxed text-[#2C2A25]">
                      {q.passage}
                    </p>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-[#F0EDE4] pb-2.5">
                    <span className="text-xs font-semibold">
                      Question {q.num} of {SAMPLE_QUESTIONS.length} · <span className="text-[#66635A]">{q.topic}</span>
                    </span>
                    <span className="rounded-full bg-[#F3F1EA] px-2 py-0.5 text-[11px] font-medium text-[#524F46]">
                      {q.difficulty}
                    </span>
                  </div>

                  <p className="whitespace-pre-line text-[14.5px] font-medium leading-relaxed">
                    {q.text}
                  </p>

                  {q.type === 'mcq' && q.options ? (
                    <div className="space-y-2">
                      {q.options.map((opt, idx) => {
                        const selected = ans === idx
                        return (
                          <button
                            key={idx}
                            onClick={() => ctrl.setAnswer(q.id, idx)}
                            className={cn(
                              'flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition',
                              selected
                                ? 'border-[#1D4ED8] bg-[#EFF4FF] text-[#172554]'
                                : 'border-[#E6E3DA] bg-[#FAF9F5]/60 hover:border-[#1D4ED8]/40 hover:bg-white',
                            )}
                          >
                            <span
                              className={cn(
                                'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold',
                                selected
                                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                  : 'border-[#CBC6B8] bg-white text-[#5C594F]',
                              )}
                            >
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="leading-snug">{opt}</span>
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <TitaKeypad
                      theme="editorial"
                      value={String(ans ?? '')}
                      onChange={(val) => ctrl.setAnswer(q.id, val)}
                    />
                  )}
                </div>
              </div>

              {/* Action Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2DFD5] bg-white px-4 py-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={ctrl.markAndNext}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-violet-300 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-800 hover:bg-violet-100"
                  >
                    <Bookmark className="h-3.5 w-3.5" /> Mark & Next
                  </button>
                  <button
                    onClick={ctrl.clearResponse}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2DFD5] px-3 py-1.5 text-xs font-medium text-[#5C594F] hover:bg-stone-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Clear
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => ctrl.goToQuestion(ctrl.curQIdx - 1)}
                    className="rounded-lg border border-[#E2DFD5] px-3 py-1.5 text-xs font-medium hover:bg-stone-100"
                  >
                    Previous
                  </button>
                  <button
                    onClick={ctrl.saveAndNext}
                    className="rounded-lg bg-[#1D4ED8] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                  >
                    Save & Next
                  </button>
                </div>
              </div>
            </div>

            {/* Question Palette */}
            <aside className={cn('space-y-4 rounded-xl border border-[#E2DFD5] bg-white p-4', isMobile ? '' : 'lg:col-span-3')}>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#706C61]">
                  Question Palette
                </div>
                <p className="mt-0.5 text-[11px] text-[#66635A]">{ctrl.candidateName} · {q.sec}</p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {SAMPLE_QUESTIONS.map((item, idx) => {
                  const st = ctrl.getQuestionStatus(item.id)
                  const isCur = idx === ctrl.curQIdx
                  const styleMap = {
                    none: 'border-[#DEDAD0] bg-[#F5F3EC] text-[#5C594F]',
                    na: 'border-rose-300 bg-rose-50 text-rose-800',
                    ans: 'border-emerald-400 bg-emerald-600 text-white',
                    mk: 'border-violet-400 bg-violet-600 text-white',
                    mkans: 'border-violet-500 bg-violet-700 text-white ring-2 ring-emerald-400',
                  }
                  return (
                    <button
                      key={item.id}
                      onClick={() => ctrl.goToQuestion(idx)}
                      className={cn(
                        'flex h-10 flex-col items-center justify-center rounded-lg border font-mono-num text-xs font-semibold transition',
                        styleMap[st],
                        isCur && 'ring-2 ring-[#1D4ED8] ring-offset-1',
                      )}
                    >
                      <span>{item.num}</span>
                      <span className="text-[9px] opacity-75">{item.sec}</span>
                    </button>
                  )
                })}
              </div>

              <div className="space-y-1.5 border-t border-[#F0EDE4] pt-3 text-[11px] text-[#66635A]">
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" /> Answered</div>
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-xs bg-violet-600" /> Marked for Review</div>
                <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-xs bg-rose-200" /> Not Answered</div>
              </div>

              <button
                onClick={ctrl.submitSection}
                className="w-full rounded-lg bg-[#1C1B18] py-2 text-xs font-semibold text-white hover:bg-black"
              >
                Submit Mock & View Analysis
              </button>
            </aside>
          </div>
        </main>
      )}

      {/* SCREEN 3: ANALYSIS */}
      {ctrl.screen === 'analysis' && (
        <main className="mx-auto max-w-6xl space-y-5 px-5 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#706C61]">
                AIMCAT 2418 · Post-Test Report
              </span>
              <h1 className="font-serif-passage text-2xl font-semibold">Performance & Topic Diagnostics</h1>
            </div>
            <LibraryTag lib="NumberFlow + Recharts" visible={ctrl.showLibBadges} />
          </div>

          {/* KPI Strip */}
          <div className={cn('grid gap-3', isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
            {[
              { label: 'Total Score', val: 94, suffix: ' / 198', tone: 'text-[#1D4ED8]' },
              { label: 'Est. Percentile', val: 97.8, suffix: '%ile', tone: 'text-emerald-700' },
              { label: 'Accuracy', val: 79, suffix: '%', tone: 'text-[#1C1B18]' },
              { label: 'Negative Lost', val: 14, suffix: ' marks', tone: 'text-rose-700' },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-xl border border-[#E2DFD5] bg-white p-4">
                <div className="text-[11px] font-medium uppercase tracking-wider text-[#706C61]">
                  {kpi.label}
                </div>
                <div className={cn('mt-1 font-mono-num text-2xl font-semibold', kpi.tone)}>
                  <NumberFlow value={kpi.val} />
                  <span className="text-xs font-normal text-[#66635A]">{kpi.suffix}</span>
                </div>
              </div>
            ))}
          </div>

          <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'lg:grid-cols-2')}>
            <div className="rounded-xl border border-[#E2DFD5] bg-white p-5">
              <h3 className="font-serif-passage text-base font-semibold">Marks Lost by Topic</h3>
              <p className="mb-4 text-xs text-[#66635A]">Includes negative marks and missed reachable questions</p>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={TOPIC_LOSSES} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid stroke="#EFECE3" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 11, fill: '#66635A' }} />
                    <YAxis dataKey="topic" type="category" width={125} tick={{ fontSize: 11, fill: '#1C1B18' }} />
                    <Tooltip />
                    <Bar dataKey="lost" fill="#DC2626" radius={[0, 4, 4, 0]} barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-3 rounded-xl border border-[#E2DFD5] bg-white p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-serif-passage text-base font-semibold">Actionable Insights</h3>
                <Sparkles className="h-4 w-4 text-[#1D4ED8]" />
              </div>
              <div className="space-y-2.5 text-xs leading-relaxed">
                <div className="rounded-lg border-l-4 border-rose-500 bg-rose-50/70 p-3">
                  <div className="font-semibold text-rose-900">4 Time Sinks Cost 11m 40s</div>
                  <p className="mt-0.5 text-rose-800/80">
                    Games & Tournaments Q3 consumed 7m 12s before being marked & left blank.
                  </p>
                </div>
                <div className="rounded-lg border-l-4 border-amber-500 bg-amber-50/70 p-3">
                  <div className="font-semibold text-amber-900">3 Easy QA Questions Unseen</div>
                  <p className="mt-0.5 text-amber-800/80">
                    Time & Work and Quadratics TITA were never opened in the final 6 minutes.
                  </p>
                </div>
                <div className="rounded-lg border-l-4 border-emerald-600 bg-emerald-50/70 p-3">
                  <div className="font-semibold text-emerald-900">Strong VARC Accuracy (78%)</div>
                  <p className="mt-0.5 text-emerald-800/80">
                    RC Inference pace is 1m 34s — right on 99%ile benchmark.
                  </p>
                </div>
              </div>
              <button
                onClick={() => toast.success('Generated 10-question Time & Work + Tournaments drill')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Start Targeted Mistake Drill
              </button>
            </div>
          </div>
        </main>
      )}
    </div>
  )
}
