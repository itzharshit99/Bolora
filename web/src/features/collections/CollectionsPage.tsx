import { ComingSoon } from '../../components/ComingSoon'

export function CollectionsPage() {
  return (
    <ComingSoon
      title="Collections"
      description="Reminders and follow-ups for unpaid invoices."
      icon="collections"
      plannedFor="week 11"
      items={[
        "Automatic reminders before and after the due date",
        "WhatsApp and email message history",
        "Statement of account per customer",
      ]}
    />
  )
}
