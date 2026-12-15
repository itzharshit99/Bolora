import { ComingSoon } from '../../components/ComingSoon'

export function ReconciliationPage() {
  return (
    <ComingSoon
      title="Reconciliation"
      description="Match bank credits to invoices."
      icon="reconcile"
      plannedFor="weeks 9–10"
      items={[
        "Upload a bank statement",
        "Automatic matches with a confidence score",
        "Review and confirm the uncertain ones",
      ]}
    />
  )
}
