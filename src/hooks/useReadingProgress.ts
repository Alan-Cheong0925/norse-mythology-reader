import { useCallback } from 'react'
import type { ReadingState } from '@/types/myth'
import { useLocalStorage } from './useLocalStorage'

const INITIAL: ReadingState = { readChapters: [], lastChapterId: 1 }

export function useReadingProgress(totalChapters: number) {
  const [state, setState] = useLocalStorage<ReadingState>('norse.progress', INITIAL)

  const isRead = useCallback((id: number) => state.readChapters.includes(id), [state.readChapters])

  const markRead = useCallback(
    (id: number) =>
      setState((prev) =>
        prev.readChapters.includes(id) ? prev : { ...prev, readChapters: [...prev.readChapters, id].sort((a, b) => a - b) },
      ),
    [setState],
  )

  const toggleRead = useCallback(
    (id: number) =>
      setState((prev) => ({
        ...prev,
        readChapters: prev.readChapters.includes(id)
          ? prev.readChapters.filter((c) => c !== id)
          : [...prev.readChapters, id].sort((a, b) => a - b),
      })),
    [setState],
  )

  const setLast = useCallback(
    (id: number) => setState((prev) => (prev.lastChapterId === id ? prev : { ...prev, lastChapterId: id })),
    [setState],
  )

  const replaceAll = useCallback(
    (readChapters: readonly number[], lastChapterId: number) => setState({ readChapters: [...readChapters], lastChapterId }),
    [setState],
  )

  const readCount = state.readChapters.length
  return {
    readChapters: state.readChapters,
    lastChapterId: state.lastChapterId,
    readCount,
    total: totalChapters,
    percent: totalChapters ? Math.round((readCount / totalChapters) * 100) : 0,
    isRead,
    markRead,
    toggleRead,
    setLast,
    replaceAll,
  }
}
