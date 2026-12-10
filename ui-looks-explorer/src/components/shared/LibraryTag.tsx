import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium tracking-wide select-none',
  {
    variants: {
      tone: {
        light: 'border border-slate-200 bg-white/90 text-slate-600 shadow-2xs',
        indigo: 'border border-violet-200 bg-violet-50 text-violet-700',
        dark: 'border border-zinc-700/80 bg-zinc-900/90 text-sky-300',
        teal: 'border border-teal-200 bg-teal-50 text-teal-800',
      },
    },
    defaultVariants: {
      tone: 'light',
    },
  },
)

export function LibraryTag({
  lib,
  visible = true,
  tone = 'light',
  className,
}: {
  lib: string
  visible?: boolean
  className?: string
} & VariantProps<typeof badgeVariants>) {
  if (!visible) return null
  return (
    <span className={cn(badgeVariants({ tone }), className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {lib}
    </span>
  )
}
