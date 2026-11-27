<!-- design/components/button-primary.md from GrebFig. Figma: Spec 14134:89250, Button/Primary/Md: set 14134:89161, Button/Primary/Sm: set 14134:89178. Values are in theme.css. -->

# Button/Primary

| **Anatomy** | **Details** |
|---|---|
| LeftIcon | - `Icon`<br>  - ⇄ `leftIcon` (Plus) |
| ButtonLabel* | Keep short, 1–2 words |
| RightIcon | - `Icon`<br>  - ⇄ `rightIcon` (Plus) |

**Sizes**:

- `Button/Primary/Md`: `Icon` Sm
- `Button/Primary/Sm`: `Icon` Xs

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover, `move` | LeftIcon, ButtonLabel, RightIcon: `translate: 0 -space/4xs` |
| **Hover → Pressed**<br>On press, `micro` | LeftIcon, ButtonLabel, RightIcon: `translate: 0 0` |

#### Behavior

- LeftIcon, RightIcon: exactly one.
- Width: hugs its content; fills its container when the page asks (`w-full`).

#### Use

- *When to use: the main action in a view, such as Shop now, Apply filters or Continue to checkout.*
- *When not to: to go to another page; use Link. More than one per view; use a secondary button for the rest.*
