import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Bookmark,
  PanelLeft,
  Pause,
  Play,
  Search,
  Square,
  Volume2,
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { BOOK, getChapterById, NAV_TABS, THEME_OPTIONS } from '@/data/mockData_bridge'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { AccountMenu } from './AccountMenu'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export interface TopUtilityBarProps {
  readonly currentChapterId?: number
  readonly onMobileSidebarOpen?: () => void
}

export function TopUtilityBar({ currentChapterId, onMobileSidebarOpen }: TopUtilityBarProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const {
    theme,
    setTheme,
    stepFont,
    canDecrease,
    canIncrease,
    isBookmarked,
    toggleBookmark,
    speech,
    setSearchOpen,
    sidebarOpen,
    setSidebarOpen,
    lastChapterId,
  } = useApp()

  const isReader = location.pathname.startsWith('/read')
  const chapter = currentChapterId ? getChapterById(currentChapterId) : undefined
  const bookmarked = currentChapterId ? isBookmarked(currentChapterId) : false

  const [showRateHint, setShowRateHint] = useState(false)
  useEffect(() => {
    if (!showRateHint) return
    const t = window.setTimeout(() => setShowRateHint(false), 1200)
    return () => window.clearTimeout(t)
  }, [showRateHint])

  const handleSpeechToggle = useCallback(() => {
    if (!chapter) return
    if (speech.status === 'idle') {
      speech.play([chapter.title, ...chapter.paragraphs])
    } else if (speech.status === 'playing') {
      speech.pause()
    } else {
      speech.resume()
    }
  }, [chapter, speech])

  const handleSidebarToggle = useCallback(() => {
    if (window.innerWidth < 1024 && onMobileSidebarOpen) {
      onMobileSidebarOpen()
    } else {
      setSidebarOpen(!sidebarOpen)
    }
  }, [onMobileSidebarOpen, setSidebarOpen, sidebarOpen])

  return (
    <TooltipProvider delayDuration={300}>
      <header className="sticky top-0 z-40 h-14 w-full border-b border-border-subtle bg-header backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3 md:px-6">
          {/* Left: Sidebar toggle + Brand logo */}
          <div className="flex shrink-0 items-center gap-2">
            {isReader && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="切換章節目錄"
                    onClick={handleSidebarToggle}
                    className="size-8 shrink-0"
                  >
                    <PanelLeft className="size-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>切換章節目錄</TooltipContent>
              </Tooltip>
            )}
            <Link
              to="/"
              aria-label={BOOK.title}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap font-serif text-base font-bold tracking-wider text-ink transition-colors hover:text-gold-strong"
            >
              <span className="text-sm text-gold opacity-85" aria-hidden="true">
                ᛟ
              </span>
              <span className="hidden xl:inline">{BOOK.title}</span>
            </Link>
          </div>

          {/* Center: 3-tab primary navigation */}
          <nav aria-label="主要導覽" className="flex shrink-0 items-center gap-2 sm:gap-5">
            {NAV_TABS.map((tab) => {
              const target = tab.to === '/read' ? `/read/${lastChapterId}` : tab.to
              const active =
                tab.match === '/intro'
                  ? location.pathname === '/' || location.pathname.startsWith('/intro')
                  : location.pathname.startsWith(tab.match)
              return (
                <Link
                  key={tab.to}
                  to={target}
                  className={cn(
                    'relative whitespace-nowrap px-1.5 py-4 font-sans text-xs font-medium tracking-[0.06em] transition-colors sm:px-2 sm:text-[13px]',
                    active ? 'text-gold-strong' : 'text-ink-secondary hover:text-ink',
                  )}
                >
                  <span className="lg:hidden">{tab.short}</span>
                  <span className="hidden lg:inline">{tab.label}</span>
                  {active && (
                    <span className="absolute inset-x-1 bottom-0 h-[2px] rounded-full bg-gold" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right: Utility cluster */}
          <div className="flex shrink-0 items-center gap-1.5">
            {/* 3-theme segmented switcher (desktop >= lg) */}
            <div
              role="group"
              aria-label="主題切換"
              className="hidden items-center rounded-lg border border-border-subtle bg-surface p-0.5 lg:flex"
            >
              {THEME_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setTheme(opt.id)}
                  className={cn(
                    'whitespace-nowrap rounded-md px-2 py-1 font-sans text-[11px] font-medium transition-colors',
                    theme === opt.id
                      ? 'bg-surface-alt text-gold-strong'
                      : 'text-ink-muted hover:text-ink',
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Compact single-button theme cycler for tablet & mobile (< lg) */}
            <button
              type="button"
              onClick={() => {
                const idx = THEME_OPTIONS.findIndex((o) => o.id === theme)
                setTheme(THEME_OPTIONS[(idx + 1) % THEME_OPTIONS.length].id)
              }}
              aria-label="切換閱讀主題"
              className="whitespace-nowrap rounded-lg border border-border-subtle bg-surface px-2.5 py-1 font-sans text-[11px] text-ink-secondary transition-colors hover:text-ink lg:hidden"
            >
              {THEME_OPTIONS.find((o) => o.id === theme)?.label}
            </button>

            {/* Font size stepper (reader only) */}
            {isReader && (
              <div className="hidden items-center rounded-lg border border-border-subtle bg-surface lg:flex">
                <button
                  type="button"
                  disabled={!canDecrease}
                  onClick={() => stepFont(-1)}
                  aria-label="縮小字體"
                  className="whitespace-nowrap px-2 py-1 font-sans text-xs text-ink-secondary transition-colors hover:text-ink disabled:opacity-35"
                >
                  A-
                </button>
                <span className="h-3.5 w-px bg-border-subtle" />
                <button
                  type="button"
                  disabled={!canIncrease}
                  onClick={() => stepFont(1)}
                  aria-label="放大字體"
                  className="whitespace-nowrap px-2 py-1 font-sans text-xs text-ink-secondary transition-colors hover:text-ink disabled:opacity-35"
                >
                  A+
                </button>
              </div>
            )}

            {/* Speech synthesis control (reader only; compact icon on tablet, full pill on >= xl) */}
            {isReader && speech.supported && chapter && (
              <div className="flex items-center rounded-lg border border-border-subtle bg-surface">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      onClick={handleSpeechToggle}
                      aria-label={speech.status === 'playing' ? '暫停朗讀' : '開始朗讀'}
                      className={cn(
                        'flex items-center gap-1.5 whitespace-nowrap px-2 py-1 font-sans text-xs transition-colors',
                        speech.status !== 'idle'
                          ? 'text-gold-strong'
                          : 'text-ink-secondary hover:text-ink',
                      )}
                    >
                      {speech.status === 'playing' ? (
                        <Pause className="size-3.5" />
                      ) : speech.status === 'paused' ? (
                        <Play className="size-3.5" />
                      ) : (
                        <Volume2 className="size-3.5" />
                      )}
                      <span className="hidden xl:inline">
                        {speech.status === 'playing' ? '暫停' : '朗讀'}
                      </span>
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>繁體中文語音朗讀本章</TooltipContent>
                </Tooltip>
                <span className="hidden h-3.5 w-px bg-border-subtle xl:block" />
                <button
                  type="button"
                  onClick={() => {
                    speech.cycleRate()
                    setShowRateHint(true)
                  }}
                  title="切換朗讀語速"
                  className="hidden whitespace-nowrap px-2 py-1 font-sans text-[11px] tabular-nums text-ink-muted transition-colors hover:text-gold-strong xl:inline-block"
                >
                  {speech.rate.toFixed(2).replace(/\.00$/, '.0')}x
                </button>
                {speech.status !== 'idle' && (
                  <>
                    <span className="h-3.5 w-px bg-border-subtle" />
                    <button
                      type="button"
                      onClick={speech.stop}
                      aria-label="停止朗讀"
                      className="px-1.5 py-1 text-ink-muted hover:text-omen"
                    >
                      <Square className="size-3" />
                    </button>
                  </>
                )}
              </div>
            )}

            {/* Bookmark toggle (reader only) */}
            {isReader && currentChapterId && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={bookmarked ? '移除書籤' : '加入書籤'}
                    onClick={() => toggleBookmark(currentChapterId)}
                    className={cn('size-8 shrink-0', bookmarked && 'text-gold-strong')}
                  >
                    <Bookmark className={cn('size-4', bookmarked && 'fill-current')} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>{bookmarked ? '已加入書籤' : '加入書籤'}</TooltipContent>
              </Tooltip>
            )}

            {/* Global search trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="開啟搜尋"
              className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-border-subtle bg-surface px-2.5 py-1.5 font-sans text-xs text-ink-secondary transition-colors hover:border-gold/50 hover:text-ink"
            >
              <Search className="size-3.5 shrink-0" />
              <span className="hidden md:inline">搜尋</span>
              <kbd className="hidden rounded border border-border-subtle bg-surface-alt px-1 py-0.5 font-sans text-[10px] text-ink-muted xl:inline">
                ⌘K
              </kbd>
            </button>

            <AccountMenu />

            {!isReader && (
              <button
                type="button"
                onClick={() => navigate(`/read/${lastChapterId}`)}
                className="sr-only"
              >
                返回閱讀
              </button>
            )}
          </div>
        </div>
      </header>
    </TooltipProvider>
  )
}
