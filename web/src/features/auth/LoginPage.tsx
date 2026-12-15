import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router'
import { APP_NAME } from '../../app/config'
import { FullPageSpinner } from '../../app/RequireAuth'
import { Icon } from '../../components/Icon'
import { AuthError, authMode, DEV_OTP_CODE } from '../../lib/auth'
import { useAuth } from '../../lib/auth/authContext'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const RESEND_SECONDS = 30

/** Only allow redirects back into this app, never to another site (?next=https://evil.example). */
function safeNext(next: string | null): string {
  return next && next.startsWith('/') && !next.startsWith('//') ? next : '/'
}

function errorMessage(error: unknown): string {
  return error instanceof AuthError ? error.message : 'Something went wrong. Please try again.'
}

export function LoginPage() {
  const { state, requestCode, verifyCode } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = safeNext(params.get('next'))

  const [step, setStep] = useState<'email' | 'code'>('email')
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [resendIn, setResendIn] = useState(0)
  const codeInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (resendIn <= 0) return
    const timer = setTimeout(() => setResendIn((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [resendIn])

  useEffect(() => {
    if (step === 'code') codeInput.current?.focus()
  }, [step])

  if (state.status === 'loading') return <FullPageSpinner />
  if (state.status === 'authenticated') return <Navigate to={next} replace />

  async function sendCode(event?: FormEvent) {
    event?.preventDefault()
    const trimmed = email.trim().toLowerCase()
    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Enter a valid email address, like you@business.in')
      return
    }
    setBusy(true)
    setError(null)
    try {
      await requestCode(trimmed)
      setEmail(trimmed)
      setCode('')
      setStep('code')
      setResendIn(RESEND_SECONDS)
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setBusy(false)
    }
  }

  async function submitCode(event: FormEvent) {
    event.preventDefault()
    if (!/^\d{6}$/.test(code)) {
      setError('Enter the 6-digit code from the email.')
      return
    }
    setBusy(true)
    setError(null)
    try {
      await verifyCode(email, code)
      navigate(next, { replace: true })
    } catch (e) {
      setError(errorMessage(e))
      setCode('')
      codeInput.current?.focus()
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="login">
      <section className="login__intro" aria-hidden="true">
        <div className="brand brand--light">
          <span className="brand__mark">₹</span>
          {APP_NAME}
        </div>
        <div>
          <h2>Get paid on time, without chasing.</h2>
          <ul className="login__points">
            <li>GST invoices sent on WhatsApp and email with a UPI link</li>
            <li>Bank credits matched to invoices automatically</li>
            <li>Polite reminders that go out on their own</li>
          </ul>
        </div>
        <p className="login__footnote">Made for Indian B2B service businesses.</p>
      </section>

      <section className="login__panel">
        <div className="login__card">
          <div className="brand login__mobile-brand">
            <span className="brand__mark">₹</span>
            {APP_NAME}
          </div>

          {step === 'email' ? (
            <form onSubmit={sendCode} noValidate>
              <h1>Sign in</h1>
              <p className="muted">We'll email you a 6-digit code. No password needed.</p>

              <label htmlFor="email">Work email</label>
              <input
                id="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoFocus
                placeholder="you@business.in"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'login-error' : undefined}
              />
              {error && (
                <p id="login-error" className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="button button--primary button--block" disabled={busy}>
                {busy ? 'Sending code…' : 'Continue'}
              </button>
            </form>
          ) : (
            <form onSubmit={submitCode} noValidate>
              <button
                type="button"
                className="link-button"
                onClick={() => {
                  setStep('email')
                  setError(null)
                }}
              >
                <Icon name="arrowLeft" size={16} /> Use a different email
              </button>
              <h1>Check your email</h1>
              <p className="muted">
                We sent a code to <strong>{email}</strong>.
              </p>

              <label htmlFor="code">6-digit code</label>
              <input
                id="code"
                ref={codeInput}
                className="input--code"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                placeholder="••••••"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'login-error' : undefined}
              />
              {error && (
                <p id="login-error" className="form-error" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="button button--primary button--block" disabled={busy}>
                {busy ? 'Verifying…' : 'Sign in'}
              </button>
              <p className="login__resend muted">
                Didn't get it?{' '}
                {resendIn > 0 ? (
                  <span>Resend in {resendIn}s</span>
                ) : (
                  <button type="button" className="link-button" onClick={() => void sendCode()} disabled={busy}>
                    Resend code
                  </button>
                )}
              </p>
            </form>
          )}

          {authMode === 'dev' && (
            <p className="dev-note">
              <Icon name="mail" size={16} /> Dev mode: no email is sent. Use code <code>{DEV_OTP_CODE}</code>.
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
