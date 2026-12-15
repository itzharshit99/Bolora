import { devAuthService } from './devAuthService'
import { AuthError, type AuthService } from './types'

export type AuthMode = 'dev' | 'none'

/**
 * Which sign-in implementation to use. Defaults to the dev stand-in under `npm run dev` and to
 * "none" in production builds, so a deployed build can never accept the dev code by accident.
 * Week 2 adds a 'keycloak' mode here.
 */
export const authMode: AuthMode =
  (import.meta.env.VITE_AUTH_MODE as AuthMode | undefined) ?? (import.meta.env.DEV ? 'dev' : 'none')

const notConfigured: AuthService = {
  getSession: async () => null,
  requestCode: async () => {
    throw new AuthError('Sign-in is not configured for this build yet.')
  },
  verifyCode: async () => {
    throw new AuthError('Sign-in is not configured for this build yet.')
  },
  signOut: async () => {},
}

export const authService: AuthService = authMode === 'dev' ? devAuthService : notConfigured

export { AuthError } from './types'
export type { Session, User } from './types'
export { DEV_OTP_CODE } from './devAuthService'
