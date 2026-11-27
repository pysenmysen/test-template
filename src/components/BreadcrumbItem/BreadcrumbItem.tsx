// Breadcrumb/Item (design/components/breadcrumb-item.md; Figma set Breadcrumb/Item). Type: Links.
// A crumb is a link with its separator; the current one (State=Current) is aria-current="page", not a link, and has
// no separator. The separator is decorative. Hover and Pressed take `micro`; on press the label and separator step
// toward each other (Label: translate: space/4xs 0, Separator: translate: -space/4xs 0).
import type { AnchorHTMLAttributes } from 'react'
import { cx } from '../cx'
import { focusRing } from '../Focus/focusRing'

export type BreadcrumbItemProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
  label: string
  /** State=Current: the page the user is on. */
  current?: boolean
}

// Long text: truncates on one line (Anatomy)
const truncate = 'min-w-0 overflow-x-clip text-ellipsis whitespace-nowrap'
const step = 'transition-[translate] duration-(--duration-micro) ease-micro'

export function BreadcrumbItem({ label, current, href, className, ...rest }: BreadcrumbItemProps) {
  if (current)
    return (
      <span aria-current="page" className={cx('inline-flex h-size-tap-min max-w-full min-w-0 items-center text-misc-14-100 text-ui-link-breadcrumb-current', className)}>
        <span className={truncate}>{label}</span>
      </span>
    )
  return (
    <a
      href={href}
      className={cx(
        'group inline-flex h-size-tap-min max-w-full min-w-0 items-center gap-2xs text-misc-14-100',
        'text-ui-link-breadcrumb-default hover:text-ui-link-breadcrumb-hover active:text-ui-link-breadcrumb-pressed transition-[color] duration-(--duration-micro) ease-micro',
        focusRing(),
        className,
      )}
      {...rest}
    >
      <span className={cx(truncate, step, 'group-active:translate-x-4xs')}>{label}</span>
      <span aria-hidden="true" className={cx('shrink-0', step, 'group-active:-translate-x-4xs')}>/</span>
    </a>
  )
}
