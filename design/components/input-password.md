<!-- design/components/input-password.md from GrebFig. Figma: Spec 14151:33594, Input/Password: set 14151:29787. Values are in theme.css. -->

# Input/Password

| **Anatomy** | **Details** |
|---|---|
| Component | Min width: 140px |
| InputLabel* | Keep short, 1–2 words |
| UserPassword* | Long text: one line, scrolls inside the field |
| ShowPassword* | - `Icon`: Sm<br>  - ⇄ `showPassword` (Show)<br>**Swaps to**: any `Icon/…` |
| Message | ⏻ `showMessage` |

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover | `micro` |
| **Hover → Focus**<br>On focus | `micro` |

#### Behavior

- Width: fills its container (`w-full`).
- Focus ring: around `InputContainer`, not the whole component.

#### Use

- *When to use: free text the user types, such as an email address or a postcode.*
- *When not to: a choice from a short list; use Selection.*
