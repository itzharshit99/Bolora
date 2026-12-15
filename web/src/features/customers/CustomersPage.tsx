import { ComingSoon } from '../../components/ComingSoon'

export function CustomersPage() {
  return (
    <ComingSoon
      title="Customers"
      description="The businesses you bill."
      icon="customers"
      plannedFor="week 4"
      items={[
        "Add clients with GSTIN, state and payment terms",
        "TDS rate per client",
        "Payer names as they appear on bank statements",
      ]}
    />
  )
}
