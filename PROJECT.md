# Project

This project's own notes. The generic rules are in AGENTS.md; a starter update replaces
AGENTS.md, preview/ and scripts/, never this file.

- Client:
- Figma file:
- Preview: https://grebban.github.io/[repo]/stylesheet/

## Decisions

- Shared pieces live in their own folders: `Button/` (Buttons type: Primary, Secondary and the Icon sets),
  `Field/field.ts` (Inputs type: container, label, value, message), `Focus/focusRing.ts`, `Icon/`, `Flag/`
  (Elements/Flag, which has no Spec of its own) and `InputListbox/useCombobox.ts` (the combobox behind Input/Select
  and Input/Phone).
- Durations are written `duration-(--duration-move)`, as Foundations › Motion says: this Tailwind's `duration-*`
  doesn't read `--duration-*`.
- Input/Select and Input/Phone name their list's open state `showDropDown` (+ `onShowDropDownChange`), the Spec's
  prop name, instead of Code's generic `open`.
- A field's `error` is the error text; it replaces `message` and sets `aria-invalid` (Inputs).
- Input/Password takes `showPasswordLabel`, the show/hide button's accessible name (Buttons: an icon-only button
  sets `aria-label`). Icon-only buttons take `aria-label` for the same reason.
- Input/Listbox/Option takes `active`: the option the arrow keys are on (aria-activedescendant). It shows the Hover
  look, since Inputs gives it no focus ring and no state of its own.
- A select's container is itself the combobox, so its keyboard ring uses the same `data-input="keyboard"` rule as a
  text field; Input/Phone's country button has no ring of its own: the ring is around InputContainer (the Spec's
  "Focus ring" line).

## Open questions

What a Spec leaves missing, unclear or contradictory, quoting its line, for the designer.

- **Input/Listbox**: the options' Content has `max-h: 232px` (Content=Empty: `max-h: 320px`), not a variable. Code
  uses `space/12xl` (160px) for now, so about five options show instead of eight. Sent as `c-20261127-1` in
  `design/changes.json`. A `size/listbox/max-height` variable would fix it.
- **Input/Listbox/Search**: "Input › Placeholder: `translate: 28px 0`" and "Input › Value: appears" describe a typed
  value with a greyed completion (`Swe` + `den`, an AutoCorrect text in Figma). 28px isn't a variable and the
  completion isn't in the Anatomy. Code uses the native input: the placeholder hides as the user types, no
  completion.
- **Input/Phone**: UserInput is 14px in Figma (no text style), where every other field's value is Misc/InputSwitch.
  Code uses Misc/InputSwitch (16px on mobile, so iOS doesn't zoom: Typography). The Prefix's chevron has no
  Anatomy row or prop; code always shows ChevronDown.
- **Input/Password**: the showcase has a "Revealed" variant, but the Spec has one icon, "ShowPassword* … ⇄
  `showPassword` (Show)". Should revealed swap to Icon/ShowHide? Code keeps Show and sets `aria-pressed`.
- **Input/Select**: Disabled keeps `input/fill/default` and Error keeps the label at `input/label/default`, unlike
  Input/Textfield and Input/Phone (`input/fill/disabled`, `input/label/error`). Code follows each set. Intended?
- **Button/PrimaryIcon, Button/SecondaryIcon**: the icon's colour isn't bound in the sets. Code uses the label
  buttons' `button/…/content/…` roles.
- **Use lines**: accordion-default, accordion-header, breadcrumb-item and tab-item all have Button/Primary's Use text
  ("the main action in a view, such as Shop now…").
- **Fixed heights**: InputLabel `h: 12px` (Select: `10px`), UserSelection `h: 14px`, NoResults `h: 42px` aren't
  variables. Code lets the text style set the height.
