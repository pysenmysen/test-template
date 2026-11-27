// Focus (foundations.md): the ring is an ::after at inset -[offset] with a border of the ring width, on top of the
// component, taking no space. Keyboard focus only (:focus-visible). Not an outline: it takes radius/focus.

const ring =
  'after:pointer-events-none after:absolute after:-inset-(--focus-ring-offset) after:border-(length:--focus-ring-width) after:border-ui-focus after:opacity-0'

/** On the focusable element itself (a button, a link, a tab). `rounded` is the component's own radius, else radius/focus. */
export const focusRing = (rounded = 'after:rounded-focus') => `relative outline-none ${ring} ${rounded} focus-visible:after:opacity-100`

/** On a field's InputContainer, around a text input inside it: a text field matches :focus-visible on a click too,
 *  so its ring also needs keyboard focus (data-input="keyboard" on <html>, src/components/Focus/inputModality.ts). */
export const fieldFocusRing = `${ring} after:rounded-xs keyboard:has-focus-visible:after:opacity-100`

/** On a field's InputContainer that is itself the focusable element (a select's combobox): the same keyboard rule,
 *  so a field's Focus (its border) and Focus visible (the ring) stay apart. */
export const fieldSelfFocusRing = `relative outline-none ${ring} after:rounded-xs keyboard:focus-visible:after:opacity-100`
