import type { ReactNode } from 'react'
import { useApp } from '@/context/AppContext'
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation'
import { TopUtilityBar } from './TopUtilityBar'
import { GlobalSearchDialog } from './GlobalSearchDialog'

export interface AppShellProps {
  readonly children: ReactNode
  readonly currentChapterId?: number
  readonly onMobileSidebarOpen?: () => void
  readonly onPrevChapter?: () => void
  readonly onNextChapter?: () => void
}

export function AppShell({
  children,
  currentChapterId,
  onMobileSidebarOpen,
  onPrevChapter,
  onNextChapter,
}: AppShellProps) {
  const { setSearchOpen } = useApp()

  useKeyboardNavigation({
    onPrev: onPrevChapter,
    onNext: onNextChapter,
    onSearch: () => setSearchOpen(true),
  })

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <TopUtilityBar
        currentChapterId={currentChapterId}
        onMobileSidebarOpen={onMobileSidebarOpen}
      />
      <div className="flex flex-1">{children}</div>
      <GlobalSearchDialog />
    </div>
  )
}
