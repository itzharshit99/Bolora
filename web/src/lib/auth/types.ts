export interface User {
  id: string
  email: string
  name: string
  /** The business (tenant) this user is signed in to. */
  tenantName: string
}

export interface Session {
  user: User
  accessToken: string
}

/**
 * Everything the screens need from sign-in. The login page and the app shell only talk to this
 * interface, so swapping the dev stand-in for Keycloak (roadmap week 2) changes no screen code.
 */
export interface AuthService {
  /** Restores a session from a previous visit, or null. */
  getSession(): Promise<Session | null>
  /** Sends a one-time code to the email address. */
  requestCode(email: string): Promise<void>
  /** Exchanges the code for a session; rejects with AuthError if the code is wrong. */
  verifyCode(email: string, code: string): Promise<Session>
  signOut(): Promise<void>
}

export class AuthError extends Error {
  override name = 'AuthError'
}
