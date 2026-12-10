import NumberFlow from '@number-flow/react'
import {
  Activity,
  Bookmark,
  Calculator,
  Clock,
  Command as CommandIcon,
  FileBarChart2,
  Flame,
  History,
  Home,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react'
import { motion } from 'motion/react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { toast } from 'sonner'
import { LibraryTag } from '../components/shared/LibraryTag'
import { TitaKeypad } from '../components/shared/TitaKeypad'
import {
  PAPER_CATEGORIES,
  SAMPLE_QUESTIONS,
  SUBJECT_TRENDS,
  TOPIC_LOSSES,
} from '../data/mockDeskData'
import type { MockDeskController } from '../hooks/useMockDeskState'
import { cn } from '../lib/utils'

function formatTimer(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function LuminousLook({ ctrl }: { ctrl: MockDeskController }) {
  const isMobile = ctrl.viewport === 'mobile'
  const q = ctrl.currentQuestion
  const ans = ctrl.answers[q.id]

  return (
    <div className="bg-dot-grid-dark relative min-h-full overflow-hidden bg-[#09090B] pb-24 text-zinc-100">
      {/* Aceternity UI Ambient Spotlight */}
      <div className="animate-spotlight pointer-events-none absolute top-0 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-b from-sky-500/20 via-indigo-500/10 to-transparent blur-3xl" />

      {/* Top Studio Header */}
      <header className="relative z-10 border-b border-zinc-800/80 bg-[#09090B]/80 px-5 py-3.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-bold tracking-tight text-white">
                  CAT Mock Desk
                </span>
                <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                  NIGHT STUDIO
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LibraryTag lib="Aceternity + Magic UI + 21st.dev" tone="dark" visible={ctrl.showLibBadges} />
            <button
              onClick={() => ctrl.setCmdOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:border-sky-500/50 hover:text-white"
            >
              <CommandIcon className="h-3.5 w-3.5 text-sky-400" />
              <span>⌘K</span>
            </button>
          </div>
        </div>
      </header>

      {/* SCREEN 1: HOME BENTO GRID */}
      {ctrl.screen === 'home' && (
        <main className="relative z-10 mx-auto max-w-6xl space-y-5 px-5 py-6">
          {/* Magic UI Border-Beam Hero Card */}
          <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/90 p-[1px] shadow-2xl">
            <div className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-sky-500/30 via-violet-500/20 to-emerald-500/30 opacity-60 blur-md" />
            <div className="relative flex flex-col justify-between gap-5 rounded-[15px] bg-[#0B0C10] p-6 sm:flex-row sm:items-center">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Live Session Saved
                  </span>
                  <LibraryTag lib="Magic UI Border Beam + Shimmer" tone="dark" visible={ctrl.showLibBadges} />
                </div>
                <h1 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  AIMCAT 2418 · Focus Mode
                </h1>
                <p className="text-xs text-zinc-400">
                  {ctrl.candidateName} · Target <span className="text-sky-300">99.5%ile</span> · 14 spaced-repetition mistakes waiting
                </p>
              </div>

              {/* Magic UI Shimmer CTA */}
              <button
                onClick={() => ctrl.setScreen('exam')}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-sky-400/40 bg-gradient-to-b from-sky-500 to-blue-600 px-5 py-3 text-xs font-bold text-white shadow-[0_0_25px_rgba(56,189,248,0.35)] transition hover:brightness-110"
              >
                <span className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Resume Mock Console</span>
              </button>
            </div>
          </div>

          {/* Magic UI Bento Grid */}
          <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'md:grid-cols-12')}>
            {/* Bento Cell 1: Percentile & Streak (21st.dev style) */}
            <div className={cn('flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-950/85 p-5', !isMobile && 'md:col-span-4')}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">Projected CAT %ile</span>
                <Target className="h-4 w-4 text-sky-400" />
              </div>
              <div className="my-4">
                <div className="font-mono-num text-4xl font-bold tracking-tight text-white">
                  <NumberFlow value={97.8} />
                  <span className="text-lg text-sky-400">%</span>
                </div>
                <p className="mt-1 text-xs text-emerald-400">+1.9%ile over last 3 mocks</p>
              </div>
              <div className="flex items-center justify-between border-t border-zinc-800/80 pt-3 text-xs text-zinc-400">
                <span className="flex items-center gap-1.5">
                  <Flame className="h-3.5 w-3.5 text-amber-400" /> 9-day streak
                </span>
                <span className="font-mono-num text-zinc-200">14 due</span>
              </div>
            </div>

            {/* Bento Cell 2: Subject Trajectory */}
            <div className={cn('rounded-2xl border border-zinc-800/90 bg-zinc-950/85 p-5', !isMobile && 'md:col-span-8')}>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-sm font-bold text-white">Sectional Velocity</h2>
                  <p className="text-xs text-zinc-400">VARC vs DILR vs QA percentage trend</p>
                </div>
                <LibraryTag lib="Recharts Dark" tone="dark" visible={ctrl.showLibBadges} />
              </div>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SUBJECT_TRENDS}>
                    <XAxis dataKey="mock" tick={{ fontSize: 11, fill: '#71717A' }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#09090B',
                        border: '1px solid #27272A',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                    <Area type="monotone" dataKey="VARC" stroke="#38BDF8" fill="#38BDF8" fillOpacity={0.14} strokeWidth={2} />
                    <Area type="monotone" dataKey="DILR" stroke="#A78BFA" fill="#A78BFA" fillOpacity={0.12} strokeWidth={2} />
                    <Area type="monotone" dataKey="QA" stroke="#34D399" fill="#34D399" fillOpacity={0.1} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bento Cells 3..6: Paper Categories */}
            {PAPER_CATEGORIES.map((cat) => (
              <motion.button
                key={cat.id}
                whileHover={{ y: -2, borderColor: 'rgba(56, 189, 248, 0.5)' }}
                onClick={() => {
                  toast.success(`Launched ${cat.name}`)
                  ctrl.setScreen('exam')
                }}
                className={cn(
                  'group rounded-2xl border border-zinc-800/90 bg-zinc-950/80 p-4 text-left transition',
                  !isMobile && 'md:col-span-3',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">{cat.name}</span>
                  <span className="font-mono-num text-xs font-semibold text-sky-400">{cat.avgPct}%</span>
                </div>
                <p className="mt-1.5 text-[11px] text-zinc-400">{cat.desc}</p>
                <div className="mt-3 text-[11px] text-zinc-500">
                  {cat.papers} papers · {cat.attempts} attempts
                </div>
              </motion.button>
            ))}
          </div>
        </main>
      )}

      {/* SCREEN 2: EXAM CONSOLE */}
      {ctrl.screen === 'exam' && (
        <main className="relative z-10 mx-auto max-w-6xl space-y-4 px-5 py-5">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/90 px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="rounded-md bg-sky-500/15 px-2 py-0.5 text-[11px] font-bold text-sky-300">
                {q.sec}
              </span>
              <span className="text-xs font-semibold text-zinc-200">
                Q{q.num} of {SAMPLE_QUESTIONS.length} · {q.topic}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => ctrl.setCalcOpen(true)}
                className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300 hover:border-sky-500/50"
              >
                <Calculator className="h-3.5 w-3.5 text-sky-400" /> Calculator
              </button>
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono-num text-xs font-bold text-sky-300">
                <Clock className="h-3.5 w-3.5" />
                {formatTimer(ctrl.secSecondsLeft)}
              </div>
            </div>
          </div>

          <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'lg:grid-cols-12')}>
            <div className={cn('space-y-4', isMobile ? '' : 'lg:col-span-9')}>
              <div
                className={cn(
                  'grid gap-5 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-5',
                  q.passage && !isMobile ? 'md:grid-cols-2' : 'grid-cols-1',
                )}
              >
                {q.passage && (
                  <div className={cn('space-y-2', !isMobile && 'border-r border-zinc-800 pr-4')}>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                      {q.passageTitle}
                    </div>
                    <p className="whitespace-pre-line font-serif-passage text-[14px] leading-relaxed text-zinc-300">
                      {q.passage}
                    </p>
                  </div>
                )}

                <div className="space-y-4">
                  <p className="whitespace-pre-line text-sm font-medium leading-relaxed text-zinc-100">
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
                              'flex w-full items-start gap-3 rounded-xl border p-3 text-left text-xs transition sm:text-sm',
                              selected
                                ? 'border-sky-500 bg-sky-500/15 text-white'
                                : 'border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-700',
                            )}
                          >
                            <span
                              className={cn(
                                'flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold',
                                selected ? 'bg-sky-500 text-zinc-950' : 'bg-zinc-800 text-zinc-400',
                              )}
                            >
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{opt}</span>
                          </button>
                        )
                      })}
                    </div>
                  ) : (
                    <TitaKeypad
                      theme="luminous"
                      value={String(ans ?? '')}
                      onChange={(v) => ctrl.setAnswer(q.id, v)}
                    />
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/90 px-4 py-3">
                <div className="flex gap-2">
                  <button
                    onClick={ctrl.markAndNext}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/40 bg-violet-500/15 px-3 py-1.5 text-xs font-semibold text-violet-300"
                  >
                    <Bookmark className="h-3.5 w-3.5" /> Mark & Next
                  </button>
                  <button
                    onClick={ctrl.clearResponse}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" /> Clear
                  </button>
                </div>
                <button
                  onClick={ctrl.saveAndNext}
                  className="rounded-lg bg-sky-500 px-4 py-1.5 text-xs font-bold text-zinc-950 hover:bg-sky-400"
                >
                  Save & Next
                </button>
              </div>
            </div>

            <aside className={cn('space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-4', isMobile ? '' : 'lg:col-span-3')}>
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                Question Grid
              </div>
              <div className="grid grid-cols-3 gap-2">
                {SAMPLE_QUESTIONS.map((item, idx) => {
                  const st = ctrl.getQuestionStatus(item.id)
                  const isCur = idx === ctrl.curQIdx
                  return (
                    <button
                      key={item.id}
                      onClick={() => ctrl.goToQuestion(idx)}
                      className={cn(
                        'rounded-lg border py-2 font-mono-num text-xs font-bold transition',
                        st === 'ans'
                          ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300'
                          : st === 'mk' || st === 'mkans'
                            ? 'border-violet-500/50 bg-violet-500/20 text-violet-300'
                            : st === 'na'
                              ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                              : 'border-zinc-800 bg-zinc-900 text-zinc-400',
                        isCur && 'ring-2 ring-sky-400',
                      )}
                    >
                      {item.num}
                    </button>
                  )
                })}
              </div>
              <button
                onClick={ctrl.submitSection}
                className="w-full rounded-xl bg-white py-2 text-xs font-bold text-zinc-950 hover:bg-zinc-200"
              >
                Submit Mock
              </button>
            </aside>
          </div>
        </main>
      )}

      {/* SCREEN 3: ANALYSIS */}
      {ctrl.screen === 'analysis' && (
        <main className="relative z-10 mx-auto max-w-6xl space-y-5 px-5 py-6">
          <div className={cn('grid gap-3', isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
            {[
              { label: 'Score', val: 94, sub: '/ 198' },
              { label: 'Est. %ile', val: 97.8, sub: '%ile' },
              { label: 'Accuracy', val: 79, sub: '%' },
              { label: 'Time Lost', val: 11.7, sub: ' min' },
            ].map((k) => (
              <div key={k.label} className="rounded-2xl border border-zinc-800 bg-zinc-950/85 p-4">
                <div className="text-[11px] text-zinc-400">{k.label}</div>
                <div className="mt-1 font-mono-num text-2xl font-bold text-sky-400">
                  <NumberFlow value={k.val} />
                  <span className="text-xs font-normal text-zinc-500">{k.sub}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-950/90 p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-white">Marks Lost by Topic</h2>
              <LibraryTag lib="21st.dev + Recharts" tone="dark" visible={ctrl.showLibBadges} />
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={TOPIC_LOSSES} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#71717A' }} />
                  <YAxis dataKey="topic" type="category" width={130} tick={{ fontSize: 11, fill: '#E4E4E7' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#09090B',
                      border: '1px solid #27272A',
                      borderRadius: '10px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="lost" fill="#38BDF8" radius={[0, 6, 6, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      )}

      {/* Aceternity UI Floating Dock */}
      <div className="fixed bottom-4 left-1/2 z-30 -translate-x-1/2">
        <div className="flex items-center gap-1.5 rounded-2xl border border-zinc-800 bg-zinc-950/90 px-3 py-2 shadow-[0_10px_40px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          {[
            { id: 'home', label: 'Home', icon: Home, onClick: () => ctrl.setScreen('home'), active: ctrl.screen === 'home' },
            { id: 'exam', label: 'Console', icon: Activity, onClick: () => ctrl.setScreen('exam'), active: ctrl.screen === 'exam' },
            { id: 'analysis', label: 'Analytics', icon: FileBarChart2, onClick: () => ctrl.setScreen('analysis'), active: ctrl.screen === 'analysis' },
            { id: 'calc', label: 'Calc', icon: Calculator, onClick: () => ctrl.setCalcOpen(true), active: false },
            { id: 'hist', label: 'History', icon: History, onClick: () => ctrl.setHistoryOpen(true), active: false },
            { id: 'ai', label: '⌘K', icon: Sparkles, onClick: () => ctrl.setCmdOpen(true), active: false },
          ].map((item) => (
            <motion.button
              key={item.id}
              whileHover={{ y: -4, scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={item.onClick}
              className={cn(
                'flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-[10px] font-medium transition',
                item.active ? 'bg-sky-500/20 text-sky-300' : 'text-zinc-400 hover:bg-zinc-900 hover:text-white',
              )}
            >
              <item.icon className="h-4 w-4" />
              <span>{item.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}
