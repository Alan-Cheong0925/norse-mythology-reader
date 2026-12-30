import { Link } from 'react-router-dom'
import { ArrowRight, GitBranch } from 'lucide-react'
import type { CausalLink, StoryChapter, StoryEra } from '@/types/myth'
import { getChapterById, getCharacterById } from '@/data'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export interface CausalInspectorPanelProps {
  readonly chapter: StoryChapter
  readonly era: StoryEra
  readonly outgoingLinks: readonly CausalLink[]
  readonly incomingLinks: readonly CausalLink[]
  readonly onSelectChapter: (id: number) => void
}

export function CausalInspectorPanel({
  chapter,
  era,
  outgoingLinks,
  incomingLinks,
  onSelectChapter,
}: CausalInspectorPanelProps) {
  return (
    <aside className="sticky top-20 rounded-xl border border-border-subtle bg-surface p-6 font-sans">
      <div className="flex items-center justify-between gap-2">
        <Badge tone="gold">
          {era.title}・第 {chapter.id} 章
        </Badge>
        {chapter.isTurningPoint && <Badge tone="omen">關鍵轉折</Badge>}
      </div>

      <h2 className="mt-3 font-serif text-xl font-bold leading-snug text-ink">
        {String(chapter.id).padStart(2, '0')} {chapter.title}
      </h2>
      <p className="mt-1 font-serif text-xs italic text-ink-muted">{chapter.titleEn}</p>
      <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{chapter.summary}</p>

      {/* Outgoing causal links */}
      {outgoingLinks.length > 0 && (
        <div className="mt-5 border-t border-border-subtle pt-4">
          <p className="mb-2.5 flex items-center gap-1.5 text-xs font-medium tracking-[0.08em] text-omen">
            <GitBranch className="size-3.5" />
            由此引發的後續章節
          </p>
          <div className="space-y-2">
            {outgoingLinks.map((link) => {
              const target = getChapterById(link.toChapter)
              if (!target) return null
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onSelectChapter(target.id)}
                  className="w-full rounded-lg border border-omen/35 bg-surface-alt/70 p-3 text-left transition-colors hover:border-omen"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-gold-strong">
                    <span>
                      → 第 {target.id} 章：{target.title}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-ink-secondary">
                    {link.description}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Incoming causal links */}
      {incomingLinks.length > 0 && (
        <div className="mt-4 border-t border-border-subtle pt-4">
          <p className="mb-2 text-xs font-medium tracking-[0.08em] text-ink-muted">
            前置因果淵源
          </p>
          <div className="space-y-1.5">
            {incomingLinks.map((link) => {
              const src = getChapterById(link.fromChapter)
              if (!src) return null
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onSelectChapter(src.id)}
                  className="flex w-full items-center justify-between rounded-lg border border-border-subtle bg-canvas/50 px-3 py-2 text-left text-xs text-ink-secondary transition-colors hover:border-gold/50 hover:text-gold-strong"
                >
                  <span className="truncate">
                    第 {src.id} 章：{src.title}
                  </span>
                  <span className="shrink-0 text-[10px] text-ink-muted">{link.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Featured characters */}
      {chapter.featuredCharacters.length > 0 && (
        <div className="mt-5 border-t border-border-subtle pt-4">
          <p className="mb-2 text-xs text-ink-muted">關鍵人物</p>
          <div className="flex flex-wrap gap-1.5">
            {chapter.featuredCharacters.map((cid) => {
              const c = getCharacterById(cid)
              if (!c) return null
              return (
                <Link
                  key={cid}
                  to={`/encyclopedia?character=${c.id}`}
                  className="rounded-md border border-border-subtle bg-surface-alt px-2.5 py-1 text-xs text-ink-secondary transition-colors hover:border-gold/60 hover:text-gold-strong"
                >
                  {c.name}
                </Link>
              )
            })}
          </div>
        </div>
      )}

      <Button asChild className="mt-6 w-full">
        <Link to={`/read/${chapter.id}`}>
          <span>前往閱讀本章</span>
          <ArrowRight className="size-4" />
        </Link>
      </Button>
    </aside>
  )
}
