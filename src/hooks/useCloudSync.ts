import { useCallback, useEffect, useRef, useState } from 'react'
import type { AnnotationMode, FontSizeOption, ThemeMode } from '@/types/myth'
import { getFirebase, isFirebaseConfigured } from '@/lib/firebase'

export interface SyncSnapshot {
  readonly readChapters: readonly number[]
  readonly bookmarks: readonly number[]
  readonly lastChapterId: number
  readonly theme: ThemeMode
  readonly fontSize: FontSizeOption
  readonly annotationMode: AnnotationMode
}

export type SyncStatus = 'guest' | 'signing-in' | 'syncing' | 'synced' | 'error'

export interface CloudUser {
  readonly uid: string
  readonly displayName: string
  readonly email: string
  readonly photoURL: string
}

export const LOCAL_UPDATED_KEY = 'norse.localUpdatedAt'
const PUSH_DEBOUNCE_MS = 600
const TOTAL = 24

const THEMES: readonly ThemeMode[] = ['night', 'parchment', 'day']
const FONTS: readonly FontSizeOption[] = [16, 18, 20, 22]
const MODES: readonly AnnotationMode[] = ['first', 'all', 'none']

const cleanIds = (v: unknown): number[] =>
  Array.isArray(v)
    ? [...new Set(v.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= TOTAL))].sort((a, b) => a - b)
    : []

const union = (a: readonly number[], b: readonly number[]) => [...new Set([...a, ...b])].sort((x, y) => x - y)

/** Friendly Traditional-Chinese messages for common Firebase Auth errors. */
export function describeAuthError(err: unknown): string {
  const code = (err as { code?: string } | null)?.code ?? ''
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return '已取消登入。'
    case 'auth/popup-blocked':
      return '瀏覽器封鎖了登入彈出視窗，請允許本站彈出視窗後再試一次。'
    case 'auth/unauthorized-domain':
      return '此網域尚未加入 Firebase 的 Authorized domains，請至 Firebase 主控台新增。'
    case 'auth/network-request-failed':
      return '網路連線失敗，請檢查網路後再試。'
    case 'auth/operation-not-allowed':
      return 'Firebase 專案尚未啟用 Google 登入方式。'
    case 'permission-denied':
    case 'firestore/permission-denied':
      return '雲端存取被拒絕，請檢查 Firestore 安全規則。'
    default:
      return '登入或同步時發生問題，請稍後再試。（進度仍安全保存在本機）'
  }
}

interface UseCloudSyncOptions {
  readonly snapshot: SyncSnapshot
  readonly apply: (merged: SyncSnapshot) => void
}

/**
 * Firebase Google sign-in + Firestore sync with graceful guest fallback.
 * - Not configured / not signed in → pure localStorage guest mode (never throws).
 * - On sign-in: merge local + cloud (union for read chapters & bookmarks; newer wins for prefs).
 */
