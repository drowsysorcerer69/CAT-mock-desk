import NumberFlow from '@number-flow/react'
import {
  ArrowUp,
  Bookmark,
  Bot,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  Command as CommandIcon,
  Cpu,
  History,
  Play,
  RotateCcw,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { toast } from 'sonner'
import { LibraryTag } from '../components/shared/LibraryTag'
import { TitaKeypad } from '../components/shared/TitaKeypad'
import {
  AI_STREAM_TEXT,
  AI_THINKING_STEPS,
  PAPER_CATEGORIES,
  SAMPLE_QUESTIONS,
  SECTION_PACE_DIFF,
  TOPIC_LOSSES,
} from '../data/mockDeskData'
import type { MockDeskController } from '../hooks/useMockDeskState'
import { cn } from '../lib/utils'

function formatTimer(sec: number) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

export function AiNativeLook({ ctrl }: { ctrl: MockDeskController }) {
  const isMobile = ctrl.viewport === 'mobile'
  const q = ctrl.currentQuestion
  const ans = ctrl.answers[q.id]
  const [promptInput, setPromptInput] = useState('')
  const [thinkingExpanded, setThinkingExpanded] = useState(true)

  const handleSend = () => {
    if (!promptInput.trim()) return
    ctrl.sendAiPrompt(promptInput)
    setPromptInput('')
  }

  return (
    <div className="min-h-full bg-[#F6F7F8] text-zinc-900">
      {/* Beautiful UI Framed Shell */}
      <div className="mx-auto min-h-full max-w-6xl border-x border-dashed border-zinc-300/80 bg-white">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-zinc-300/80 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-700 text-white">
              <Bot className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight">CAT Mock Desk · Agentic</span>
                <LibraryTag lib="Beautiful UI Primitives" tone="teal" visible={ctrl.showLibBadges} />
              </div>
              <p className="text-[11px] text-zinc-500">Crafted for AI-guided mock review & drills</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 text-xs font-medium">
              {[
                ['home', 'Desk'],
                ['exam', 'Exam'],
                ['analysis', 'AI Review'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => ctrl.setScreen(id as typeof ctrl.screen)}
                  className={cn(
                    'rounded-md px-3 py-1 transition',
                    ctrl.screen === id
                      ? 'bg-white text-zinc-900 shadow-2xs ring-1 ring-zinc-200/70'
                      : 'text-zinc-500 hover:text-zinc-900',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              onClick={() => ctrl.setHistoryOpen(true)}
              className="rounded-lg border border-zinc-200 bg-white p-1.5 text-zinc-600 hover:border-teal-500"
              title="Attempt History"
            >
              <History className="h-4 w-4" />
            </button>
            <button
              onClick={() => ctrl.setCmdOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:border-teal-500"
            >
              <CommandIcon className="h-3.5 w-3.5" /> ⌘K
            </button>
          </div>
        </header>

        {/* SCREEN 1: HOME */}
        {ctrl.screen === 'home' && (
          <main className="divide-y divide-dashed divide-zinc-300/80">
            {/* Agentic Study Brief */}
            <section className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600">
                    <Wrench className="h-3 w-3 text-teal-700" /> Indexed 66 Papers
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600">
                    <Cpu className="h-3 w-3 text-teal-700" /> 14 Spaced Mistakes Due
                  </span>
                </div>
                <LibraryTag lib="Tool Chips + Approval Card" tone="teal" visible={ctrl.showLibBadges} />
              </div>

              <div className={cn('mt-4 grid gap-4', isMobile ? 'grid-cols-1' : 'lg:grid-cols-12')}>
                <div className={cn('space-y-3', !isMobile && 'lg:col-span-7')}>
                  <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                    Ready for today’s mock session, {ctrl.candidateName}.
                  </h1>
                  <p className="text-xs leading-relaxed text-zinc-600">
                    Your last full-length paper (<strong>AIMCAT 2418</strong>) scored{' '}
                    <span className="font-mono-num font-semibold text-zinc-900">
                      <NumberFlow value={94} />/198
                    </span>
                    . Your AI study coach prepared a targeted recovery plan or you can resume your active test.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      onClick={() => ctrl.setScreen('exam')}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" /> Resume Exam Console
                    </button>
                    <button
                      onClick={() => ctrl.setScreen('analysis')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-teal-700" /> Open AI Review Desk
                    </button>
                  </div>
                </div>

                {/* Human-in-the-loop Approval Card */}
                <div className={cn('rounded-xl border border-zinc-200 bg-zinc-50/70 p-4', !isMobile && 'lg:col-span-5')}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                      Proposed Drill · Approval Card
                    </span>
                    <span className="font-mono-num text-[11px] text-zinc-500">12 Qs · 18m</span>
                  </div>
                  <p className="mt-1.5 text-xs font-medium text-zinc-900">
                    Build custom drill from your 4 Time Sinks (Tournaments + Time & Work)?
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {ctrl.drillApproved === 'pending' ? (
                      <>
                        <button
                          onClick={() => {
                            ctrl.setDrillApproved('approved')
                            toast.success('Custom drill generated and added to Speed Drills')
                          }}
                          className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-black"
                        >
                          <Check className="h-3.5 w-3.5" /> Approve & Build
                        </button>
                        <button
                          onClick={() => {
                            ctrl.setDrillApproved('dismissed')
                            toast('Skipped proposed drill')
                          }}
                          className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-600 hover:bg-zinc-100"
                        >
                          <X className="h-3.5 w-3.5" /> Dismiss
                        </button>
                      </>
                    ) : (
                      <div className="flex items-center gap-2 text-xs font-medium text-teal-700">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>
                          {ctrl.drillApproved === 'approved'
                            ? 'Drill approved & queued!'
                            : 'Proposal dismissed'}
                        </span>
                        <button
                          onClick={() => ctrl.setDrillApproved('pending')}
                          className="ml-2 text-[11px] text-zinc-500 underline"
                        >
                          Reset
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Records Grid */}
            <section className="p-5 sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Paper Collections
                </h2>
                <span className="text-[11px] text-zinc-400">66 total papers</span>
              </div>
              <div className={cn('grid gap-3', isMobile ? 'grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-4')}>
                {PAPER_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => ctrl.setScreen('exam')}
                    className="rounded-xl border border-zinc-200 bg-white p-3.5 text-left transition hover:border-teal-600"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold">{cat.name}</span>
                      <span className="font-mono-num text-xs font-semibold text-teal-700">
                        {cat.avgPct}%
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-500">{cat.desc}</p>
                    <div className="mt-3 border-t border-dashed border-zinc-200 pt-2 text-[11px] text-zinc-500">
                      {cat.papers} papers · {cat.attempts} runs
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Pace Diff Table */}
            <section className="p-5 sm:p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Section Pace Diff Table
                </h2>
                <LibraryTag lib="Beautiful UI Diff Table" tone="teal" visible={ctrl.showLibBadges} />
              </div>
              <div className="overflow-x-auto rounded-xl border border-zinc-200">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-zinc-200 bg-zinc-50 text-[11px] font-semibold uppercase text-zinc-500">
                    <tr>
                      <th className="px-4 py-2.5">Section</th>
                      <th className="px-4 py-2.5">Score</th>
                      <th className="px-4 py-2.5">Your Pace</th>
                      <th className="px-4 py-2.5">Topper Pace</th>
                      <th className="px-4 py-2.5">Delta</th>
                      <th className="px-4 py-2.5">Signal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 bg-white">
                    {SECTION_PACE_DIFF.map((row) => (
                      <tr key={row.section} className="hover:bg-zinc-50/60">
                        <td className="px-4 py-2.5 font-semibold">{row.section}</td>
                        <td className="px-4 py-2.5 font-mono-num">{row.yourScore}</td>
                        <td className="px-4 py-2.5 font-mono-num">{row.yourPace}</td>
                        <td className="px-4 py-2.5 font-mono-num text-zinc-500">{row.topperPace}</td>
                        <td className="px-4 py-2.5 font-mono-num font-semibold text-amber-700">{row.delta}</td>
                        <td className="px-4 py-2.5">
                          <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-700">
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </main>
        )}

        {/* SCREEN 2: EXAM CONSOLE */}
        {ctrl.screen === 'exam' && (
          <main className="p-5 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="rounded bg-teal-700 px-2 py-0.5 text-[11px] font-semibold text-white">
                  {q.sec}
                </span>
                <span className="text-xs font-semibold">
                  Q{q.num}/{SAMPLE_QUESTIONS.length} · {q.topic}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => ctrl.setCalcOpen(true)}
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium"
                >
                  <Calculator className="h-3.5 w-3.5" /> Calculator
                </button>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-2.5 py-1 font-mono-num text-xs font-semibold text-white">
                  <Clock className="h-3.5 w-3.5 text-teal-400" />
                  {formatTimer(ctrl.secSecondsLeft)}
                </span>
              </div>
            </div>

            <div className={cn('grid gap-5', isMobile ? 'grid-cols-1' : 'lg:grid-cols-12')}>
              <div className={cn('space-y-4', !isMobile && 'lg:col-span-9')}>
                <div className={cn('grid gap-5 rounded-xl border border-zinc-200 p-5', q.passage && !isMobile ? 'md:grid-cols-2' : 'grid-cols-1')}>
                  {q.passage && (
                    <div className={cn('space-y-2', !isMobile && 'border-r border-dashed border-zinc-200 pr-4')}>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                        {q.passageTitle}
                      </div>
                      <p className="whitespace-pre-line font-serif-passage text-[14px] leading-relaxed text-zinc-700">
                        {q.passage}
                      </p>
                    </div>
                  )}

                  <div className="space-y-4">
                    <p className="whitespace-pre-line text-sm font-medium leading-relaxed">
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
                                'flex w-full items-start gap-3 rounded-lg border p-3 text-left text-xs transition sm:text-sm',
                                selected
                                  ? 'border-teal-700 bg-teal-50/70 text-teal-950'
                                  : 'border-zinc-200 bg-white hover:border-teal-400',
                              )}
                            >
                              <span
                                className={cn(
                                  'flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold',
                                  selected ? 'bg-teal-700 text-white' : 'bg-zinc-100 text-zinc-600',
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
                        theme="ai"
                        value={String(ans ?? '')}
                        onChange={(v) => ctrl.setAnswer(q.id, v)}
                      />
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5">
                  <div className="flex gap-2">
                    <button
                      onClick={ctrl.markAndNext}
                      className="inline-flex items-center gap-1 rounded-md border border-violet-300 bg-violet-50 px-3 py-1.5 text-xs font-semibold text-violet-800"
                    >
                      <Bookmark className="h-3.5 w-3.5" /> Mark & Next
                    </button>
                    <button
                      onClick={ctrl.clearResponse}
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-600"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Clear
                    </button>
                  </div>
                  <button
                    onClick={ctrl.saveAndNext}
                    className="rounded-md bg-teal-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
                  >
                    Save & Next
                  </button>
                </div>
              </div>

              <aside className={cn('space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-4', !isMobile && 'lg:col-span-3')}>
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Question Status
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {SAMPLE_QUESTIONS.map((item, idx) => {
                    const st = ctrl.getQuestionStatus(item.id)
                    return (
                      <button
                        key={item.id}
                        onClick={() => ctrl.goToQuestion(idx)}
                        className={cn(
                          'rounded-lg border py-2 font-mono-num text-xs font-semibold',
                          st === 'ans'
                            ? 'border-teal-600 bg-teal-700 text-white'
                            : st === 'mk' || st === 'mkans'
                              ? 'border-violet-500 bg-violet-600 text-white'
                              : st === 'na'
                                ? 'border-rose-300 bg-rose-50 text-rose-700'
                                : 'border-zinc-200 bg-white text-zinc-600',
                          idx === ctrl.curQIdx && 'ring-2 ring-zinc-900',
                        )}
                      >
                        {item.num}
                      </button>
                    )
                  })}
                </div>
                <button
                  onClick={ctrl.submitSection}
                  className="w-full rounded-lg bg-zinc-900 py-2 text-xs font-semibold text-white hover:bg-black"
                >
                  Finish & Analyze with AI
                </button>
              </aside>
            </div>
          </main>
        )}

        {/* SCREEN 3: AI REVIEW */}
        {ctrl.screen === 'analysis' && (
          <main className="space-y-5 p-5 sm:p-6">
            {/* Thinking State */}
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setThinkingExpanded((v) => !v)}
                  className="flex items-center gap-2 text-xs font-semibold text-zinc-800"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-teal-600" />
                  <span>Agentic Thinking Trace · 4 steps completed</span>
                </button>
                <LibraryTag lib="Beautiful UI Thinking + Task Rows" tone="teal" visible={ctrl.showLibBadges} />
              </div>
              {thinkingExpanded && (
                <div className="mt-3 space-y-1.5 border-l-2 border-teal-600/30 pl-3">
                  {AI_THINKING_STEPS.map((step, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-zinc-600">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-600" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Streaming Explanation + Chart */}
            <div className={cn('grid gap-4', isMobile ? 'grid-cols-1' : 'lg:grid-cols-12')}>
              <div className={cn('space-y-3 rounded-xl border border-zinc-200 p-5', !isMobile && 'lg:col-span-7')}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                    AI Mentor Summary
                  </span>
                  <span className="font-mono-num text-xs font-semibold text-zinc-500">94 / 198 · 97.8%ile</span>
                </div>
                <p className="text-sm leading-relaxed text-zinc-800">{AI_STREAM_TEXT}</p>

                {/* Interactive Follow-up Messages */}
                {ctrl.aiPromptHistory.length > 0 && (
                  <div className="space-y-2 border-t border-dashed border-zinc-200 pt-3">
                    {ctrl.aiPromptHistory.map((m, idx) => (
                      <div
                        key={idx}
                        className={cn(
                          'rounded-lg px-3 py-2 text-xs leading-relaxed',
                          m.role === 'user'
                            ? 'ml-8 bg-zinc-900 text-white'
                            : 'mr-4 border border-teal-200 bg-teal-50/70 text-zinc-800',
                        )}
                      >
                        {m.text}
                      </div>
                    ))}
                  </div>
                )}

                {/* Beautiful UI Prompt Bar */}
                <div className="space-y-2 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'How do I solve DILR Set 1 faster?',
                      'Why did I lose time in QA?',
                      'What gets me to 99.5%ile?',
                    ].map((preset) => (
                      <button
                        key={preset}
                        onClick={() => ctrl.sendAiPrompt(preset)}
                        className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 hover:border-teal-600 hover:bg-white"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-3 py-2 focus-within:border-teal-600">
                    <input
                      value={promptInput}
                      onChange={(e) => setPromptInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                      placeholder="Ask AI Mentor about any question or time sink…"
                      className="w-full bg-transparent text-xs outline-none"
                    />
                    <button
                      onClick={handleSend}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-white hover:bg-teal-800"
                      aria-label="Send prompt"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className={cn('rounded-xl border border-zinc-200 p-5', !isMobile && 'lg:col-span-5')}>
                <h3 className="text-sm font-semibold">Marks Lost by Topic</h3>
                <p className="mb-3 text-xs text-zinc-500">Top areas to convert next</p>
                <div className="h-56 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={TOPIC_LOSSES} layout="vertical" margin={{ left: 10 }}>
                      <XAxis type="number" tick={{ fontSize: 11, fill: '#71717A' }} />
                      <YAxis dataKey="topic" type="category" width={115} tick={{ fontSize: 11, fill: '#18181B' }} />
                      <Tooltip />
                      <Bar dataKey="lost" fill="#0F766E" radius={[0, 4, 4, 0]} barSize={14} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  )
}
