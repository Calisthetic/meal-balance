import {
  ClerkProvider,
  useUser,
  useAuth as useClerkAuth,
  SignInButton,
  UserButton,
} from '@clerk/react'
import { createContext, useContext, useMemo, type ReactNode } from 'react'

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string | undefined

export type AuthState = {
  isSignedIn: boolean
  userId: number | null
  userName: string | null
}

const AuthContext = createContext<AuthState>({
  isSignedIn: false,
  userId: null,
  userName: null,
})

/**
 * Derives a stable numeric user id from the Clerk string id so it can be used
 * as a key in both the local (Dexie) and remote (Turso) databases.
 */
function deriveNumericId(clerkId: string): number {
  let hash = 0
  for (let i = 0; i < clerkId.length; i++) {
    hash = (hash * 31 + clerkId.charCodeAt(i)) | 0
  }
  return Math.abs(hash)
}

function AuthStateProvider({ children }: { children: ReactNode }) {
  const { isSignedIn, user } = useUser()
  const { userId: clerkId } = useClerkAuth()

  const value = useMemo<AuthState>(() => {
    if (!isSignedIn || !clerkId) {
      return { isSignedIn: false, userId: null, userName: null }
    }
    return {
      isSignedIn: true,
      userId: deriveNumericId(clerkId),
      userName: user?.firstName ?? user?.username ?? null,
    }
  }, [isSignedIn, clerkId, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function AuthProvider({ children }: { children: ReactNode }) {
  if (!publishableKey) {
    // Clerk not configured: run in local-only mode (no remote persistence).
    return <AuthContext.Provider value={{ isSignedIn: false, userId: null, userName: null }}>{children}</AuthContext.Provider>
  }
  return (
    <ClerkProvider publishableKey={publishableKey}>
      <AuthStateProvider>{children}</AuthStateProvider>
    </ClerkProvider>
  )
}

export function useAuth(): AuthState {
  return useContext(AuthContext)
}

export { SignInButton, UserButton }