import {
  Command as CommandIcon,
  Eye,
  EyeOff,
  Monitor,
  Palette,
  Smartphone,
} from 'lucide-react'
import { Toaster } from 'sonner'
import { CalculatorModal } from './components/shared/CalculatorModal'
import { CommandMenu } from './components/shared/CommandMenu'
import { HistoryDrawer } from './components/shared/HistoryDrawer'
import { LOOKS } from './data/mockDeskData'
import { useMockDeskState } from './hooks/useMockDeskState'
import { cn } from './lib/utils'
import { AiNativeLook } from './looks/AiNativeLook'
import { EditorialLook } from './looks/EditorialLook'
import { LuminousLook } from './looks/LuminousLook'
import { TactileLook } from './looks/TactileLook'

export function App() {
  const ctrl = useMockDeskState()
  const activeLook = LOOKS.find((l) => l.id === ctrl.look) ?? LOOKS[0]

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-100">
      <Toaster richColors position="top-right" />
      <CommandMenu ctrl={ctrl} />
      <HistoryDrawer ctrl={ctrl} />
      <CalculatorModal ctrl={ctrl} />

      {/* Explorer Control Studio Bar */}
      <div className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/95 px-4 py-2.5 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
              <Palette className="h-4 w-4" />
            </span>
            <div>
              <div className="text-xs font-semibold text-white">
                CAT Mock Desk · UI Looks Explorer
              </div>
              <div className="text-[11px] text-zinc-400">
                Read-only preview · Original app untouched
              </div>
            </div>
          </div>

          {/* 4 Look Switcher */}
          <div className="flex flex-wrap items-center gap-1.5">
            {LOOKS.map((l) => {
              const selected = ctrl.look === l.id
              return (
                <button
                  key={l.id}
                  onClick={() => ctrl.setLook(l.id)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1.5 text-xs font-medium transition',
                    selected
                      ? 'border-blue-500 bg-blue-600 text-white shadow-sm'
                      : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700 hover:text-white',
                  )}
                >
                  {l.name}
                </button>
              )
            })}
          </div>

          {/* Viewport + Badges + CmdK */}
          <div className="flex items-center gap-1.5">
            <div className="flex rounded-lg border border-zinc-800 bg-zinc-900 p-0.5">
              <button
                onClick={() => ctrl.setViewport('desktop')}
                className={cn(
                  'inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium',
                  ctrl.viewport === 'desktop' ? 'bg-zinc-800 text-white' : 'text-zinc-400',
                )}
                title="Desktop layout"
              >
                <Monitor className="h-3.5 w-3.5" /> Desktop
              </button>
              <button
                onClick={() => ctrl.setViewport('mobile')}
                className={cn(
                  'inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium',
                  ctrl.viewport === 'mobile' ? 'bg-zinc-800 text-white' : 'text-zinc-400',
                )}
                title="Android Phone preview (410px)"
              >
                <Smartphone className="h-3.5 w-3.5" /> Android
              </button>
            </div>

            <button
              onClick={() => ctrl.setShowLibBadges((v) => !v)}
              className={cn(
                'inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium',
                ctrl.showLibBadges
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                  : 'border-zinc-800 bg-zinc-900 text-zinc-400',
              )}
              title="Toggle library tags inside UI"
            >
              {ctrl.showLibBadges ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              Lib Tags
            </button>

            <button
              onClick={() => ctrl.setCmdOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-[11px] font-medium text-zinc-200 hover:border-zinc-600"
            >
              <CommandIcon className="h-3.5 w-3.5" /> ⌘K
            </button>
          </div>
        </div>

        {/* Active Look Info Strip */}
        <div className="mx-auto mt-2 flex max-w-7xl flex-wrap items-center justify-between gap-2 border-t border-zinc-800/80 pt-2 text-[11px] text-zinc-400">
          <div>
            <span className="font-semibold text-zinc-200">{activeLook.tagline}:</span>{' '}
            {activeLook.vibe} · <span className="text-sky-300">Best for: {activeLook.bestFor}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {activeLook.libraries.map((lib) => (
              <span
                key={lib}
                className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-300"
              >
                {lib}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Live Preview Canvas */}
      <div className="flex flex-1 justify-center bg-zinc-900/70 p-2 sm:p-4">
        <div
          className={cn(
            'w-full overflow-hidden transition-all duration-300',
            ctrl.viewport === 'mobile'
              ? 'max-w-[412px] rounded-[36px] border-[6px] border-zinc-800 shadow-[0_25px_70px_rgba(0,0,0,0.65)]'
              : 'max-w-7xl rounded-2xl border border-zinc-800 shadow-2xl',
          )}
        >
          {ctrl.look === 'editorial' && <EditorialLook ctrl={ctrl} />}
          {ctrl.look === 'tactile' && <TactileLook ctrl={ctrl} />}
          {ctrl.look === 'luminous' && <LuminousLook ctrl={ctrl} />}
          {ctrl.look === 'ai-native' && <AiNativeLook ctrl={ctrl} />}
        </div>
      </div>
    </div>
  )
}

export default App
