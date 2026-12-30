import { useCallback, useEffect } from 'react'
import type { AnnotationMode, FontSizeOption, ThemeMode } from '@/types/myth'
import { useLocalStorage } from './useLocalStorage'

export const FONT_SIZES: readonly FontSizeOption[] = [16, 18, 20, 22]

export function useThemeSettings() {
  const [theme, setTheme] = useLocalStorage<ThemeMode>('norse.theme', 'night')
  const [fontSize, setFontSize] = useLocalStorage<FontSizeOption>('norse.fontSize', 18)
  const [annotationMode, setAnnotationMode] = useLocalStorage<AnnotationMode>('norse.annotationMode', 'first')

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.classList.toggle('dark', theme === 'night')
  }, [theme])

  useEffect(() => {
    document.documentElement.style.setProperty('--reader-font-size', `${fontSize}px`)
  }, [fontSize])

  const stepFont = useCallback(
    (dir: 1 | -1) =>
      setFontSize((prev) => {
        const i = FONT_SIZES.indexOf(prev)
        const next = FONT_SIZES[Math.min(FONT_SIZES.length - 1, Math.max(0, i + dir))]
        return next
      }),
    [setFontSize],
  )

  return {
    theme,
    setTheme,
    fontSize,
    setFontSize,
    stepFont,
    annotationMode,
    setAnnotationMode,
    canDecrease: fontSize > FONT_SIZES[0],
    canIncrease: fontSize < FONT_SIZES[FONT_SIZES.length - 1],
  }
}
