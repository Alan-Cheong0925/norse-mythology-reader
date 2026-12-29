import { useEffect } from 'react'

interface KeyboardNavOptions {
  readonly onPrev?: () => void
  readonly onNext?: () => void
  readonly onSearch: () => void
}

/** ←/→ turn chapters (reader only); Ctrl/⌘+K opens search everywhere. */
export function useKeyboardNavigation({ onPrev, onNext, onSearch }: KeyboardNavOptions) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onSearch()
        return
      }
      const el = e.target as HTMLElement | null
      const typing = el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)
      if (typing || e.altKey || e.ctrlKey || e.metaKey) return
      if (document.querySelector('[role="dialog"]')) return
      if (e.key === 'ArrowLeft' && onPrev) onPrev()
      if (e.key === 'ArrowRight' && onNext) onNext()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onPrev, onNext, onSearch])
}
