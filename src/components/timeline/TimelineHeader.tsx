import { Check } from 'lucide-react'
import type { EraId } from '@/types/myth'
import { ERAS, RUNE_STRIP } from '@/data/mockData_bridge'
import { cn } from '@/lib/utils'
import { Switch } from '@/components/ui/switch'

export interface TimelineHeaderProps {
  readonly activeEra: EraId | 'all'
  readonly onEraChange: (era: EraId | 'all') => void
  readonly showCausalLinks: boolean
  readonly onToggleCausalLinks: (show: boolean) => void
}

export function TimelineHeader({
  activeEra,
  onEraChange,
  showCausalLinks,
  onToggleCausalLinks,
}: TimelineHeaderProps) {
  return (
    <section className="mb-8 space-y-5">
      <div>
        <p
          className="mb-2 font-serif text-xs tracking-[0.4em] text-gold opacity-50 select-none"
          aria-hidden="true"
        >
          {RUNE_STRIP} · CHRONICLE &amp; CAUSALITY
        </p>
        <h1 className="font-serif text-3xl font-bold tracking-[0.04em] text-ink md:text-4xl">
          史詩脈絡與因果時間線
        </h1>
        <p className="mt-2 font-sans text-sm text-ink-secondary">
          縱覽四大紀元二十四章，追蹤從創世延燒至諸神黃昏的宿命伏筆。點擊任一章節檢視因果連動，雙擊直接進入閱讀。
        </p>
      </div>

      {/* Filter pills + Causal toggle + Legend */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border-subtle py-4 font-sans">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onEraChange('all')}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
              activeEra === 'all'
                ? 'border-gold bg-gold text-gold-fg'
                : 'border-border-subtle bg-surface text-ink-secondary hover:text-ink',
            )}
          >
            全部紀元
          </button>
          {ERAS.map((era) => (
            <button
              key={era.id}
              type="button"
              onClick={() => onEraChange(era.id)}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                activeEra === era.id
                  ? 'border-gold bg-gold text-gold-fg'
                  : 'border-border-subtle bg-surface text-ink-secondary hover:text-ink',
              )}
            >
              {era.title}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-ink-secondary">
          <label className="flex cursor-pointer items-center gap-2.5">
            <Switch checked={showCausalLinks} onCheckedChange={onToggleCausalLinks} />
            <span>顯示因果伏筆連線</span>
          </label>

          <div className="hidden items-center gap-4 text-[11px] text-ink-muted sm:flex">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block w-5 border-t-2 border-dashed border-omen" />
              因果伏筆連線
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Check className="size-3.5 text-gold" />
              已讀章節
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-gold" />
              關鍵轉折
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
