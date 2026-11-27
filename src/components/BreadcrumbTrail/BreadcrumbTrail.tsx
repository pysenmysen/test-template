// Breadcrumb/Trail (design/components/breadcrumb-trail.md; Figma set Breadcrumb/Trail). Type: Links.
// <nav aria-label="Breadcrumb"> with an <ol>, one <li> per crumb. Fills its container; when the trail is wider, the
// active crumb truncates with an ellipsis. A container: no states of its own.
import { cx } from '../cx'
import { BreadcrumbItem } from '../BreadcrumbItem/BreadcrumbItem'

type Crumb = { label: string; href: string }

export type BreadcrumbTrailProps = {
  /** TrailContainer (⏻ showTrailContainer, ▣ trailContainer): 1 to 4 crumbs above the active one. */
  trailContainer?: Crumb[]
  /** Active: the current page's crumb. */
  active: { label: string }
  className?: string
}

export function BreadcrumbTrail({ trailContainer, active, className }: BreadcrumbTrailProps) {
  return (
    <nav aria-label="Breadcrumb" className={cx('w-full', className)}>
      <ol className="flex w-full items-center gap-2xs">
        {trailContainer?.map((c, i) => (
          <li key={`${i}-${c.label}`} className="flex shrink-0">
            <BreadcrumbItem label={c.label} href={c.href} />
          </li>
        ))}
        <li className="flex min-w-0 flex-1">
          <BreadcrumbItem label={active.label} current />
        </li>
      </ol>
    </nav>
  )
}
