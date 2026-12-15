import { Icon, type IconName } from './Icon'
import { PageHeader } from './PageHeader'

/** Placeholder for a feature screen that has a route but is not built yet. */
export function ComingSoon({
  title,
  description,
  icon,
  plannedFor,
  items,
}: {
  title: string
  description: string
  icon: IconName
  plannedFor: string
  items: string[]
}) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <section className="empty-state">
        <div className="empty-state__icon">
          <Icon name={icon} size={28} />
        </div>
        <h2>Coming in {plannedFor}</h2>
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </>
  )
}
