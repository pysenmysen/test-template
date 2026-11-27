// Input/Phone (design/components/input-phone.md; Figma set Input/Phone). Uses Input/Listbox and its parts.
// Inputs (foundations.md): a country select (a combobox: Flag, country code, chevron) and a type="tel" field, both
// named by the one label. The number is one line and scrolls inside the field. Focus is the border on any focus;
// the country list appears with `micro` (opacity). Fills its container.
import { useId, useRef, useState } from 'react'
import type { InputHTMLAttributes } from 'react'
import { cx } from '../cx'
import { fieldColor, fieldContainer, fieldRoot, inputReset, labelText, messageText, valueText } from '../Field/field'
import { Flag } from '../Flag/Flag'
import { Icon } from '../Icon/Icon'
import { InputListbox } from '../InputListbox/InputListbox'
import { useCombobox } from '../InputListbox/useCombobox'
import type { ListOption } from '../InputListbox/useCombobox'
import { InputListboxOption } from '../InputListboxOption/InputListboxOption'
import type { InputListboxSearchProps } from '../InputListboxSearch/InputListboxSearch'

export type InputPhoneProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'children' | 'type'> & {
  inputLabel: string
  /** The countries: each with its countryCode (+44) and flag. */
  countries: ListOption[]
  /** The selected country's value: controlled with onCountryChange, else the field keeps its own. */
  country?: string
  defaultCountry?: string
  onCountryChange?: (value: string) => void
  message?: string
  error?: string
  /** Show DropDown (⏻ showDropDown): the country list. Controlled with onShowDropDownChange, else the field keeps its own. */
  showDropDown?: boolean
  defaultShowDropDown?: boolean
  onShowDropDownChange?: (open: boolean) => void
  /** The list (Input/Listbox): its search bar (⏻ showSearchBar) and what it says when nothing matches. */
  listbox: { searchBar?: Omit<InputListboxSearchProps, 'value' | 'onChange'>; placeholder: string }
}

export function InputPhone({
  inputLabel, countries, country: countryProp, defaultCountry, onCountryChange, message, error, disabled, required,
  showDropDown, defaultShowDropDown, onShowDropDownChange, listbox, id: idProp, className, ...rest
}: InputPhoneProps) {
  const autoId = useId()
  const id = idProp ?? autoId
  const input = useRef<HTMLInputElement>(null)
  const [own, setOwn] = useState(defaultCountry ?? countries[0]?.value)
  const value = countryProp ?? own
  const selected = countries.find((o) => o.value === value)
  const cb = useCombobox<HTMLButtonElement>({
    options: countries,
    value,
    onPick: (v) => {
      if (countryProp === undefined) setOwn(v)
      onCountryChange?.(v)
    },
    open: showDropDown,
    defaultOpen: defaultShowDropDown,
    onOpenChange: onShowDropDownChange,
    search: !!listbox.searchBar,
    disabled,
  })
  const state = disabled ? 'disabled' : error ? 'error' : 'default'
  const note = error ?? message
  // The flag's stroke follows the field's border
  const flagStroke = {
    default: 'after:inset-ring-input-border-default group-hover/field:after:inset-ring-input-border-hover group-has-focus/field:after:inset-ring-input-border-focus',
    error: 'after:inset-ring-input-border-error',
    disabled: 'after:inset-ring-input-border-disabled',
  }[state]

  return (
    <div className={cx(fieldRoot, 'isolate', className)} {...cb.rootProps}>
      <div className="relative z-2 flex flex-col">
        <div className={cx(fieldContainer({ state, open: cb.open }), 'cursor-text')} onClick={() => input.current?.focus()}>
          <div className="flex min-w-0 flex-1 flex-col gap-3xs">
            <label id={`${id}-label`} htmlFor={id} className={cx(labelText, fieldColor('label', state))}>
              {inputLabel}
              {required && <span aria-hidden="true"> *</span>}
            </label>
            <div className={cx('flex min-w-0 items-center gap-xs', valueText)}>
              <button
                ref={cb.comboboxRef}
                type="button"
                disabled={disabled}
                aria-labelledby={`${id}-label ${id}-code`}
                {...cb.comboboxProps}
                onClick={(e) => {
                  e.stopPropagation()
                  cb.comboboxProps.onClick()
                }}
                className={cx('flex shrink-0 items-center gap-3xs outline-none', fieldColor('value', state))}
              >
                <Flag src={selected?.flag?.src} stroke={flagStroke} />
                <span id={`${id}-code`}>{selected?.countryCode}</span>
                <Icon name="ChevronDown" size="xs" />
              </button>
              <input
                ref={input}
                id={id}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                disabled={disabled}
                required={required}
                aria-required={required || undefined}
                aria-invalid={!!error || undefined}
                aria-describedby={note ? `${id}-message` : undefined}
                className={cx(inputReset, 'flex-1', fieldColor('value', state))}
                {...rest}
              />
            </div>
          </div>
        </div>
        <div className="relative">
          <div
            inert={!cb.open}
            className={cx(
              'absolute inset-x-0 top-0 duration-(--duration-micro) ease-micro',
              // Visible at once on opening (so focus can move into the search bar), hidden only once closing ends
              cb.open ? 'visible opacity-100 transition-opacity' : 'invisible opacity-0 transition-[opacity,visibility]',
            )}
          >
            <InputListbox
              id={cb.listId}
              aria-labelledby={`${id}-label`}
              placeholder={listbox.placeholder}
              searchBar={listbox.searchBar && { ...listbox.searchBar, ...cb.searchProps }}
              options={cb.shown.map((o, i) => (
                <InputListboxOption
                  key={o.value}
                  id={cb.optionId(i)}
                  selectValue={o.label}
                  countryCode={o.countryCode}
                  flag={o.flag ?? {}}
                  selected={o.value === value}
                  disabled={o.disabled}
                  active={i === cb.active}
                  onMouseDown={(e) => e.preventDefault()}
                  onMouseEnter={() => cb.setActive(i)}
                  onClick={() => cb.pick(i)}
                />
              ))}
            />
          </div>
        </div>
      </div>
      {note && (
        <p id={`${id}-message`} className={cx(messageText, 'z-1', fieldColor('message', state))}>
          {note}
        </p>
      )}
    </div>
  )
}
