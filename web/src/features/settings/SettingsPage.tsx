import { ComingSoon } from '../../components/ComingSoon'

export function SettingsPage() {
  return (
    <ComingSoon
      title="Settings"
      description="Your business, team and integrations."
      icon="settings"
      plannedFor="weeks 2–4"
      items={[
        "Business profile: legal name, GSTIN, PAN, state",
        "Bank accounts and UPI ID",
        "Team members and roles",
      ]}
    />
  )
}
