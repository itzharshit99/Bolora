/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base path of the backend API, e.g. /api/v1. */
  readonly VITE_API_BASE_URL?: string
  /** 'dev' (fake OTP 123456) or 'none'. Defaults to 'dev' under npm run dev. */
  readonly VITE_AUTH_MODE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
