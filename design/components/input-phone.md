<!-- design/components/input-phone.md from GrebFig. Figma: Spec 14151:33951, Input/Phone: set 14151:32908. Values are in theme.css. Uses: input-listbox.md, input-listbox-search.md, input-listbox-option.md. -->

# Input/Phone

| **Anatomy** | **Details** |
|---|---|
| Show DropDown | ⏻ `showDropDown` |
| InputLabel* | Keep short, 1–2 words |
| UserInput* | Long text: one line, scrolls inside the field |
| Message | ⏻ `showMessage` |

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover | `micro` |
| **Hover → Focus**<br>On focus, `micro` | SelectContainer › ListboxContainer: appears, `opacity` |

#### Behavior

- Width: fills its container (`w-full`).
- Focus ring: around `InputContainer`, not the whole component.

#### Use

- *When to use: one choice from a list too long for radio buttons, such as a country.*
- *When not to: free text; use a text field. Up to five choices; use radio buttons.*
