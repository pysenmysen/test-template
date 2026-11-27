// What Button/Primary, Button/Secondary and their Icon sets share (Buttons, foundations.md): a <button>, type="button"
// unless it submits; Disabled is the disabled attribute (no hover, press or focus, not reachable by keyboard).
// Hover takes `move`, Pressed `micro` (the Specs' States); every colour change animates with them.
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cx } from '../cx'
import { focusRing } from '../Focus/focusRing'
import { Icon } from '../Icon/Icon'
import type { IconName, IconSize } from '../Icon/Icon'

/** A colour role per state, as theme classes. */
export type ButtonColors = { fill: string; border: string; content: string }

export type ButtonSize = 'Md' | 'Sm'

type NativeButton = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

/** `Button/…/Md`: Icon Sm; `Button/…/Sm`: Icon Xs (the Specs' Sizes). */
export const iconSize: Record<ButtonSize, IconSize> = { Md: 'sm', Sm: 'xs' }

const base = cx(
  'group inline-flex shrink-0 items-center justify-center inset-ring-(length:--stroke-default) disabled:pointer-events-none',
  'transition-[color,background-color,box-shadow] duration-(--duration-move) ease-move active:duration-(--duration-micro) active:ease-micro',
  focusRing(),
)

// The label's and icons' lift on hover (Default → Hover: translate: 0 -space/4xs), back on press
const lift =
  'transition-[translate] duration-(--duration-move) ease-move group-hover:-translate-y-4xs group-active:translate-y-0 group-active:duration-(--duration-micro) group-active:ease-micro'

export function ButtonBase({ colors, className, type = 'button', children, ...rest }: NativeButton & { colors: ButtonColors; children: ReactNode }) {
  return (
    <button type={type} className={cx(base, colors.fill, colors.border, colors.content, className)} {...rest}>
      {children}
    </button>
  )
}

export type LabelButtonProps = NativeButton & {
  size?: ButtonSize
  buttonLabel: string
} & (
  // LeftIcon, RightIcon: exactly one (the Specs' Behavior)
  | { leftIcon: IconName; rightIcon?: never }
  | { rightIcon: IconName; leftIcon?: never }
)

const labelSize: Record<ButtonSize, string> = {
  Md: 'gap-sm p-md',
  Sm: 'gap-2xs px-xs py-2xs',
}
const textStyle: Record<ButtonSize, string> = { Md: 'text-misc-14-100-uc', Sm: 'text-misc-12-100-uc' }

/** Button/Primary and Button/Secondary: LeftIcon, ButtonLabel, RightIcon. */
export function LabelButton({ colors, size = 'Md', buttonLabel, leftIcon, rightIcon, className, ...rest }: LabelButtonProps & { colors: ButtonColors }) {
  const icon = (name: IconName) => <Icon name={name} size={iconSize[size]} className={lift} />
  return (
    <ButtonBase colors={colors} className={cx(labelSize[size], className)} {...rest}>
      {leftIcon && icon(leftIcon)}
      <span className={cx('min-w-0 text-start', textStyle[size], lift)}>{buttonLabel}</span>
      {rightIcon && icon(rightIcon)}
    </ButtonBase>
  )
}

export type IconButtonProps = NativeButton & {
  size?: ButtonSize
  /** The required Icon part (⇄ icon). */
  icon: IconName
  /** An icon-only button carries the accessible name (Buttons). */
  'aria-label': string
}

const iconPadding: Record<ButtonSize, string> = { Md: 'p-md', Sm: 'p-xs' }

/** Button/PrimaryIcon and Button/SecondaryIcon: the Icon alone. */
export function IconButton({ colors, size = 'Md', icon, className, ...rest }: IconButtonProps & { colors: ButtonColors }) {
  return (
    <ButtonBase colors={colors} className={cx(iconPadding[size], className)} {...rest}>
      <Icon name={icon} size={iconSize[size]} />
    </ButtonBase>
  )
}
