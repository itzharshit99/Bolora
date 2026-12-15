import { createContext, useContext } from 'react'
import type { Session } from './types'

export type AuthState =
  | { status: 'loading'; session: null }
  | { status: 'anonymous'; session: null }
  | { status: 'authenticated'; session: Session }

export interface AuthContextValue {
  state: AuthState
  requestCode(email: string): Promise<void>
  verifyCode(email: string, code: string): Promise<void>
  signOut(): Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth must be used inside <AuthProvider>')
  return value
}

/** For screens inside the app shell, where a session is guaranteed by RequireAuth. */
export function useSession(): Session {
  const { state } = useAuth()
  if (state.status !== 'authenticated') throw new Error('useSession used outside a signed-in route')
  return state.session
}
