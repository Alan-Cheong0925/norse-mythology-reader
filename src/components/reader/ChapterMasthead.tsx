import { Bookmark, CheckCircle2, Clock } from 'lucide-react'
import type { AnnotationMode, StoryChapter, StoryEra } from '@/types/myth'
import { ANNOTATION_OPTIONS } from '@/data/mockData'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

export interface ChapterMastheadProps {
  readonly chapter: StoryChapter
  readonly era: StoryEra
  readonly isRead: boolean
  readonly isBookmarked: boolean
  readonly annotationMode: AnnotationMode
  readonly onAnnotationModeChange: (mode: AnnotationMode) => void
  readonly canDecrease: boolean
  readonly canIncrease: boolean
  readonly onStepFont: (dir: 1 | -1) => void
}

const ERA_RUNES: Record<string, string> = {
  era1: 'ᚠ ᚦ ᚨ',
  era2: 'ᚱ ᚲ ᚷ',
  era3: 'ᚺ ᚾ ᛁ',
  era4: 'ᛏ ᛟ ᛞ',
}

export function ChapterMasthead({
  chapter,
  era,
  isRead,
  isBookmarked,
  annotationMode,
  onAnnotationModeChange,
  canDecrease,
  canIncrease,
  onStepFont,
}: ChapterMastheadProps) {
  return (
    <header className="mb-10 text-center">
      <p
        className="mb-3 font-serif text-xs tracking-[0.45em] text-gold opacity-45 select-none"
        aria-hidden="true"
      >
        {ERA_RUNES[era.id] ?? 'ᚦ'}
      </p>
      <p className="font-sans text-xs font-medium tracking-[0.2em] text-gold">
        {era.title}・第 {chapter.id} 章
        <span className="ml-2 italic tracking-normal text-ink-muted">
          {era.titleEn} · Chapter {chapter.id}
        </span>
      </p>
      <h1 className="mt-3 font-serif text-3xl font-bold tracking-[0.04em] text-ink md:text-[38px] md:leading-[1.35]">
        {chapter.title}
      </h1>
      <p className="mt-1.5 font-serif text-base italic text-ink-secondary">{chapter.titleEn}</p>

      {/* Subtle hairline divider with diamond ornament */}
      <div className="mx-auto my-5 flex max-w-[220px] items-center gap-3">
        <span className="h-px flex-1 bg-border-subtle" />
        <span className="size-1.5 rotate-45 bg-gold/70" />
        <span className="h-px flex-1 bg-border-subtle" />
      </div>

      {/* Meta strip */}
      <div className="flex flex-wrap items-center justify-center gap-3 font-sans text-xs text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="size-3.5" />
          約 {chapter.readingTimeMinutes} 分鐘
        </span>
        {isBookmarked && (
          <span className="inline-flex items-center gap-1 text-gold">
            <Bookmark className="size-3.5 fill-current" />
            已加入書籤
          </span>
        )}
        {isRead && (
          <span className="inline-flex items-center gap-1 text-faction-vanir">
            <CheckCircle2 className="size-3.5" />
            已閱讀
          </span>
        )}
        {chapter.status === 'upcoming' && <Badge tone="neutral">階段三收錄全文</Badge>}
      </div>

      {/* Reading settings strip: bilingual annotation mode (+ font size on narrow screens) */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3 font-sans">
        <div
          role="group"
          aria-label="英文括註模式"
          className="inline-flex items-center rounded-lg border border-border-subtle bg-surface p-0.5"
        >
          {ANNOTATION_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              title={opt.hint}
              aria-pressed={annotationMode === opt.id}
              onClick={() => onAnnotationModeChange(opt.id)}
              className={cn(
                'whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors',
                annotationMode === opt.id ? 'bg-surface-alt text-gold-strong' : 'text-ink-muted hover:text-ink',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="inline-flex items-center rounded-lg border border-border-subtle bg-surface lg:hidden">
          <button
            type="button"
            disabled={!canDecrease}
            onClick={() => onStepFont(-1)}
            aria-label="縮小字體"
            className="px-2.5 py-1 text-xs text-ink-secondary transition-colors hover:text-ink disabled:opacity-35"
          >
            A-
          </button>
          <span className="h-3.5 w-px bg-border-subtle" />
          <button
            type="button"
            disabled={!canIncrease}
            onClick={() => onStepFont(1)}
            aria-label="放大字體"
            className="px-2.5 py-1 text-xs text-ink-secondary transition-colors hover:text-ink disabled:opacity-35"
          >
            A+
          </button>
        </div>
      </div>
    </header>
  )
}
