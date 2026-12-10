import { cva, type VariantProps } from 'class-variance-authority'
import { Delete } from 'lucide-react'
import { cn } from '../../lib/utils'

const keypadContainer = cva('rounded-xl border p-3', {
  variants: {
    theme: {
      editorial: 'border-stone-200 bg-stone-50',
      tactile: 'border-violet-200/70 bg-violet-50/50 rounded-2xl',
      luminous: 'border-zinc-800 bg-zinc-900/70',
      ai: 'border-zinc-200 bg-zinc-50/80',
    },
  },
  defaultVariants: { theme: 'editorial' },
})

const keyBtn = cva(
  'rounded-lg py-2 font-mono-num text-sm font-medium transition active:scale-95',
  {
    variants: {
      theme: {
        editorial: 'border border-stone-200 bg-white text-stone-800 hover:border-blue-400',
        tactile: 'border border-violet-200/80 bg-white text-slate-900 shadow-xs hover:bg-violet-50 rounded-xl',
        luminous: 'border border-zinc-800 bg-zinc-950 text-zinc-100 hover:border-sky-500/60',
        ai: 'border border-zinc-200 bg-white text-zinc-900 hover:border-teal-500',
      },
    },
    defaultVariants: { theme: 'editorial' },
  },
)

export function TitaKeypad({
  value,
  onChange,
  theme = 'editorial',
}: {
  value: string
  onChange: (next: string) => void
} & VariantProps<typeof keypadContainer>) {
  const tap = (k: string) => {
    if (k === 'bs') return onChange(value.slice(0, -1))
    if (k === 'clr') return onChange('')
    onChange(value + k)
  }

  return (
    <div className={cn('max-w-xs space-y-2.5', keypadContainer({ theme }))}>
      <input
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type answer using keypad…"
        className={cn(
          'w-full rounded-lg border px-3 py-2 font-mono-num text-base font-semibold outline-none',
          theme === 'luminous'
            ? 'border-zinc-700 bg-zinc-950 text-white placeholder:text-zinc-500 focus:border-sky-500'
            : 'border-stone-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-blue-500',
        )}
      />
      <div className="grid grid-cols-3 gap-1.5">
        {['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.', '-'].map((k) => (
          <button key={k} type="button" onClick={() => tap(k)} className={keyBtn({ theme })}>
            {k}
          </button>
        ))}
        <button
          type="button"
          onClick={() => tap('bs')}
          className={cn(keyBtn({ theme }), 'col-span-2 flex items-center justify-center gap-1.5 text-xs')}
        >
          <Delete className="h-3.5 w-3.5" /> Backspace
        </button>
        <button
          type="button"
          onClick={() => tap('clr')}
          className={cn(keyBtn({ theme }), 'text-xs text-rose-500')}
        >
          Clear
        </button>
      </div>
    </div>
  )
}
