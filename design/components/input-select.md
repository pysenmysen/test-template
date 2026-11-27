<!-- design/components/input-select.md from GrebFig. Figma: Spec 14151:35097, Input/Select: set 14151:32999. Values are in theme.css. Uses: input-listbox.md, input-listbox-search.md, input-listbox-option.md. -->

# Input/Select

| **Anatomy** | **Details** |
|---|---|
| Show DropDown | ⏻ `showDropDown` |
| InputLabel* | Keep short, 1–2 words |
| Flag* | `Elements/Flag` |
| UserSelection* | Long text: truncates on one line |
| CountryCode | ⏻ `showCountryCode` |
| Placeholder* | Long text: truncates on one line |
| Chevron* | - `Icon`: Xs<br>  - ⇄ `chevron` (ChevronDown)<br>**Swaps to**: any `Icon/…` |
| Message | ⏻ `showMessage` |

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover | `micro` |
| **Hover → Focus**<br>On focus, `micro` | SelectContainer › ListboxContainer: appears, `opacity` |

#### Behavior

- Width: fills its container (`w-full`).
- Content: `Placeholder` while empty, else `UserSelection`; never both. The sets show both for styling.
- Focus ring: around `InputContainer`, not the whole component.

#### Use

- *When to use: one choice from a list too long for radio buttons, such as a country.*
- *When not to: free text; use a text field. Up to five choices; use radio buttons.*
