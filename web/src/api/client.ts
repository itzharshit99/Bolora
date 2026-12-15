/**
 * Thin wrapper around fetch for calls to the Spring Boot API.
 * - Prefixes VITE_API_BASE_URL (/api/v1; the Vite dev server proxies /api to localhost:8080)
 * - Adds the signed-in user's bearer token
 * - Turns non-2xx responses into ApiError, and a 401 into a sign-out
 */
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1'

let accessToken: string | null = null
let onUnauthorized: (() => void) | null = null

export function setAccessToken(token: string | null) {
  accessToken = token
}

export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler
}

export class ApiError extends Error {
  override name = 'ApiError'
  readonly status: number
  readonly body: unknown

  constructor(status: number, body: unknown) {
    super(`API request failed with status ${status}`)
    this.status = status
    this.body = body
  }
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  headers.set('Accept', 'application/json')
  if (init.body && !(init.body instanceof FormData)) headers.set('Content-Type', 'application/json')
  if (accessToken) headers.set('Authorization', `Bearer ${accessToken}`)

  const response = await fetch(`${BASE_URL}${path}`, { ...init, headers })

  if (response.status === 401) onUnauthorized?.()
  const isJson = response.headers.get('Content-Type')?.includes('json')
  const body: unknown = response.status === 204 ? null : isJson ? await response.json() : await response.text()

  if (!response.ok) throw new ApiError(response.status, body)
  return body as T
}
