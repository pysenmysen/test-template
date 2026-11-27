// Tab/Item (design/components/tab-item.md; Figma set Tab/Item).
// Tabs (foundations.md): a tab (role="tab", aria-selected) without an href, a link with aria-current with one.
// Selected is a value of State, so it has no hover or press, only the focus ring; it can't be selected again and
// stays focusable. Hover takes `move`, Pressed `micro`, Pressed → Selected `move` (the underline appears).
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { cx } from '../cx'
import { focusRing } from '../Focus/focusRing'

type Common = { label: string; selected?: boolean; className?: string; ref?: (el: HTMLElement | null) => void }

export type TabItemProps =
  | (Common & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>)
  | (Common & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'>)

const classes = (selected?: boolean, className?: string) =>
  cx(
    'inline-flex shrink-0 items-center justify-center py-sm text-misc-14-100 transition-[color] duration-(--duration-move) ease-move',
    selected ? 'text-ui-link-selected' : 'text-ui-link-default hover:text-ui-link-hover active:text-ui-link-pressed active:duration-(--duration-micro) active:ease-micro',
    focusRing(),
    className,
  )

// The Selected stroke: inside, along the bottom, taking no space
const underline = (selected?: boolean) => (
  <span
    aria-hidden="true"
    className={cx('absolute inset-x-0 bottom-0 h-(--stroke-default) bg-ui-link-selected transition-opacity duration-(--duration-move) ease-move', selected ? 'opacity-100' : 'opacity-0')}
  />
)

export function TabItem(props: TabItemProps) {
  if (props.href !== undefined) {
    const { label, selected, className, ref, ...rest } = props
    return (
      <a ref={ref} aria-current={selected ? 'page' : undefined} className={classes(selected, className)} {...rest}>
        {label}
        {underline(selected)}
      </a>
    )
  }
  const { label, selected, className, onClick, ref, ...rest } = props
  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      aria-selected={!!selected}
      className={classes(selected, className)}
      onClick={selected ? undefined : onClick}
      {...rest}
    >
      {label}
      {underline(selected)}
    </button>
  )
}
