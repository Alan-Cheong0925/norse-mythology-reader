import { Check } from 'lucide-react'
import type { StoryChapter } from '@/types/myth'
import { cn } from '@/lib/utils'

export interface ChapterNodeCardProps {
  readonly chapter: StoryChapter
  readonly selected: boolean
  readonly isConnected: boolean
  readonly dimmed: boolean
  readonly isRead: boolean
  readonly hasOutgoingCausal: boolean
  readonly onSelect: (id: number) => void
  readonly onOpenChapter: (id: number) => void
  readonly registerNodeRef: (id: number, el: HTMLButtonElement | null) => void
}

export function ChapterNodeCard({
  chapter,
  selected,
  isConnected,
  dimmed,
  isRead,
  hasOutgoingCausal,
  onSelect,
  onOpenChapter,
  registerNodeRef,
}: ChapterNodeCardProps) {
  return (
    <button
      ref={(el) => registerNodeRef(chapter.id, el)}
      type="button"
      onClick={() => onSelect(chapter.id)}
      onDoubleClick={() => onOpenChapter(chapter.id)}
      className={cn(
        'group relative z-10 flex w-full flex-col rounded-lg border bg-surface p-4 text-left transition-all duration-200',
        selected
          ? 'border-gold bg-surface-alt ring-1 ring-gold/40'
          : isConnected
            ? 'border-omen/70 bg-surface-alt/70'
            : 'border-border-subtle hover:border-gold/50 hover:bg-surface-alt/50',
        dimmed && 'opacity-40',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-medium text-gold">
          {String(chapter.id).padStart(2, '0')}
        </span>

        <div className="flex items-center gap-1.5">
          {hasOutgoingCausal && (
            <span className="rounded border border-omen/40 bg-omen/10 px-1.5 py-0.5 font-sans text-[10px] text-omen">
              伏筆起點
            </span>
          )}
          {chapter.isTurningPoint && (
            <span className="size-2 rounded-full bg-gold" title="關鍵轉折" />
          )}
          {isRead && (
            <span
              className="flex size-4 items-center justify-center rounded-full border border-gold/50 bg-gold/15 text-gold"
              title="已讀"
            >
              <Check className="size-2.5" />
            </span>
          )}
        </div>
      </div>

      <h3 className="mt-2 font-serif text-sm font-semibold leading-snug text-ink group-hover:text-gold-strong">
        {chapter.title}
      </h3>
      <p className="mt-0.5 truncate font-serif text-[11px] italic text-ink-muted">
        {chapter.titleEn}
      </p>
      <p className="mt-1.5 line-clamp-2 font-sans text-xs leading-relaxed text-ink-secondary">
        {chapter.summary}
      </p>
    </button>
  )
}
