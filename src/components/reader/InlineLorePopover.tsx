import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { LoreTarget } from '@/types/myth'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Badge } from '@/components/ui/badge'
import { PronounceButton } from '@/components/common/PronounceButton'

export interface InlineLorePopoverProps {
  readonly term: string
  readonly target: LoreTarget
  readonly showEnglish?: boolean
}

export function InlineLorePopover({ term, target, showEnglish = false }: InlineLorePopoverProps) {
  const detailPath =
    target.kind === 'character'
      ? `/encyclopedia?character=${target.id}`
      : `/encyclopedia?lore=${target.id}`

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button type="button" className="lore-term">
          {term}
          {showEnglish && <span className="lore-en">({target.nameEn})</span>}
        </button>
      </PopoverTrigger>
      <PopoverContent align="start">
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <Badge tone={target.tone}>{target.badge}</Badge>
            <Link
              to={detailPath}
              className="inline-flex items-center gap-0.5 text-[11px] text-ink-muted transition-colors hover:text-gold-strong"
            >
              <span>查看圖鑑</span>
              <ArrowUpRight className="size-3" />
            </Link>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-gold-strong">{target.name}</h4>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xs text-ink-secondary">
              <span className="italic text-ink">{target.nameEn}</span>
              {target.nameOld && target.nameOld !== target.nameEn && (
                <span className="text-ink-muted">古諾爾斯語 {target.nameOld}</span>
              )}
            </div>
            <div className="mt-1.5 flex items-center gap-2 font-sans text-xs text-ink-muted">
              <span className="tabular-nums">{target.ipa}</span>
              <PronounceButton speakText={target.pronounceText || target.nameEn} label={target.nameEn} />
            </div>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">{target.description}</p>
          </div>

          {target.chapters.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 border-t border-border-subtle pt-2.5">
              <span className="text-[11px] text-ink-muted">相關章節：</span>
              {target.chapters.slice(0, 6).map((chId) => (
                <Link
                  key={chId}
                  to={`/read/${chId}`}
                  className="rounded-md border border-border-subtle bg-surface-alt px-2 py-0.5 text-[11px] text-ink-secondary transition-colors hover:border-gold/60 hover:text-gold-strong"
                >
                  第 {chId} 章
                </Link>
              ))}
            </div>
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
