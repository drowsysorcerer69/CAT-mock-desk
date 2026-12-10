import { Dialog } from '@base-ui/react/dialog'
import { Delete, X } from 'lucide-react'
import { useState } from 'react'
import type { MockDeskController } from '../../hooks/useMockDeskState'
import { cn } from '../../lib/utils'

export function CalculatorModal({ ctrl }: { ctrl: MockDeskController }) {
  const [expr, setExpr] = useState('0')
  const isDark = ctrl.look === 'luminous'

  const press = (k: string) => {
    if (k === 'C') return setExpr('0')
    if (k === 'BS') return setExpr((e) => (e.length > 1 ? e.slice(0, -1) : '0'))
    if (k === '=') {
      try {
        const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/[^0-9+\-*/().]/g, '')
        // eslint-disable-next-line no-new-func
        const res = Function(`"use strict"; return (${sanitized})`)()
        setExpr(Number.isFinite(res) ? String(Math.round(res * 10000) / 10000) : 'Error')
      } catch {
        setExpr('Error')
      }
      return
    }
    setExpr((e) => (e === '0' || e === 'Error' ? k : e + k))
  }

  const keys = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '-', '0', '.', '=', '+']

  return (
    <Dialog.Root open={ctrl.calcOpen} onOpenChange={ctrl.setCalcOpen}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs" />
        <Dialog.Popup
          className={cn(
            'fixed top-1/2 left-1/2 z-50 w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border p-4 shadow-2xl outline-none',
            isDark
              ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
              : 'border-slate-200 bg-white text-slate-900',
          )}
        >
          <div className="mb-3 flex items-center justify-between">
            <Dialog.Title className="text-xs font-semibold uppercase tracking-wider opacity-65">
              CAT On-Screen Calculator · Base UI
            </Dialog.Title>
            <Dialog.Close className="rounded-lg p-1 opacity-60 hover:bg-current/10 hover:opacity-100">
              <X className="h-4 w-4" />
            </Dialog.Close>
          </div>

          <div
            className={cn(
              'mb-3 rounded-xl border px-3 py-2.5 text-right font-mono-num text-xl font-semibold tracking-tight',
              isDark ? 'border-zinc-800 bg-zinc-900' : 'border-slate-200 bg-slate-50',
            )}
          >
            {expr}
          </div>

          <div className="mb-2 grid grid-cols-2 gap-1.5">
            <button
              onClick={() => press('C')}
              className="rounded-lg border border-current/15 py-1.5 text-xs font-semibold text-rose-500 hover:bg-rose-500/10"
            >
              Clear (C)
            </button>
            <button
              onClick={() => press('BS')}
              className="flex items-center justify-center gap-1 rounded-lg border border-current/15 py-1.5 text-xs font-semibold hover:bg-current/10"
            >
              <Delete className="h-3.5 w-3.5" /> Back
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {keys.map((k) => (
              <button
                key={k}
                onClick={() => press(k)}
                className={cn(
                  'rounded-lg py-2.5 font-mono-num text-sm font-semibold transition active:scale-95',
                  k === '='
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : ['÷', '×', '-', '+'].includes(k)
                      ? 'bg-current/10 hover:bg-current/15'
                      : 'border border-current/10 hover:bg-current/5',
                )}
              >
                {k}
              </button>
            ))}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
