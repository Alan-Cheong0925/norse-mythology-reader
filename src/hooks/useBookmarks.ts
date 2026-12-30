import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useLocalStorage<number[]>('norse.bookmarks', [])

  const isBookmarked = useCallback((id: number) => bookmarks.includes(id), [bookmarks])
  const toggleBookmark = useCallback(
    (id: number) =>
      setBookmarks((prev) => (prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id].sort((a, b) => a - b))),
    [setBookmarks],
  )
  const replaceBookmarks = useCallback((ids: readonly number[]) => setBookmarks([...ids]), [setBookmarks])

  return { bookmarks, isBookmarked, toggleBookmark, replaceBookmarks }
}
