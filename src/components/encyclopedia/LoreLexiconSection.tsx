import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { LoreCategory, LoreEntry } from '@/types/myth'
import { LORE_CATEGORY_LABEL } from '@/data'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { PronounceButton } from '@/components/common/PronounceButton'

export interface LoreLexiconSectionProps {
  readonly entries: readonly LoreEntry[]
  readonly highlightedLoreId?: string | null
  readonly onSelectLore: (id: string) => void
}

const LEXICON_TABS: readonly { id: 'all' | LoreCategory; label: string }[] = [
  { id: 'all', label: '全部詞條' },
  { id: 'concept', label: '核心概念' },
  { id: 'creature', label: '神獸與生物' },
  { id: 'figure', label: '神話人物' },
  { id: 'sacred_site', label: '聖地與奇景' },
]

export function LoreLexiconSection({
  entries,
  highlightedLoreId,
  onSelectLore,
}: LoreLexiconSectionProps) {
  const [cat, setCat] = useState<'all' | LoreCategory>('all')

  const filtered = useMemo(
    () => (cat === 'all' ? entries : entries.filter((e) => e.category === cat)),
    [entries, cat],
  )

  return (
    <section className="mt-8 rounded-xl border border-border-subtle bg-surface p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-bold text-ink">
            雙語神話詞典與核心概念
          </h2>
          <p className="mt-1 font-sans text-xs text-ink-muted">
            Bilingual Norse Lexicon · 點擊喇叭聆聽英文標準發音，涵蓋古諾爾斯語原名與國際音標
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 font-sans">
          {LEXICON_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCat(t.id)}
              className={cn(
                'rounded-full border px-3 py-1 text-xs transition-colors',
                cat === t.id
                  ? 'border-gold bg-gold text-gold-fg'
                  : 'border-border-subtle bg-canvas text-ink-secondary hover:text-ink',
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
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
                  <Badge tone="neutral">
                    {LORE_CATEGORY_LABEL[item.category]} · {item.originRealm}
                  </Badge>
                  <PronounceButton
                    speakText={item.pronounceText || item.nameEn}
                    label={item.nameEn}
                  />
                </div>
                <h3 className="mt-2.5 font-serif text-base font-semibold text-ink">
                  {item.name}{' '}
                  <span className="font-serif text-xs font-normal italic text-gold">
                    ({item.nameEn})
                  </span>
                </h3>
                <p className="mt-0.5 font-sans text-[11px] text-ink-muted">
                  {item.nameOld !== item.nameEn ? `${item.nameOld} · ` : ''}
                  {item.ipa}
                </p>
                <p className="mt-2 font-sans text-xs leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>

              {item.chapters.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2 border-t border-border-subtle pt-2.5">
                  {item.chapters.slice(0, 4).map((chId) => (
                    <Link
                      key={chId}
                      to={`/read/${chId}`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-0.5 font-sans text-[11px] text-gold-strong hover:underline"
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
