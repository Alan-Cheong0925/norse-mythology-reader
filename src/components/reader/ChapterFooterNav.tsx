import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import type { StoryChapter } from '@/types/myth'
import { Button } from '@/components/ui/button'

export interface ChapterFooterNavProps {
  readonly prevChapter?: StoryChapter
  readonly nextChapter?: StoryChapter
  readonly isRead: boolean
  readonly onToggleRead: () => void
}

export function ChapterFooterNav({
  prevChapter,
  nextChapter,
  isRead,
  onToggleRead,
}: ChapterFooterNavProps) {
  return (
    <nav
      aria-label="章節翻頁"
      className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border-subtle pt-8 sm:flex-row"
    >
      <div className="w-full sm:w-1/3">
        {prevChapter ? (
          <Link
            to={`/read/${prevChapter.id}`}
            className="group inline-flex items-center gap-2 font-sans text-xs text-ink-secondary transition-colors hover:text-gold-strong"
          >
            <ArrowLeft className="size-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
            <span className="truncate">上一章：{prevChapter.title}</span>
          </Link>
        ) : (
          <span className="font-sans text-xs text-ink-muted">已為全書首章</span>
        )}
      </div>

      <Button
        type="button"
        variant={isRead ? 'outline' : 'default'}
        onClick={onToggleRead}
        className="shrink-0"
      >
        <Check className="size-4" />
        <span>{isRead ? '已完成閱讀（點擊取消）' : '標記本章已讀'}</span>
      </Button>

      <div className="flex w-full justify-end sm:w-1/3">
        {nextChapter ? (
          <Link
            to={`/read/${nextChapter.id}`}
            className="group inline-flex items-center gap-2 font-sans text-xs text-ink-secondary transition-colors hover:text-gold-strong"
          >
            <span className="truncate">下一章：{nextChapter.title}</span>
            <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : (
          <span className="font-sans text-xs text-ink-muted">已至全書終章</span>
        )}
      </div>
    </nav>
  )
}
