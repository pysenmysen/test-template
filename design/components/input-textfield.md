<!-- design/components/input-textfield.md from GrebFig. Figma: Spec 14151:33351, Input/Textfield: set 14151:29856. Values are in theme.css. -->

# Input/Textfield

| **Anatomy** | **Details** |
|---|---|
| Component | Min width: 140px |
| InputLabel* | Keep short, 1–2 words |
| UserInput* | Long text: one line, scrolls inside the field |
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
