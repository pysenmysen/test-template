// Input/Textfield (design/components/input-textfield.md; Figma set Input/Textfield).
// Inputs (foundations.md): a visible <label for>; required adds * and aria-required; the message is aria-describedby;
// an error replaces it and sets aria-invalid. The value is content: empty or filled, the same component. A long
// value scrolls inside the field on one line. Min width 140px (input/width/min); fills its container.
import { useId, useRef } from 'react'
import type { InputHTMLAttributes } from 'react'
import { cx } from '../cx'
import { fieldColor, fieldContainer, fieldRoot, inputReset, labelText, messageText, valueText } from '../Field/field'

export type InputTextfieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'children'> & {
  inputLabel: string
  /** Message (⏻ showMessage). */
  message?: string
  /** State=Error: the error, which replaces the message. Set after the field loses focus or on submit. */
  error?: string
}

export function InputTextfield({ inputLabel, message, error, disabled, required, id: idProp, className, ...rest }: InputTextfieldProps) {
  const autoId = useId()
  const id = idProp ?? autoId
  const input = useRef<HTMLInputElement>(null)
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
          <input
            ref={input}
            id={id}
            disabled={disabled}
            required={required}
            aria-required={required || undefined}
            aria-invalid={!!error || undefined}
            aria-describedby={note ? `${id}-message` : undefined}
            className={cx(inputReset, valueText, fieldColor('value', state))}
            {...rest}
          />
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
