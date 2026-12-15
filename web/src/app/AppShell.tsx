import { useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import { Icon, type IconName } from '../components/Icon'
import { useAuth, useSession } from '../lib/auth/authContext'
import { APP_NAME } from './config'

const NAV: { to: string; label: string; icon: IconName }[] = [
  { to: '/', label: 'Dashboard', icon: 'dashboard' },
  { to: '/invoices', label: 'Invoices', icon: 'invoice' },
  { to: '/customers', label: 'Customers', icon: 'customers' },
  { to: '/reconciliation', label: 'Reconciliation', icon: 'reconcile' },
  { to: '/collections', label: 'Collections', icon: 'collections' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

export function AppShell() {
  const { user } = useSession()
  const { signOut } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="shell">
      <header className="shell__topbar">
        <button
          type="button"
          className="icon-button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="sidebar"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <span className="brand">{APP_NAME}</span>
      </header>

      <aside id="sidebar" className={`shell__sidebar${menuOpen ? ' is-open' : ''}`}>
        <div className="brand brand--sidebar">
          <span className="brand__mark" aria-hidden="true">₹</span>
          {APP_NAME}
        </div>
        <div className="tenant" title="Current business">
          {user.tenantName}
        </div>

        <nav aria-label="Main">
          <ul className="nav">
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className="nav__link" onClick={() => setMenuOpen(false)}>
                  <Icon name={item.icon} />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="user">
          <div className="user__avatar" aria-hidden="true">
            {user.name.charAt(0)}
          </div>
          <div className="user__text">
            <span className="user__name">{user.name}</span>
            <span className="user__email">{user.email}</span>
          </div>
          <button type="button" className="icon-button" aria-label="Sign out" title="Sign out" onClick={() => void signOut()}>
            <Icon name="logout" size={18} />
          </button>
        </div>
      </aside>
      {menuOpen && <div className="shell__backdrop" onClick={() => setMenuOpen(false)} />}

      <main className="shell__main">
        <Outlet />
      </main>
    </div>
  )
}
