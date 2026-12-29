import { createContext } from 'react'
import type { useThemeSettings } from '@/hooks/useThemeSettings'
import type { useReadingProgress } from '@/hooks/useReadingProgress'
import type { useBookmarks } from '@/hooks/useBookmarks'
import type { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis'

export type AppState = ReturnType<typeof useThemeSettings> &
  ReturnType<typeof useReadingProgress> &
  ReturnType<typeof useBookmarks> & {
    speech: ReturnType<typeof useSpeechSynthesis>
    searchOpen: boolean
    setSearchOpen: (open: boolean) => void
    sidebarOpen: boolean
    setSidebarOpen: (open: boolean) => void
  }

export const AppContext = createContext<AppState | null>(null)
