import { createBrowserRouter } from 'react-router'
import { LoginPage } from '../features/auth/LoginPage'
import { CollectionsPage } from '../features/collections/CollectionsPage'
import { CustomersPage } from '../features/customers/CustomersPage'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { InvoicesPage } from '../features/invoices/InvoicesPage'
import { ReconciliationPage } from '../features/reconciliation/ReconciliationPage'
import { SettingsPage } from '../features/settings/SettingsPage'
import { AppShell } from './AppShell'
import { NotFoundPage, RouteErrorPage } from './ErrorPages'
import { RequireAuth } from './RequireAuth'

/**
 * URL map of the web app.
 *   /login                    public
 *   / and everything else     signed-in only (RequireAuth), drawn inside the AppShell layout
 */
export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage />, errorElement: <RouteErrorPage /> },
  {
    element: <RequireAuth />,
    errorElement: <RouteErrorPage />,
    children: [
      {
        element: <AppShell />,
        children: [
          { index: true, element: <DashboardPage /> },
          { path: 'invoices', element: <InvoicesPage /> },
          { path: 'customers', element: <CustomersPage /> },
          { path: 'reconciliation', element: <ReconciliationPage /> },
          { path: 'collections', element: <CollectionsPage /> },
          { path: 'settings', element: <SettingsPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
])
