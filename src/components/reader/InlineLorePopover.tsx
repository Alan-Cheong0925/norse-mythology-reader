import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { LoreTarget } from '@/types/myth'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Badge } from '@/components/ui/badge'

export interface InlineLorePopoverProps {
  readonly term: string
  readonly target: LoreTarget
}

export function InlineLorePopover({ term, target }: InlineLorePopoverProps) {
  const detailPath =
    target.kind === 'character'
      ? `/encyclopedia?character=${target.id}`
      : `/encyclopedia?lore=${target.id}`

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button type="button" className="lore-term">
          {term}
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
            <h4 className="font-serif text-base font-semibold text-gold-strong">
              {target.name}{' '}
              <span className="font-sans text-xs font-normal text-ink-muted">
                ({target.nameEn})
              </span>
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
              {target.description}
            </p>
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
