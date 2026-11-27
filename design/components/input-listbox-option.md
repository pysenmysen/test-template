<!-- design/components/input-listbox-option.md from GrebFig. Figma: Spec 14151:36237, Input/Listbox/Option: set 14151:33174. Values are in theme.css. -->

# Input/Listbox/Option

| **Anatomy** | **Details** |
|---|---|
| Flag | - ⏻ `showFlag`<br>- `Elements/Flag` |
| SelectValue* | Long text: truncates on one line |
| CountryCode | ⏻ `showCountryCode` |

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover | `micro` |
| **Hover → Selected**<br>On click, `micro` | Content › Check: appears, `opacity` |

#### Behavior

- Width: fills its container (`w-full`).
