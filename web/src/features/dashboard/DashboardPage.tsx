import { Link } from 'react-router'
import { PageHeader } from '../../components/PageHeader'
import { useSession } from '../../lib/auth/authContext'

const STATS = [
  { label: 'Outstanding', hint: 'Unpaid invoices' },
  { label: 'Overdue', hint: 'Past due date' },
  { label: 'Collected this month', hint: 'Matched payments' },
  { label: 'To review', hint: 'Unmatched bank credits' },
]

export function DashboardPage() {
  const { user } = useSession()

  return (
    <>
      <PageHeader
        title={`Hello, ${user.name}`}
        description={`Here's how ${user.tenantName} is doing.`}
        actions={
          <Link to="/invoices" className="button button--primary">
            New invoice
          </Link>
        }
      />
      <section className="stats" aria-label="Summary">
        {STATS.map((stat) => (
          <article key={stat.label} className="card stat">
            <span className="stat__label">{stat.label}</span>
            <span className="stat__value">₹0</span>
            <span className="stat__hint">{stat.hint}</span>
          </article>
        ))}
      </section>
      <section className="card getting-started">
        <h2>Get started</h2>
        <ol>
          <li>
            <Link to="/settings">Add your business GSTIN and bank account</Link>
          </li>
          <li>
            <Link to="/customers">Add your first customer</Link>
          </li>
          <li>
            <Link to="/invoices">Send your first invoice</Link>
          </li>
        </ol>
      </section>
    </>
  )
}
