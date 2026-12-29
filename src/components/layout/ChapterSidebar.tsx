import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Check, ChevronDown, ChevronRight } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { BOOK, ERAS, RUNE_STRIP } from '@/data/mockData_bridge'
import { cn } from '@/lib/utils'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'

export interface ChapterSidebarProps {
  readonly currentChapterId: number
  readonly mobileOpen: boolean
  readonly onMobileOpenChange: (open: boolean) => void
}

export function ChapterSidebar({
  currentChapterId,
  mobileOpen,
  onMobileOpenChange,
}: ChapterSidebarProps) {
  const { sidebarOpen, readCount, total, percent, isRead, isBookmarked, bookmarks } = useApp()
  const [filterBookmarks, setFilterBookmarks] = useState(false)
  const [openEras, setOpenEras] = useState<Record<string, boolean>>({
    era1: true,
    era2: true,
    era3: false,
    era4: false,
  })

  const toggleEra = (id: string) =>
    setOpenEras((prev) => ({ ...prev, [id]: !prev[id] }))

  const content = (
    <div className="flex h-full flex-col bg-surface">
      {/* Book crest & overall reading progress */}
      <div className="border-b border-border-subtle px-5 py-5">
        <div className="flex items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-surface-alt font-serif text-base text-gold">
            ᛟ
          </div>
          <div className="min-w-0">
            <p className="truncate font-serif text-sm font-bold tracking-wider text-ink">
              {BOOK.title}
            </p>
            <p className="truncate font-sans text-[11px] text-ink-muted">{BOOK.subtitle}</p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between font-sans text-[11px] text-ink-secondary">
            <span>
              閱讀進度 {readCount} / {total}
            </span>
            <span className="tabular-nums text-gold">{percent}%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-alt">
            <div
              className="h-full rounded-full bg-gold transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* All / Bookmarks filter toggle */}
        <div className="mt-3.5 grid grid-cols-2 gap-1 rounded-lg border border-border-subtle bg-canvas p-0.5 font-sans text-[11px]">
          <button
            type="button"
            onClick={() => setFilterBookmarks(false)}
            className={cn(
              'rounded-md py-1 transition-colors',
              !filterBookmarks ? 'bg-surface-alt text-gold-strong' : 'text-ink-muted hover:text-ink',
            )}
          >
            全部目錄
          </button>
          <button
            type="button"
            onClick={() => setFilterBookmarks(true)}
            className={cn(
              'flex items-center justify-center gap-1 rounded-md py-1 transition-colors',
              filterBookmarks ? 'bg-surface-alt text-gold-strong' : 'text-ink-muted hover:text-ink',
            )}
          >
            <Bookmark className="size-3" />
            <span>書籤 ({bookmarks.length})</span>
          </button>
        </div>
      </div>

      {/* Scrollable Era & Chapter list */}
      <ScrollArea className="flex-1">
        <div className="space-y-1 px-3 py-3">
          {ERAS.map((era) => {
            const visibleChapters = filterBookmarks
              ? era.chapters.filter((c) => isBookmarked(c.id))
              : era.chapters
            if (filterBookmarks && visibleChapters.length === 0) return null
            const isOpen = filterBookmarks || (openEras[era.id] ?? false)

            return (
              <div key={era.id} className="pb-1">
                <button
                  type="button"
                  onClick={() => toggleEra(era.id)}
                  className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-2 text-left font-sans text-xs font-medium text-ink-secondary transition-colors hover:bg-surface-alt hover:text-ink"
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <span className="text-[10px] text-gold">✦</span>
                    <span className="truncate">
                      {era.title}：{era.subtitle}
                    </span>
                  </span>
                  {isOpen ? (
                    <ChevronDown className="size-3.5 shrink-0 text-ink-muted" />
                  ) : (
                    <ChevronRight className="size-3.5 shrink-0 text-ink-muted" />
                  )}
                </button>

                {isOpen && (
                  <ul className="mt-0.5 space-y-0.5 pl-1">
                    {visibleChapters.map((ch) => {
                      const active = ch.id === currentChapterId
                      const completed = isRead(ch.id)
                      const saved = isBookmarked(ch.id)
                      return (
                        <li key={ch.id}>
                          <Link
                            to={`/read/${ch.id}`}
                            onClick={() => onMobileOpenChange(false)}
                            className={cn(
                              'group relative flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 font-sans text-xs transition-colors',
                              active
                                ? 'bg-surface-alt font-medium text-gold-strong'
                                : 'text-ink-secondary hover:bg-surface-alt/60 hover:text-ink',
                            )}
                          >
                            {active && (
                              <span className="absolute inset-y-1.5 left-0 w-[2px] rounded-full bg-gold" />
                            )}
                            <span className="flex min-w-0 items-center gap-2">
                              <span className="w-5 shrink-0 font-mono text-[11px] text-ink-muted">
                                {String(ch.id).padStart(2, '0')}
                              </span>
                              <span className="truncate">{ch.title}</span>
                            </span>
                            <span className="flex shrink-0 items-center gap-1">
                              {ch.status === 'upcoming' && (
                                <span className="rounded bg-canvas px-1 py-0.5 text-[9px] text-ink-muted">
                                  待收錄
                                </span>
                              )}
                              {saved && <Bookmark className="size-3 fill-gold text-gold" />}
                              {completed && <Check className="size-3.5 text-gold" />}
                            </span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}

          {filterBookmarks && bookmarks.length === 0 && (
            <p className="px-3 py-8 text-center font-sans text-xs text-ink-muted">
              尚未收藏任何書籤。閱讀時點擊右上角書籤圖示即可收藏。
            </p>
          )}
        </div>
      </ScrollArea>

      {/* Subtle footer rune strip */}
      <div className="border-t border-border-subtle px-5 py-3 text-center font-serif text-[11px] tracking-[0.35em] text-ink-muted opacity-40 select-none">
        {RUNE_STRIP}
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sticky full-height sidebar */}
      {sidebarOpen && (
        <aside
          aria-label="章節目錄"
          className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-[280px] shrink-0 border-r border-border-subtle lg:block"
        >
          {content}
        </aside>
      )}

      {/* Tablet / Mobile slide-over Sheet drawer */}
      <Sheet open={mobileOpen} onOpenChange={onMobileOpenChange}>
        <SheetContent className="p-0">
          <SheetTitle className="sr-only">章節目錄</SheetTitle>
          <SheetDescription className="sr-only">選擇北歐神話章節與檢視閱讀進度</SheetDescription>
          {content}
        </SheetContent>
      </Sheet>
    </>
  )
}
