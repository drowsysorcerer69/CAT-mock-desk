import NumberFlow from '@number-flow/react'
import {
  Bookmark,
  Calculator,
  ChevronRight,
  Clock,
  Command as CommandIcon,
  Flame,
  History,
  Layers,
  Mic,
  Play,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { toast } from 'sonner'
import { Drawer } from 'vaul'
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

export function TactileLook({ ctrl }: { ctrl: MockDeskController }) {
  const isMobile = ctrl.viewport === 'mobile'
  const q = ctrl.currentQuestion
  const ans = ctrl.answers[q.id]
  const [paletteSheetOpen, setPaletteSheetOpen] = useState(false)
  const [voicePlaying, setVoicePlaying] = useState(false)

  return (
    <div className="min-h-full bg-gradient-to-br from-[#F4F3FF] via-[#F8FAFC] to-[#EEF2FF] text-slate-900">
      {/* Floating Tactile Header */}
      <header className="sticky top-0 z-20 px-4 pt-3">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/80 bg-white/75 px-4 py-2.5 shadow-[0_8px_30px_rgba(109,40,217,0.08)] backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            {/* RareUI Fluid Orb mini mark */}
            <div className="relative flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-md shadow-violet-500/25">
              <div className="animate-orb h-4 w-4 rounded-full bg-white/85 blur-[1px]" />
              <Sparkles className="absolute h-4 w-4 text-violet-700" />
            </div>
            <div>
              <div className="font-display text-sm font-bold tracking-tight">CAT Mock Desk</div>
              <div className="text-[11px] text-slate-500">Tactile Android & Motion Edition</div>
            </div>
          </div>

          {/* Motion shared-element layoutId tabs */}
          <div className="flex items-center gap-2">
            <LibraryTag lib="Motion layoutId" tone="indigo" visible={ctrl.showLibBadges} />
            <div className="flex rounded-full bg-slate-100/90 p-1">
              {[
                ['home', 'Home'],
                ['exam', 'Exam'],
                ['analysis', 'Insights'],
              ].map(([id, label]) => {
                const active = ctrl.screen === id
                return (
                  <button
                    key={id}
                    onClick={() => ctrl.setScreen(id as typeof ctrl.screen)}
                    className={cn(
                      'relative rounded-full px-3.5 py-1 text-xs font-semibold transition-colors',
                      active ? 'text-white' : 'text-slate-600 hover:text-slate-900',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="tactile-nav-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => ctrl.setHistoryOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs"
            >
              <History className="h-3.5 w-3.5 text-violet-600" />
              {!isMobile && 'History'}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => ctrl.setCmdOpen(true)}
              className="rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-2xs"
              title="Command palette (⌘K)"
            >
              <CommandIcon className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </header>

      {/* SCREEN 1: HOME */}
      {ctrl.screen === 'home' && (
        <main className="mx-auto max-w-6xl space-y-5 px-4 py-5">
          {/* Hero Squircle with RareUI Orb + Voice Note Recap */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            className="relative overflow-hidden rounded-[28px] border border-white bg-white/85 p-6 shadow-[0_20px_50px_-20px_rgba(109,40,217,0.18)] backdrop-blur-md"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-gradient-to-br from-violet-300/35 to-sky-300/30 blur-2xl" />
            <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                {/* RareUI Animated Matrix / Fluid Orb */}
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-600 via-indigo-600 to-fuchsia-600 shadow-lg shadow-violet-500/30">
                  <div className="animate-orb h-9 w-9 rounded-full bg-white/30 blur-xs" />
                  <div className="absolute h-6 w-6 rounded-full bg-white/85 shadow-inner" />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-bold text-violet-700">
                      14 Mistakes Due
                    </span>
                    <LibraryTag lib="RareUI Orb + NumberFlow" tone="indigo" visible={ctrl.showLibBadges} />
                  </div>
                  <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">
                    Hey {ctrl.candidateName}, ready to push past 98%ile?
                  </h1>
                  <p className="mt-1 text-xs text-slate-500">
                    AIMCAT 2418 paused at{' '}
                    <span className="font-mono-num font-semibold text-slate-900">
                      {formatTimer(ctrl.secSecondsLeft)}
                    </span>{' '}
                    · Streak:{' '}
                    <span className="font-mono-num font-semibold text-violet-700">
                      <NumberFlow value={9} /> days
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => ctrl.setScreen('exam')}
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-lg shadow-violet-500/25"
                >
                  <Play className="h-3.5 w-3.5 fill-current" /> Resume AIMCAT
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    setVoicePlaying((v) => !v)
                    toast('RareUI Audio Recap', {
                      description: 'Playing 45s summary of your DILR & QA misses',
                    })
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl border border-violet-200 bg-violet-50/80 px-4 py-3 text-xs font-semibold text-violet-800"
                >
                  <Mic className="h-3.5 w-3.5" />
                  {voicePlaying ? 'Playing Recap…' : '45s Mistake Recap'}
                </motion.button>
              </div>
            </div>
          </motion.section>

          {/* Squircle Category Grid */}
          <div className={cn('grid gap-3.5', isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
            {PAPER_CATEGORIES.map((cat, idx) => (
              <motion.button
                key={cat.id}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
                onClick={() => {
                  toast.success(`Opened ${cat.name}`)
                  ctrl.setScreen('exam')
                }}
                className="flex flex-col justify-between rounded-[24px] border border-white bg-white/80 p-4 text-left shadow-sm transition hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    {idx === 0 ? <Layers className="h-4 w-4" /> : idx === 1 ? <Clock className="h-4 w-4" /> : idx === 2 ? <Zap className="h-4 w-4" /> : <Flame className="h-4 w-4" />}
                  </span>
                  <span className="font-mono-num text-xs font-bold text-violet-700">
                    <NumberFlow value={cat.avgPct} suffix="%" />
                  </span>
                </div>
                <div className="mt-4">
                  <div className="font-display text-sm font-bold">{cat.name}</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">{cat.papers} papers</div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Trend + Vaul Sheet Preview Card */}
          <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'lg:grid-cols-3')}>
            <div className="rounded-[26px] border border-white bg-white/85 p-5 shadow-sm lg:col-span-2">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h2 className="font-display text-base font-bold">Momentum Curve</h2>
                  <p className="text-xs text-slate-500">Overall percentile score climb</p>
                </div>
                <LibraryTag lib="Recharts" tone="indigo" visible={ctrl.showLibBadges} />
              </div>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={SUBJECT_TRENDS}>
                    <defs>
                      <linearGradient id="tacGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7C3AED" stopOpacity={0.32} />
                        <stop offset="100%" stopColor="#7C3AED" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="mock" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <Tooltip />
                    <Area type="monotone" dataKey="overall" stroke="#7C3AED" strokeWidth={3} fill="url(#tacGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[26px] border border-white bg-gradient-to-br from-slate-900 to-indigo-950 p-5 text-white shadow-lg">
              <div>
                <LibraryTag lib="Vaul Bottom Sheet" tone="dark" visible={ctrl.showLibBadges} />
                <h3 className="mt-3 font-display text-lg font-bold">Swipeable History Sheet</h3>
                <p className="mt-1 text-xs text-slate-300">
                  Built with Vaul for native-feeling thumb gestures on your Android APK.
                </p>
              </div>
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={() => ctrl.setHistoryOpen(true)}
                className="mt-5 flex items-center justify-between rounded-2xl bg-white/15 px-4 py-3 text-xs font-semibold text-white backdrop-blur-xs hover:bg-white/25"
              >
                <span>Pull up 5 recent attempts</span>
                <ChevronRight className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </main>
      )}

      {/* SCREEN 2: EXAM CONSOLE */}
      {ctrl.screen === 'exam' && (
        <main className="mx-auto max-w-6xl space-y-4 px-4 py-5">
          {/* Exam Floating Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white bg-white/85 px-4 py-2.5 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-violet-600 px-2.5 py-0.5 text-[11px] font-bold text-white">
                {q.sec}
              </span>
              <span className="font-display text-sm font-bold">Q{q.num} · {q.topic}</span>
            </div>
            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => ctrl.setCalcOpen(true)}
                className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
              >
                <Calculator className="h-3.5 w-3.5" /> Calc
              </motion.button>

              {/* Vaul Question Palette Trigger */}
              <Drawer.Root open={paletteSheetOpen} onOpenChange={setPaletteSheetOpen}>
                <Drawer.Trigger asChild>
                  <motion.button
                    whileTap={{ scale: 0.94 }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1.5 text-xs font-bold text-violet-800"
                  >
                    Palette ({ctrl.curQIdx + 1}/{SAMPLE_QUESTIONS.length})
                  </motion.button>
                </Drawer.Trigger>
                <Drawer.Portal>
                  <Drawer.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs" />
                  <Drawer.Content className="fixed inset-x-0 bottom-0 z-50 mx-auto max-w-md rounded-t-3xl bg-white p-5 shadow-2xl outline-none">
                    <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-slate-200" />
                    <Drawer.Title className="font-display text-base font-bold">
                      Question Palette (Vaul Sheet)
                    </Drawer.Title>
                    <p className="mb-4 text-xs text-slate-500">Tap any question to jump immediately</p>
                    <div className="grid grid-cols-3 gap-2.5">
                      {SAMPLE_QUESTIONS.map((item, idx) => {
                        const st = ctrl.getQuestionStatus(item.id)
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              ctrl.goToQuestion(idx)
                              setPaletteSheetOpen(false)
                            }}
                            className={cn(
                              'rounded-2xl border p-3 text-left transition',
                              idx === ctrl.curQIdx
                                ? 'border-violet-600 bg-violet-50 ring-2 ring-violet-500/30'
                                : 'border-slate-200 bg-slate-50',
                            )}
                          >
                            <div className="flex items-center justify-between font-mono-num text-xs font-bold">
                              <span>Q{item.num}</span>
                              <span
                                className={cn(
                                  'h-2.5 w-2.5 rounded-full',
                                  st === 'ans'
                                    ? 'bg-emerald-500'
                                    : st === 'mk' || st === 'mkans'
                                      ? 'bg-violet-600'
                                      : st === 'na'
                                        ? 'bg-rose-400'
                                        : 'bg-slate-300',
                                )}
                              />
                            </div>
                            <div className="mt-1 truncate text-[11px] text-slate-500">{item.sec}</div>
                          </button>
                        )
                      })}
                    </div>
                  </Drawer.Content>
                </Drawer.Portal>
              </Drawer.Root>

              <div className="rounded-full bg-slate-900 px-3 py-1.5 font-mono-num text-xs font-bold text-white">
                {formatTimer(ctrl.secSecondsLeft)}
              </div>
            </div>
          </div>

          {/* Question Card */}
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={cn(
              'grid gap-5 rounded-[28px] border border-white bg-white/90 p-5 shadow-sm',
              q.passage && !isMobile ? 'md:grid-cols-2' : 'grid-cols-1',
            )}
          >
            {q.passage && (
              <div className="rounded-2xl bg-slate-50/90 p-4">
                <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-violet-700">
                  {q.passageTitle}
                </div>
                <p className="whitespace-pre-line font-serif-passage text-[14px] leading-relaxed text-slate-700">
                  {q.passage}
                </p>
              </div>
            )}

            <div className="space-y-4">
              <p className="whitespace-pre-line text-[15px] font-medium leading-relaxed text-slate-900">
                {q.text}
              </p>

              {q.type === 'mcq' && q.options ? (
                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => {
                    const selected = ans === idx
                    return (
                      <motion.button
                        key={idx}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => ctrl.setAnswer(q.id, idx)}
                        className={cn(
                          'flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left text-sm transition',
                          selected
                            ? 'border-violet-600 bg-violet-50/90 text-violet-950 shadow-xs'
                            : 'border-slate-200 bg-white hover:border-violet-300',
                        )}
                      >
                        <span
                          className={cn(
                            'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                            selected ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600',
                          )}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </motion.button>
                    )
                  })}
                </div>
              ) : (
                <TitaKeypad
                  theme="tactile"
                  value={String(ans ?? '')}
                  onChange={(v) => ctrl.setAnswer(q.id, v)}
                />
              )}
            </div>
          </motion.div>

          {/* Bottom Tactile Action Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-3xl border border-white bg-white/85 px-4 py-3 shadow-sm">
            <div className="flex gap-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={ctrl.markAndNext}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-violet-100 px-3.5 py-2 text-xs font-bold text-violet-800"
              >
                <Bookmark className="h-3.5 w-3.5" /> Mark & Next
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={ctrl.clearResponse}
                className="inline-flex items-center gap-1 rounded-2xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Clear
              </motion.button>
            </div>
            <div className="flex gap-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={ctrl.submitSection}
                className="rounded-2xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700"
              >
                Submit
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={ctrl.saveAndNext}
                className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-md shadow-violet-500/25"
              >
                Save & Next
              </motion.button>
            </div>
          </div>
        </main>
      )}

      {/* SCREEN 3: ANALYSIS */}
      {ctrl.screen === 'analysis' && (
        <main className="mx-auto max-w-6xl space-y-5 px-4 py-5">
          <div className={cn('grid gap-3.5', isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
            {[
              { label: 'Score', val: 94, suffix: '/198' },
              { label: 'Percentile', val: 97.8, suffix: '%' },
              { label: 'Accuracy', val: 79, suffix: '%' },
              { label: 'Time Sinks', val: 4, suffix: ' Qs' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-[24px] border border-white bg-white/85 p-4 shadow-sm">
                <div className="text-xs font-medium text-slate-500">{stat.label}</div>
                <div className="mt-1 font-mono-num text-2xl font-bold text-violet-700">
                  <NumberFlow value={stat.val} />
                  <span className="text-xs font-semibold text-slate-400">{stat.suffix}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[28px] border border-white bg-white/90 p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold">Topic Loss Pills</h2>
                <p className="text-xs text-slate-500">Tap any topic to launch a micro-sprint</p>
              </div>
              <LibraryTag lib="RareUI + Sonner" tone="indigo" visible={ctrl.showLibBadges} />
            </div>
            <div className="space-y-2.5">
              {TOPIC_LOSSES.map((t) => (
                <motion.button
                  key={t.topic}
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => toast.success(`Starting ${t.topic} repair drill`)}
                  className="flex w-full items-center justify-between rounded-2xl border border-slate-100 bg-slate-50/80 p-3.5 text-left transition hover:border-violet-300 hover:bg-white"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-violet-100 px-2 py-0.5 text-[10px] font-bold text-violet-800">
                        {t.section}
                      </span>
                      <span className="text-sm font-semibold">{t.topic}</span>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">
                      Accuracy {t.accuracy}% · Avg {t.avgSec}s vs {t.idealSec}s ideal
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono-num text-sm font-bold text-rose-600">−{t.lost}m</div>
                    <div className="text-[11px] font-semibold text-slate-400">{t.verdict}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </main>
      )}
    </div>
  )
}
