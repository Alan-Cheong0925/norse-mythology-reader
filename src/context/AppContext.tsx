import { useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useThemeSettings } from '@/hooks/useThemeSettings'
import { useReadingProgress } from '@/hooks/useReadingProgress'
import { useBookmarks } from '@/hooks/useBookmarks'
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'
import { LOCAL_UPDATED_KEY, useCloudSync, type SyncSnapshot } from '@/hooks/useCloudSync'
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

  const { theme, fontSize, annotationMode, setTheme, setFontSize, setAnnotationMode } = themeSettings
  const { readChapters, lastChapterId, replaceAll } = progress
  const { bookmarks: bookmarkIds, replaceBookmarks } = bookmarks

  const snapshot = useMemo<SyncSnapshot>(
    () => ({ readChapters, bookmarks: bookmarkIds, lastChapterId, theme, fontSize, annotationMode }),
    [readChapters, bookmarkIds, lastChapterId, theme, fontSize, annotationMode],
  )

  // Track when local data last changed (used for newer-wins merge of preferences)
  const firstRun = useRef(true)
  const serialized = JSON.stringify(snapshot)
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    try {
      window.localStorage.setItem(LOCAL_UPDATED_KEY, String(Date.now()))
    } catch {
      /* ignore */
    }
  }, [serialized])

  const apply = useCallback(
    (m: SyncSnapshot) => {
      replaceAll(m.readChapters, m.lastChapterId)
      replaceBookmarks(m.bookmarks)
      setTheme(m.theme)
      setFontSize(m.fontSize)
      setAnnotationMode(m.annotationMode)
    },
    [replaceAll, replaceBookmarks, setTheme, setFontSize, setAnnotationMode],
  )

  const cloud = useCloudSync({ snapshot, apply })

  const value = useMemo<AppState>(
    () => ({
      ...themeSettings,
      ...progress,
      ...bookmarks,
      speech,
      cloud,
      searchOpen,
      setSearchOpen,
      sidebarOpen,
      setSidebarOpen,
    }),
    [themeSettings, progress, bookmarks, speech, cloud, searchOpen, sidebarOpen],
  )
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
