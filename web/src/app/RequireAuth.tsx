import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../lib/auth/authContext'

/** Renders the child routes only for a signed-in user; everyone else goes to /login?next=… */
export function RequireAuth() {
  const { state } = useAuth()
  const location = useLocation()

  if (state.status === 'loading') return <FullPageSpinner />
  if (state.status === 'anonymous') {
    const next = location.pathname + location.search
    return <Navigate to={next === '/' ? '/login' : `/login?next=${encodeURIComponent(next)}`} replace />
  }
  return <Outlet />
}

export function FullPageSpinner() {
  return (
    <div className="full-page-center" role="status" aria-label="Loading">
      <span className="spinner" />
    </div>
  )
}
