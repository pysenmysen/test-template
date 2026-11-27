// Input/Select (design/components/input-select.md; Figma set Input/Select). Uses Input/Listbox and its parts.
// Inputs (foundations.md): a combobox (InputListbox/useCombobox) named by its visible label. Content: Placeholder
// while empty, else UserSelection (Flag, value, CountryCode); never both. Focus is the border on any focus; Open is
// the focused field with its list showing, which appears with `micro` (opacity). Fills its container.
import { useId, useState } from 'react'
import { cx } from '../cx'
import { fieldColor, fieldContainer, fieldRoot, labelText, messageText, truncate, valueText } from '../Field/field'
import { Flag } from '../Flag/Flag'
import { Icon } from '../Icon/Icon'
import type { IconName } from '../Icon/Icon'
import { InputListbox } from '../InputListbox/InputListbox'
import { useCombobox } from '../InputListbox/useCombobox'
import type { ListOption } from '../InputListbox/useCombobox'
import { InputListboxOption } from '../InputListboxOption/InputListboxOption'
import type { InputListboxSearchProps } from '../InputListboxSearch/InputListboxSearch'

export type InputSelectProps = {
  inputLabel: string
  options: ListOption[]
  /** The selected option's value: controlled with onValueChange, else the field keeps its own. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Placeholder: an example, shown only while nothing is selected. */
  placeholder: string
  /** CountryCode (⏻ showCountryCode): the selection's and the options' country code. */
  showCountryCode?: boolean
  /** Chevron (⇄ chevron, Xs): any Icon. */
  chevron: IconName
  message?: string
  error?: string
  disabled?: boolean
  required?: boolean
  /** Show DropDown (⏻ showDropDown): the list. Controlled with onShowDropDownChange, else the field keeps its own. */
  showDropDown?: boolean
  defaultShowDropDown?: boolean
  onShowDropDownChange?: (open: boolean) => void
  /** The list (Input/Listbox): its search bar (⏻ showSearchBar) and what it says when nothing matches. */
  listbox: { searchBar?: Omit<InputListboxSearchProps, 'value' | 'onChange'>; placeholder: string }
  className?: string
}

export function InputSelect({
  inputLabel, options, value: valueProp, defaultValue, onValueChange, placeholder, showCountryCode, chevron, message, error,
  disabled, required, showDropDown, defaultShowDropDown, onShowDropDownChange, listbox, className,
}: InputSelectProps) {
  const id = useId()
  const [own, setOwn] = useState(defaultValue)
  const value = valueProp ?? own
  const selected = options.find((o) => o.value === value)
  const cb = useCombobox<HTMLDivElement>({
    options,
    value,
    onPick: (v) => {
      if (valueProp === undefined) setOwn(v)
      onValueChange?.(v)
    },
    open: showDropDown,
    defaultOpen: defaultShowDropDown,
    onOpenChange: onShowDropDownChange,
    search: !!listbox.searchBar,
    disabled,
  })
  const state = disabled ? 'disabled' : error ? 'error' : 'default'
  const note = error ?? message

  return (
    <div className={cx(fieldRoot, 'isolate', className)} {...cb.rootProps}>
      <div className="relative z-2 flex flex-col">
        <div
          ref={cb.comboboxRef}
          tabIndex={disabled ? -1 : 0}
          aria-labelledby={`${id}-label`}
          aria-describedby={note ? `${id}-message` : undefined}
          aria-invalid={!!error || undefined}
          aria-required={required || undefined}
          aria-disabled={disabled || undefined}
          {...cb.comboboxProps}
          className={cx(fieldContainer({ state, focusable: true, open: cb.open, disabledFill: false }), disabled ? 'pointer-events-none' : 'cursor-pointer')}
        >
          <div className="flex min-w-0 flex-1 flex-col gap-3xs">
            <span id={`${id}-label`} className={cx(labelText, fieldColor('label', state, false))}>
              {inputLabel}
              {required && <span aria-hidden="true"> *</span>}
            </span>
            {selected ? (
              <span className={cx('flex min-w-0 items-center gap-3xs', valueText)}>
                <Flag src={selected.flag?.src} />
                <span className={cx(truncate, fieldColor('value', state))}>{selected.label}</span>
                {showCountryCode && selected.countryCode && <span className="shrink-0 text-input-option-detail-default">{selected.countryCode}</span>}
              </span>
            ) : (
              <span className={cx(truncate, valueText, 'text-input-placeholder-default')}>{placeholder}</span>
            )}
          </div>
          <span className={cx('flex shrink-0 items-center', fieldColor('value', state))}>
            <Icon name={chevron} size="xs" />
          </span>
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
                  countryCode={showCountryCode ? o.countryCode : undefined}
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
