// Input/Password (design/components/input-password.md; Figma set Input/Password).
// A text field (Inputs) whose value is hidden, with a show/hide button (aria-pressed). Revealed is controlled with
// revealed + onRevealedChange, else the field keeps its own. Min width 140px; fills its container.
import { useId, useRef, useState } from 'react'
import type { InputHTMLAttributes } from 'react'
import { cx } from '../cx'
import { fieldColor, fieldContainer, fieldRoot, inputReset, labelText, messageText, valueText } from '../Field/field'
import { focusRing } from '../Focus/focusRing'
import { Icon } from '../Icon/Icon'
import type { IconName } from '../Icon/Icon'

export type InputPasswordProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'children' | 'type'> & {
  inputLabel: string
  /** ShowPassword (⇄ showPassword, Sm): any Icon. */
  showPassword: IconName
  /** The show/hide button's accessible name. */
  showPasswordLabel: string
  message?: string
  error?: string
  revealed?: boolean
  defaultRevealed?: boolean
  onRevealedChange?: (revealed: boolean) => void
}

export function InputPassword({
  inputLabel, showPassword, showPasswordLabel, message, error, disabled, required, revealed: revealedProp, defaultRevealed = false,
  onRevealedChange, id: idProp, className, ...rest
}: InputPasswordProps) {
  const autoId = useId()
  const id = idProp ?? autoId
  const input = useRef<HTMLInputElement>(null)
  const [own, setOwn] = useState(defaultRevealed)
  const revealed = revealedProp ?? own
  const toggle = () => {
    if (revealedProp === undefined) setOwn(!revealed)
    onRevealedChange?.(!revealed)
  }
  const state = disabled ? 'disabled' : error ? 'error' : 'default'
  const note = error ?? message
  return (
    <div className={cx(fieldRoot, 'min-w-(--width-input-min)', className)}>
      <div className={cx(fieldContainer({ state }), 'cursor-text')} onClick={() => input.current?.focus()}>
        <div className="flex min-w-0 flex-1 flex-col gap-3xs">
          <label htmlFor={id} className={cx(labelText, fieldColor('label', state))}>
            {inputLabel}
            {required && <span aria-hidden="true"> *</span>}
          </label>
          <div className="relative flex items-center pr-xl">
            <input
              ref={input}
              id={id}
              type={revealed ? 'text' : 'password'}
              autoComplete="current-password"
              disabled={disabled}
              required={required}
              aria-required={required || undefined}
              aria-invalid={!!error || undefined}
              aria-describedby={note ? `${id}-message` : undefined}
              className={cx(inputReset, valueText, fieldColor('value', state))}
              {...rest}
            />
            <button
              type="button"
              aria-label={showPasswordLabel}
              aria-pressed={revealed}
              disabled={disabled}
              onClick={(e) => {
                e.stopPropagation()
                toggle()
              }}
              className={cx(
                // At least size/tap/min to tap; reaches into the field's bottom padding so the icon sits on the value's line
                'absolute right-0 bottom-0 flex size-size-tap-min translate-y-xs items-end justify-end pb-xs',
                fieldColor('value', state),
                focusRing(),
              )}
            >
              <Icon name={showPassword} size="sm" />
            </button>
          </div>
        </div>
      </div>
      {note && (
        <p id={`${id}-message`} className={cx(messageText, fieldColor('message', state))}>
          {note}
        </p>
      )}
    </div>
  )
}