export function useCloudSync({ snapshot, apply }: UseCloudSyncOptions) {
  const [user, setUser] = useState<CloudUser | null>(null)
  const [status, setStatus] = useState<SyncStatus>('guest')
  const [error, setError] = useState<string | null>(null)
  const snapshotRef = useRef(snapshot)
  snapshotRef.current = snapshot
  const applyRef = useRef(apply)
  applyRef.current = apply
  const mergedUid = useRef<string | null>(null)

  const readLocalUpdatedAt = () => Number(window.localStorage.getItem(LOCAL_UPDATED_KEY)) || 0

  const writeCloud = useCallback(async (uid: string, data: SyncSnapshot) => {
    const { db } = await getFirebase()
    const { doc, setDoc } = await import('firebase/firestore')
    await setDoc(doc(db, 'users', uid), { ...data, updatedAt: Date.now() })
  }, [])

  const mergeFromCloud = useCallback(
    async (uid: string) => {
      const { db } = await getFirebase()
      const { doc, getDoc } = await import('firebase/firestore')
      const snap = await getDoc(doc(db, 'users', uid))
      const local = snapshotRef.current
      let merged: SyncSnapshot = local
      if (snap.exists()) {
        const cloud = snap.data() as Record<string, unknown>
        const cloudUpdated = typeof cloud.updatedAt === 'number' ? cloud.updatedAt : 0
        const cloudNewer = cloudUpdated >= readLocalUpdatedAt()
        const cloudLast = Number.isInteger(cloud.lastChapterId) ? (cloud.lastChapterId as number) : local.lastChapterId
        merged = {
          readChapters: union(local.readChapters, cleanIds(cloud.readChapters)),
          bookmarks: union(local.bookmarks, cleanIds(cloud.bookmarks)),
          lastChapterId: cloudNewer ? Math.min(TOTAL, Math.max(1, cloudLast)) : local.lastChapterId,
          theme: cloudNewer && THEMES.includes(cloud.theme as ThemeMode) ? (cloud.theme as ThemeMode) : local.theme,
          fontSize:
            cloudNewer && FONTS.includes(cloud.fontSize as FontSizeOption)
              ? (cloud.fontSize as FontSizeOption)
              : local.fontSize,
          annotationMode:
            cloudNewer && MODES.includes(cloud.annotationMode as AnnotationMode)
              ? (cloud.annotationMode as AnnotationMode)
              : local.annotationMode,
        }
      }
      applyRef.current(merged)
      await writeCloud(uid, merged)
      mergedUid.current = uid
    },
    [writeCloud],
  )

  // Auth state listener
  useEffect(() => {
    if (!isFirebaseConfigured) return
    let unsub: (() => void) | undefined
    let cancelled = false
    ;(async () => {
      try {
        const { auth } = await getFirebase()
        const { onAuthStateChanged } = await import('firebase/auth')
        unsub = onAuthStateChanged(auth, async (u) => {
          if (cancelled) return
          if (!u) {
            mergedUid.current = null
            setUser(null)
            setStatus('guest')
            return
          }
          setUser({
            uid: u.uid,
            displayName: u.displayName ?? '讀者',
            email: u.email ?? '',
            photoURL: u.photoURL ?? '',
          })
          setStatus('syncing')
          try {
            await mergeFromCloud(u.uid)
            if (!cancelled) {
              setStatus('synced')
              setError(null)
            }
          } catch (err) {
            if (!cancelled) {
              setStatus('error')
              setError(describeAuthError(err))
            }
          }
        })
      } catch {
        /* Firebase failed to load — remain in guest mode */
      }
    })()
    return () => {
      cancelled = true
      unsub?.()
    }
  }, [mergeFromCloud])

  // Debounced push on local changes (only after the initial merge completed)
  const serialized = JSON.stringify(snapshot)
  useEffect(() => {
    if (!user || mergedUid.current !== user.uid) return
    const t = window.setTimeout(async () => {
      setStatus('syncing')
      try {
        await writeCloud(user.uid, snapshotRef.current)
        setStatus('synced')
        setError(null)
      } catch (err) {
        setStatus('error')
        setError(describeAuthError(err))
      }
    }, PUSH_DEBOUNCE_MS)
    return () => window.clearTimeout(t)
  }, [serialized, user, writeCloud])

  const signIn = useCallback(async () => {
    if (!isFirebaseConfigured) return
    setError(null)
    setStatus('signing-in')
    try {
      const { auth } = await getFirebase()
      const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth')
      await signInWithPopup(auth, new GoogleAuthProvider())
    } catch (err) {
      setStatus(user ? 'synced' : 'guest')
      setError(describeAuthError(err))
    }
  }, [user])

  const signOut = useCallback(async () => {
    if (!isFirebaseConfigured) return
    try {
      const { auth } = await getFirebase()
      const { signOut: fbSignOut } = await import('firebase/auth')
      await fbSignOut(auth)
    } catch (err) {
      setError(describeAuthError(err))
    }
  }, [])

  return { configured: isFirebaseConfigured, user, status, error, signIn, signOut }
}
