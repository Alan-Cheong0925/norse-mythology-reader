import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { LoreEntry, RealmTier } from '@/types/myth'
import { TIER_LABEL } from '@/data/mockData'
import { cn } from '@/lib/utils'

export interface YggdrasilDiagramProps {
  readonly realms: readonly LoreEntry[]
  readonly highlightedLoreId?: string | null
  readonly onSelectLore: (id: string) => void
}

const TIERS: readonly RealmTier[] = ['upper', 'middle', 'lower']

export function YggdrasilDiagram({
  realms,
  highlightedLoreId,
  onSelectLore,
}: YggdrasilDiagramProps) {
  return (
    <section className="rounded-xl border border-border-subtle bg-surface p-6">
      <div className="mb-6 flex items-baseline justify-between gap-2">
        <h2 className="font-serif text-xl font-bold text-ink">世界樹與九界圖譜</h2>
        <span className="font-sans text-[11px] tracking-[0.18em] text-ink-muted">
          YGGDRASIL
        </span>
      </div>

      <div className="relative space-y-6 pl-5">
        {/* Vertical World Tree trunk line */}
        <div
          aria-hidden="true"
          className="absolute inset-y-2 left-1.5 w-px bg-gradient-to-b from-gold via-faction-vanir to-faction-jotnar opacity-50"
        />

        {TIERS.map((tier) => {
          const tierRealms = realms.filter((r) => r.tier === tier)
          return (
            <div key={tier} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[18px] top-1.5 size-2.5 rounded-full border border-gold bg-surface"
              />
              <p className="mb-3 font-sans text-xs font-medium tracking-[0.12em] text-gold">
                {TIER_LABEL[tier]}
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {tierRealms.map((realm) => {
                  const active = highlightedLoreId === realm.id
                  return (
                    <div
                      key={realm.id}
                      onClick={() => onSelectLore(realm.id)}
                      className={cn(
                        'cursor-pointer rounded-lg border bg-canvas/70 p-4 transition-colors',
                        active
                          ? 'border-gold ring-1 ring-gold/40'
                          : 'border-border-subtle hover:border-gold/50',
                      )}
                    >
                      <h3 className="font-serif text-sm font-semibold text-ink">
                        {realm.name}
                      </h3>
                      <p className="font-sans text-[11px] text-gold">{realm.nameEn}</p>
                      <p className="mt-2 font-sans text-xs leading-relaxed text-ink-secondary">
                        {realm.description}
                      </p>
                      {realm.chapters[0] && (
                        <Link
                          to={`/read/${realm.chapters[0]}`}
                          onClick={(e) => e.stopPropagation()}
                          className="mt-3 inline-flex items-center gap-1 font-sans text-[11px] text-gold-strong hover:underline"
                        >
                          <span>第 {realm.chapters[0]} 章</span>
                          <ArrowRight className="size-3" />
                        </Link>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
