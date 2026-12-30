/**
 * Firebase configuration (Auth + Firestore).
 * Reads VITE_FIREBASE_* env vars. When any required key is missing the app runs in
 * guest mode (localStorage only) and Firebase SDK code is never loaded.
 */
const env = import.meta.env

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: env.VITE_FIREBASE_APP_ID as string | undefined,
}

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.authDomain && firebaseConfig.projectId && firebaseConfig.appId,
)

export interface FirebaseHandles {
  readonly auth: import('firebase/auth').Auth
  readonly db: import('firebase/firestore').Firestore
}

let cached: Promise<FirebaseHandles> | null = null

/** Lazily initialises Firebase (dynamic import keeps guest bundle small). */
export function getFirebase(): Promise<FirebaseHandles> {
  if (!isFirebaseConfigured) return Promise.reject(new Error('firebase-not-configured'))
  if (!cached) {
    cached = (async () => {
      const [{ initializeApp, getApps, getApp }, { getAuth }, { getFirestore }] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        import('firebase/firestore'),
      ])
      const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
      return { auth: getAuth(app), db: getFirestore(app) }
    })()
  }
  return cached
}
