// Link/Primary (design/components/link-primary.md; Figma set Link/Primary).
// Links (foundations.md): an <a href>, always with a destination. A standalone link may be Disabled:
// aria-disabled="true" and no href. Hover takes `move`, Pressed `micro`.
import type { AnchorHTMLAttributes } from 'react'
import { cx } from '../cx'
import { focusRing } from '../Focus/focusRing'
import { Icon } from '../Icon/Icon'
import type { IconName } from '../Icon/Icon'

export type LinkPrimaryProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> & {
  label: string
  disabled?: boolean
} & (
  // LeftIcon, RightIcon: exactly one (Behavior)
  | { leftIcon: IconName; rightIcon?: never }
  | { rightIcon: IconName; leftIcon?: never }
)

export function LinkPrimary({ label, leftIcon, rightIcon, disabled, href, className, ...rest }: LinkPrimaryProps) {
  return (
    <a
      href={disabled ? undefined : href}
      aria-disabled={disabled || undefined}
      className={cx(
        'inline-flex items-center gap-sm py-sm text-misc-14-100',
        'transition-[color] duration-(--duration-move) ease-move active:duration-(--duration-micro) active:ease-micro',
        disabled ? 'text-ui-link-disabled' : 'text-ui-link-default hover:text-ui-link-hover active:text-ui-link-pressed',
        focusRing(),
        className,
      )}
      {...rest}
    >
      {leftIcon && <Icon name={leftIcon} size="xs" />}
      <span className="min-w-0">{label}</span>
      {rightIcon && <Icon name={rightIcon} size="xs" />}
    </a>
  )
}
