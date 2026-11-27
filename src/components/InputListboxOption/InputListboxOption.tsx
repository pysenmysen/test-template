// Input/Listbox/Option (design/components/input-listbox-option.md; Figma set Input/Listbox/Option).
// Inputs (foundations.md): a listbox option (role="option"). States: Hover, Selected (aria-selected), Disabled; a
// selected option shows no hover and picking it again does nothing. The active option (moved to with the arrow
// keys, aria-activedescendant on the field) has no focus ring of its own: it shows the Hover look. Hover takes
// `micro`; on Selected the Check appears (opacity, `micro`). Fills its container.
import type { HTMLAttributes } from 'react'
import { cx } from '../cx'
import { Flag } from '../Flag/Flag'
import { Icon } from '../Icon/Icon'

export type InputListboxOptionProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  selectValue: string
  /** CountryCode (⏻ showCountryCode). */
  countryCode?: string
  /** Flag (⏻ showFlag, Elements/Flag): the flag image, or the placeholder without a src. */
  flag?: { src?: string }
  selected?: boolean
  disabled?: boolean
  /** The keyboard's active option. */
  active?: boolean
}

export function InputListboxOption({ selectValue, countryCode, flag, selected, disabled, active, className, ...rest }: InputListboxOptionProps) {
  return (
    <div
      role="option"
      aria-selected={!!selected}
      aria-disabled={disabled || undefined}
      className={cx(
        'flex w-full cursor-pointer items-center gap-xs px-sm py-xs text-misc-14-100 transition-[background-color] duration-(--duration-micro) ease-micro',
        disabled
          ? 'pointer-events-none bg-input-option-fill-disabled'
          : selected
            ? 'bg-input-option-fill-active'
            : active
              ? 'bg-input-option-fill-hover'
              : 'bg-input-option-fill-default hover:bg-input-option-fill-hover',
        className,
      )}
      {...rest}
    >
      {flag && <Flag src={flag.src} />}
      <span className="flex min-w-0 flex-1 items-center gap-3xs">
        <span className={cx('min-w-0 overflow-x-clip text-ellipsis whitespace-nowrap', disabled ? 'text-input-option-label-disabled' : 'text-input-option-label-default')}>
          {selectValue}
        </span>
        {countryCode && <span className="shrink-0 text-input-option-detail-default">{countryCode}</span>}
        <Icon
          name="Check"
          size="xs"
          className={cx('text-input-check-default transition-opacity duration-(--duration-micro) ease-micro', selected ? 'opacity-100' : 'opacity-0')}
        />
      </span>
    </div>
  )
}
