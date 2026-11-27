// What Input/Textfield, Input/Password, Input/Select and Input/Phone share (Inputs, foundations.md): an InputContainer
// whose border is the state, a label and value inside it, a message under it. Hover and Focus take `micro` (the Specs'
// States). Focus is the border on any focus; Error keeps its look on hover and focus; the keyboard ring sits on top.
// The root is `group/field`, so the label, value and message follow the field's hover and focus.
import { cx } from '../cx'
import { fieldFocusRing, fieldSelfFocusRing } from '../Focus/focusRing'

export type FieldState = 'default' | 'error' | 'disabled'

export const fieldRoot = 'group/field relative flex w-full flex-col'

const shared = 'relative flex items-end gap-xs rounded-xs px-sm py-xs inset-ring-(length:--stroke-default) transition-[background-color,box-shadow] duration-(--duration-micro) ease-micro'

type ContainerOptions = {
  state: FieldState
  /** The container is the focusable element (a select's combobox), not a box around a text input. */
  focusable?: boolean
  /** Open: the focused field with its list showing. */
  open?: boolean
  /** Disabled keeps the default fill (Input/Select) instead of input/fill/disabled. */
  disabledFill?: boolean
}

export function fieldContainer({ state, focusable, open, disabledFill = true }: ContainerOptions) {
  // Focus on any focus; focus-visible as well, so the preview's Focus (data-preview="focus") draws it
  const focus = focusable
    ? 'focus:bg-input-fill-focus focus:inset-ring-input-border-focus focus-visible:bg-input-fill-focus focus-visible:inset-ring-input-border-focus'
    : 'has-focus:bg-input-fill-focus has-focus:inset-ring-input-border-focus has-focus-visible:bg-input-fill-focus has-focus-visible:inset-ring-input-border-focus'
  return cx(
    shared,
    focusable ? fieldSelfFocusRing : fieldFocusRing,
    state === 'disabled'
      ? cx(disabledFill ? 'bg-input-fill-disabled' : 'bg-input-fill-default', 'inset-ring-input-border-disabled')
      : state === 'error'
        ? 'bg-input-fill-error inset-ring-input-border-error'
        : open
          ? 'bg-input-fill-focus inset-ring-input-border-focus'
          : cx('bg-input-fill-default inset-ring-input-border-default hover:bg-input-fill-hover hover:inset-ring-input-border-hover', focus),
  )
}

const live = (role: 'label' | 'value' | 'message') =>
  ({
    label: 'text-input-label-default group-hover/field:text-input-label-hover group-has-focus/field:text-input-label-focus group-has-focus-visible/field:text-input-label-focus',
    value: 'text-input-value-default group-hover/field:text-input-value-hover group-has-focus/field:text-input-value-focus group-has-focus-visible/field:text-input-value-focus',
    message: 'text-input-message-default group-hover/field:text-input-message-hover group-has-focus/field:text-input-message-focus group-has-focus-visible/field:text-input-message-focus',
  })[role]

const errorColor = { label: 'text-input-label-error', value: 'text-input-value-error', message: 'text-input-message-error' }
const disabledColor = { label: 'text-input-label-disabled', value: 'text-input-value-disabled', message: 'text-input-message-disabled' }

/** A part's colour in a state. `tint: false` keeps the default colour in Error (Input/Select's label). */
export function fieldColor(role: 'label' | 'value' | 'message', state: FieldState, tint = true) {
  if (state === 'disabled') return disabledColor[role]
  if (state === 'error' && tint) return errorColor[role]
  return live(role)
}

export const labelText = 'text-misc-12-100'
export const valueText = 'text-misc-inputswitch'
export const messageText = 'px-sm py-xs text-secondary-12-120'
export const truncate = 'min-w-0 overflow-x-clip text-ellipsis whitespace-nowrap'

/** The native input inside a field: one line, a long value scrolls inside it (Inputs). */
export const inputReset = 'w-full min-w-0 bg-transparent p-0 outline-none'
