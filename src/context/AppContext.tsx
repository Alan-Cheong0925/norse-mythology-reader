import { useContext, useMemo, useState, type ReactNode } from 'react'
import { useThemeSettings } from '@/hooks/useThemeSettings'
import { useReadingProgress } from '@/hooks/useReadingProgress'
import { useBookmarks } from '@/hooks/useBookmarks'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { TOTAL_CHAPTERS } from '@/data'
import { AppContext, type AppState } from './appContextValue'

interface AppProviderProps {
  readonly children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  const themeSettings = useThemeSettings()
  const progress = useReadingProgress(TOTAL_CHAPTERS)
  const bookmarks = useBookmarks()
  const speech = useSpeechSynthesis()
  const [searchOpen, setSearchOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const value = useMemo<AppState>(
    () => ({ ...themeSettings, ...progress, ...bookmarks, speech, searchOpen, setSearchOpen, sidebarOpen, setSidebarOpen }),
    [themeSettings, progress, bookmarks, speech, searchOpen, sidebarOpen],
  )
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
