import type { StoryEra } from '@/types/myth'
import { Badge } from '@/components/ui/badge'
import { ChapterNodeCard } from './ChapterNodeCard'

export interface EraLaneProps {
  readonly era: StoryEra
  readonly selectedChapterId: number
  readonly connectedIds: ReadonlySet<number>
  readonly hasActiveSelection: boolean
  readonly outgoingCausalIds: ReadonlySet<number>
  readonly isRead: (id: number) => boolean
  readonly onSelectChapter: (id: number) => void
  readonly onOpenChapter: (id: number) => void
  readonly registerNodeRef: (id: number, el: HTMLButtonElement | null) => void
}

const ROMAN = ['I', 'II', 'III', 'IV'] as const

export function EraLane({
  era,
  selectedChapterId,
  connectedIds,
  hasActiveSelection,
  outgoingCausalIds,
  isRead,
  onSelectChapter,
  onOpenChapter,
  registerNodeRef,
}: EraLaneProps) {
  const readInEra = era.chapters.filter((c) => isRead(c.id)).length
  const firstId = String(era.chapters[0]?.id ?? 1).padStart(2, '0')
  const lastId = String(era.chapters[era.chapters.length - 1]?.id ?? 1).padStart(2, '0')

  return (
    <section className="rounded-xl border border-border-subtle bg-surface/40 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <Badge tone="gold">ERA {ROMAN[era.index - 1]}</Badge>
          <h2 className="font-serif text-lg font-semibold text-ink">
            {era.title}：{era.subtitle}
            <span className="ml-2 font-mono text-xs font-normal text-ink-muted">
              ({firstId}–{lastId})
            </span>
          </h2>
          <span className="font-serif text-xs italic text-ink-muted">
            {era.titleEn} · {era.subtitleEn}
          </span>
        </div>
        <span className="font-sans text-xs text-ink-muted">
          {readInEra} / {era.chapters.length} 已讀
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
        {era.chapters.map((ch) => {
          const selected = ch.id === selectedChapterId
          const isConnected = connectedIds.has(ch.id)
          const dimmed = hasActiveSelection && !selected && !isConnected
          return (
            <ChapterNodeCard
              key={ch.id}
              chapter={ch}
              selected={selected}
              isConnected={isConnected}
              dimmed={dimmed}
              isRead={isRead(ch.id)}
              hasOutgoingCausal={outgoingCausalIds.has(ch.id)}
              onSelect={onSelectChapter}
              onOpenChapter={onOpenChapter}
              registerNodeRef={registerNodeRef}
            />
          )
        })}
      </div>
    </section>
  )
}
