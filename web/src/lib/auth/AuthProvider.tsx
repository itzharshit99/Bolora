import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { setAccessToken, setUnauthorizedHandler } from '../../api/client'
import { AuthContext, type AuthContextValue, type AuthState } from './authContext'
import { authService } from './index'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ status: 'loading', session: null })

  useEffect(() => {
    let cancelled = false
    authService.getSession().then((session) => {
      if (cancelled) return
      setAccessToken(session?.accessToken ?? null)
      setState(session ? { status: 'authenticated', session } : { status: 'anonymous', session: null })
    })
    return () => {
      cancelled = true
    }
  }, [])

  const signOut = useCallback(async () => {
    await authService.signOut()
    setAccessToken(null)
    setState({ status: 'anonymous', session: null })
  }, [])

  // If the backend rejects our token (expired, revoked), drop the session; RequireAuth then
  // sends the user to /login.
  useEffect(() => {
    setUnauthorizedHandler(() => void signOut())
    return () => setUnauthorizedHandler(null)
  }, [signOut])

  const value = useMemo<AuthContextValue>(
    () => ({
      state,
      requestCode: (email) => authService.requestCode(email),
      verifyCode: async (email, code) => {
        const session = await authService.verifyCode(email, code)
        setAccessToken(session.accessToken)
        setState({ status: 'authenticated', session })
      },
      signOut,
    }),
    [state, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
