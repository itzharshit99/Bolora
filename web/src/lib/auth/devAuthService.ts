import { AuthError, type AuthService, type Session } from './types'

/**
 * DEVELOPMENT ONLY. Pretends to send a code and accepts DEV_OTP_CODE for any email.
 * Nothing leaves the browser; the "token" is not valid for the backend.
 * Replaced by the Keycloak service in roadmap week 2.
 */
export const DEV_OTP_CODE = '123456'

const STORAGE_KEY = 'bolora.dev-session'
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function nameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? 'there'
  const first = local.split(/[._-]/)[0] ?? local
  return first.charAt(0).toUpperCase() + first.slice(1)
}

export const devAuthService: AuthService = {
  async getSession() {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    try {
      return JSON.parse(raw) as Session
    } catch {
      localStorage.removeItem(STORAGE_KEY)
      return null
    }
  },

  async requestCode() {
    await wait(600)
  },

  async verifyCode(email, code) {
    await wait(600)
    if (code !== DEV_OTP_CODE) {
      throw new AuthError('That code is incorrect. Check it and try again.')
    }
    const session: Session = {
      accessToken: 'dev-token',
      user: {
        id: 'dev-user',
        email,
        name: nameFromEmail(email),
        tenantName: 'Demo Traders Pvt Ltd',
      },
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    return session
  },

  async signOut() {
    localStorage.removeItem(STORAGE_KEY)
  },
}
