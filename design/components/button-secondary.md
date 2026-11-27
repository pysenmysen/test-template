<!-- design/components/button-secondary.md from GrebFig. Figma: Spec 14029:30269, Button/Secondary/Md: set 14029:29470, Button/Secondary/Sm: set 14029:29487. Values are in theme.css. -->

# Button/Secondary

| **Anatomy** | **Details** |
|---|---|
| LeftIcon | - `Icon`<br>  - ⇄ `leftIcon` (Plus) |
| ButtonLabel* | Keep short, 1–2 words |
| RightIcon | - `Icon`<br>  - ⇄ `rightIcon` (Plus) |

**Sizes**:

- `Button/Secondary/Md`: `Icon` Sm
- `Button/Secondary/Sm`: `Icon` Xs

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
