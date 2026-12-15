import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export function NotFoundPage() {
  return (
    <section className="error-page">
      <p className="error-page__code">404</p>
      <h1>Page not found</h1>
      <p className="muted">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="button button--primary">
        Go to dashboard
      </Link>
    </section>
  )
}

/** Shown when a route throws while rendering, instead of a blank screen. */
export function RouteErrorPage() {
  const error = useRouteError()
  const status = isRouteErrorResponse(error) ? error.status : null
  if (import.meta.env.DEV) console.error(error)

  return (
    <div className="full-page-center">
      <section className="error-page">
        {status && <p className="error-page__code">{status}</p>}
        <h1>Something went wrong</h1>
        <p className="muted">Reload the page to try again. If it keeps happening, let us know.</p>
        <button type="button" className="button button--primary" onClick={() => window.location.reload()}>
          Reload
        </button>
      </section>
    </div>
  )
}
