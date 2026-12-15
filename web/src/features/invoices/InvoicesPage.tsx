import { ComingSoon } from '../../components/ComingSoon'

export function InvoicesPage() {
  return (
    <ComingSoon
      title="Invoices"
      description="Create GST invoices and send them with a UPI payment link."
      icon="invoice"
      plannedFor="weeks 5–8"
      items={[
        "GST invoice with CGST/SGST or IGST worked out from place of supply",
        "Send on WhatsApp and email with a UPI link",
        "PDF download, credit notes and recurring invoices",
      ]}
    />
  )
}
