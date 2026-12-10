import NumberFlow from '@number-flow/react'
import { ArrowUpRight, History, X } from 'lucide-react'
import { toast } from 'sonner'
import { Drawer } from 'vaul'
import { ATTEMPT_HISTORY } from '../../data/mockDeskData'
import type { MockDeskController } from '../../hooks/useMockDeskState'
import { cn } from '../../lib/utils'

export function HistoryDrawer({ ctrl }: { ctrl: MockDeskController }) {
  const isDark = ctrl.look === 'luminous'

  return (
    <Drawer.Root open={ctrl.historyOpen} onOpenChange={ctrl.setHistoryOpen}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs" />
        <Drawer.Content
          className={cn(
            'fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[82vh] max-w-2xl flex-col rounded-t-3xl border shadow-2xl outline-none',
            isDark
              ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
              : 'border-slate-200 bg-white text-slate-900',
          )}
        >
          <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-current/20" />

          <div className="flex items-center justify-between border-b border-current/10 px-6 py-4">
            <div className="flex items-center gap-2.5">
              <History className="h-5 w-5 opacity-75" />
              <div>
                <Drawer.Title className="text-base font-semibold">
                  Attempt History
                </Drawer.Title>
                <Drawer.Description className="text-xs opacity-60">
                  Swipeable Vaul drawer · Tap any attempt to inspect analysis
                </Drawer.Description>
              </div>
            </div>
            <button
              onClick={() => ctrl.setHistoryOpen(false)}
              className="rounded-full p-1.5 opacity-60 transition hover:bg-current/10 hover:opacity-100"
              aria-label="Close drawer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="overflow-y-auto px-6 py-4">
            <div className="space-y-2.5">
              {ATTEMPT_HISTORY.map((att) => (
                <button
                  key={att.id}
                  onClick={() => {
                    ctrl.setHistoryOpen(false)
                    ctrl.setScreen('analysis')
                    toast.success(`Loaded ${att.title}`)
                  }}
                  className={cn(
                    'flex w-full items-center justify-between gap-4 rounded-2xl border p-3.5 text-left transition',
                    isDark
                      ? 'border-zinc-800 bg-zinc-900/60 hover:border-sky-500/50'
                      : 'border-slate-200 bg-slate-50/70 hover:border-blue-400 hover:bg-white',
                  )}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-current/10 px-1.5 py-0.5 text-[10px] font-semibold">
                        {att.exam}
                      </span>
                      <span className="text-sm font-semibold">{att.title}</span>
                    </div>
                    <div className="mt-1 text-xs opacity-60">
                      {att.date} · {att.duration} · {att.accuracy}% accuracy
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-right">
                    <div>
                      <div className="font-mono-num text-sm font-semibold">
                        <NumberFlow value={att.score} /> / {att.max}
                      </div>
                      <div className="text-[11px] font-medium text-emerald-500">
                        {att.percentile}%ile
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 opacity-40" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  )
}
