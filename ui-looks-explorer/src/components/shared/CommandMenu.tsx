import { Command } from 'cmdk'
import {
  BookOpen,
  Calculator,
  FileBarChart2,
  History,
  Home,
  Palette,
  Play,
  Search,
  Sparkles,
} from 'lucide-react'
import { EXAMS, LOOKS, SAMPLE_QUESTIONS, type ExamId } from '../../data/mockDeskData'
import type { MockDeskController } from '../../hooks/useMockDeskState'
import { cn } from '../../lib/utils'

export function CommandMenu({ ctrl }: { ctrl: MockDeskController }) {
  if (!ctrl.cmdOpen) return null

  const isDark = ctrl.look === 'luminous'

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-xs"
      onClick={() => ctrl.setCmdOpen(false)}
    >
      <div
        className={cn(
          'w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl',
          isDark
            ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
            : 'border-slate-200 bg-white text-slate-900',
        )}
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="CAT Mock Desk Quick Command">
          <div
            className={cn(
              'flex items-center gap-2.5 border-b px-4 py-3',
              isDark ? 'border-zinc-800' : 'border-slate-200',
            )}
          >
            <Search className="h-4 w-4 opacity-50" />
            <Command.Input
              autoFocus
              placeholder="Jump to a Look, Screen, Question, or Tool… (cmdk)"
              className="w-full bg-transparent text-sm outline-none placeholder:opacity-50"
            />
            <span className="rounded border border-current/15 px-1.5 py-0.5 text-[10px] font-medium opacity-60">
              ESC
            </span>
          </div>

          <Command.List className="max-h-80 overflow-y-auto p-2 text-sm">
            <Command.Empty className="py-8 text-center text-xs opacity-60">
              No matching mock papers, screens, or commands.
            </Command.Empty>

            <Command.Group heading="Switch UI Look" className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider opacity-55">
              {LOOKS.map((l) => (
                <Command.Item
                  key={l.id}
                  value={`look ${l.name} ${l.libraries.join(' ')}`}
                  onSelect={() => {
                    ctrl.setLook(l.id)
                    ctrl.setCmdOpen(false)
                  }}
                  className={cn(
                    'flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 aria-selected:bg-blue-500/15',
                  )}
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <Palette className="h-4 w-4 opacity-70" />
                    {l.name}
                  </span>
                  <span className="text-[11px] opacity-60">{l.libraries.slice(0, 2).join(' + ')}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Navigate Screen" className="mt-1 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider opacity-55">
              <Command.Item
                value="home dashboard"
                onSelect={() => {
                  ctrl.setScreen('home')
                  ctrl.setCmdOpen(false)
                }}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 aria-selected:bg-blue-500/15"
              >
                <Home className="h-4 w-4 opacity-70" />
                Home Dashboard
              </Command.Item>
              <Command.Item
                value="exam console test"
                onSelect={() => {
                  ctrl.setScreen('exam')
                  ctrl.setCmdOpen(false)
                }}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 aria-selected:bg-blue-500/15"
              >
                <Play className="h-4 w-4 opacity-70" />
                Live Exam Console
              </Command.Item>
              <Command.Item
                value="analysis ai mentor"
                onSelect={() => {
                  ctrl.setScreen('analysis')
                  ctrl.setCmdOpen(false)
                }}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 aria-selected:bg-blue-500/15"
              >
                <FileBarChart2 className="h-4 w-4 opacity-70" />
                Analysis & AI Mentor
              </Command.Item>
            </Command.Group>

            <Command.Group heading="Tools & Questions" className="mt-1 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider opacity-55">
              <Command.Item
                value="calculator cat"
                onSelect={() => {
                  ctrl.setCalcOpen(true)
                  ctrl.setCmdOpen(false)
                }}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 aria-selected:bg-blue-500/15"
              >
                <Calculator className="h-4 w-4 opacity-70" />
                Open CAT Calculator (Base UI Dialog)
              </Command.Item>
              <Command.Item
                value="attempt history sheet"
                onSelect={() => {
                  ctrl.setHistoryOpen(true)
                  ctrl.setCmdOpen(false)
                }}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 aria-selected:bg-blue-500/15"
              >
                <History className="h-4 w-4 opacity-70" />
                Open Attempt History (Vaul Drawer)
              </Command.Item>
              {SAMPLE_QUESTIONS.map((q, idx) => (
                <Command.Item
                  key={q.id}
                  value={`question ${q.num} ${q.sec} ${q.topic}`}
                  onSelect={() => {
                    ctrl.goToQuestion(idx)
                    ctrl.setScreen('exam')
                    ctrl.setCmdOpen(false)
                  }}
                  className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 aria-selected:bg-blue-500/15"
                >
                  <span className="flex items-center gap-2.5">
                    <BookOpen className="h-4 w-4 opacity-70" />
                    Q{q.num} · {q.topic}
                  </span>
                  <span className="rounded bg-current/10 px-1.5 py-0.5 text-[10px] font-semibold">
                    {q.sec}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Switch Exam" className="mt-1 px-2 py-1 text-[11px] font-semibold uppercase tracking-wider opacity-55">
              {(Object.keys(EXAMS) as ExamId[]).map((eid) => (
                <Command.Item
                  key={eid}
                  value={`exam ${eid} ${EXAMS[eid].full}`}
                  onSelect={() => {
                    ctrl.setExam(eid)
                    ctrl.setCmdOpen(false)
                  }}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 aria-selected:bg-blue-500/15"
                >
                  <Sparkles className="h-4 w-4 opacity-70" />
                  {EXAMS[eid].name} — {EXAMS[eid].full}
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  )
}
