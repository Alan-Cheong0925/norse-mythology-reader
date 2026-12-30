import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { LoreEntry } from '@/types/myth'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { PronounceButton } from '@/components/common/PronounceButton'

export interface ArtifactCodexGridProps {
  readonly artifacts: readonly LoreEntry[]
  readonly highlightedLoreId?: string | null
  readonly onSelectLore: (id: string) => void
}

export function ArtifactCodexGrid({
  artifacts,
  highlightedLoreId,
  onSelectLore,
}: ArtifactCodexGridProps) {
  return (
    <section className="rounded-xl border border-border-subtle bg-surface p-6">
      <div className="mb-6 flex items-baseline justify-between gap-2">
        <h2 className="font-serif text-xl font-bold text-ink">聖物與神器典籍</h2>
        <span className="font-sans text-[11px] tracking-[0.18em] text-ink-muted">
          SACRED ARTIFACTS
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {artifacts.map((item) => {
          const active = highlightedLoreId === item.id
          return (
            <article
              key={item.id}
              id={`lore-${item.id}`}
              onClick={() => onSelectLore(item.id)}
              className={cn(
                'flex cursor-pointer flex-col justify-between rounded-lg border bg-canvas/70 p-4 transition-colors',
                active
                  ? 'border-gold ring-1 ring-gold/40'
                  : 'border-border-subtle hover:border-gold/50',
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="neutral">{item.originRealm}</Badge>
                  <PronounceButton
                    speakText={item.pronounceText || item.nameEn}
                    label={item.nameEn}
                  />
                </div>
                <h3 className="mt-2.5 font-serif text-base font-semibold text-ink">
                  {item.name}
                </h3>
                <p className="font-serif text-xs italic text-gold">{item.nameEn}</p>
                <p className="mt-0.5 font-sans text-[11px] text-ink-muted">{item.ipa}</p>
                <p className="mt-2 font-sans text-xs leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>

              {item.chapters.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.chapters.slice(0, 3).map((chId) => (
                    <Link
                      key={chId}
                      to={`/read/${chId}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-sans text-xs text-gold-strong hover:underline"
                    >
                      <span>第 {chId} 章</span>
                      <ArrowRight className="size-3" />
                    </Link>
                  ))}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
