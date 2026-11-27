<!-- design/components.md from GrebFig (specs.json has the version and date). Values are in theme.css; each Spec names them. -->

# Accordion/Default

| **Anatomy** | **Details** |
|---|---|
| AccordionSlot* | - ▣ `accordionSlot`<br>- 2 to 12 |
| Open | ⏻ `open`, `aria-expanded` |
| Header* | - ⇄ `header` (Md)<br>- `Accordion/Header/Md` |

| **States** | **Animates** |
|---|---|
| **Open: False → True**<br>On click, `move` | `Icon/Plus` → `Icon/Minus`, crossfade |
| **Open: True → False**<br>On click, `move` | `Icon/Minus` → `Icon/Plus`, crossfade |

#### Behavior

- Width: fills its container (`w-full`).

#### Use

- *When to use: the main action in a view, such as Shop now, Apply filters or Continue to checkout.*
- *When not to: to go to another page; use Link. More than one per view; use a secondary button for the rest.*

---

# Accordion/Header/Md

| **Anatomy** | **Details** |
|---|---|
| HeaderLabel* | Keep short, 2–3 words |
| Icon* | - `Icon`: Sm<br>  - ⇄ `icon` (Plus) |

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover, `micro` | Icon: `translate: -space/xs 0` |
| **Hover → Pressed**<br>On press, `move` | Icon: `translate: 0 0` |

#### Behavior

- Width: hugs its content; fills its container when the page asks (`w-full`).

#### Use

- *When to use: the main action in a view, such as Shop now, Apply filters or Continue to checkout.*
- *When not to: to go to another page; use Link. More than one per view; use a secondary button for the rest.*

---

# Breadcrumb/Item

| **Anatomy** | **Details** |
|---|---|
| Label* | Long text: truncates on one line |
| Separator | – |

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover | `micro` |
| **Hover → Pressed**<br>On press, `micro` | - Label: `translate: space/4xs 0`<br>- Separator: `translate: -space/4xs 0` |

#### Behavior

- Type: `Links`.

#### Use

- *When to use: the main action in a view, such as Shop now, Apply filters or Continue to checkout.*
- *When not to: to go to another page; use Link. More than one per view; use a secondary button for the rest.*

---

# Breadcrumb/Trail

| **Anatomy** | **Details** |
|---|---|
| TrailContainer | - ⏻ `showTrailContainer`<br>- ▣ `trailContainer`<br>- 1 to 4<br>**Preferred**: `Breadcrumb/Item` |
| Active* | `Breadcrumb/Item` |

#### Behavior

- Type: `Links`.
- Width: fills its container (`w-full`).
- Overflow: when the trail is wider than its container, the active crumb truncates with an ellipsis.

---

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

---

# Button/PrimaryIcon

| **Anatomy** | **Details** |
|---|---|
| Icon* | - `Icon`<br>  - ⇄ `icon` (Plus) |

**Sizes**:

- `Button/PrimaryIcon/Md`: `Icon` Sm
- `Button/PrimaryIcon/Sm`: `Icon` Xs

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover | `move` |
| **Hover → Pressed**<br>On press | `micro` |

#### Use

- *When to use: the main action in a view, such as Shop now, Apply filters or Continue to checkout.*
- *When not to: to go to another page; use Link. More than one per view; use a secondary button for the rest.*

---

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

---

# Button/SecondaryIcon

| **Anatomy** | **Details** |
|---|---|
| Icon* | - `Icon`<br>  - ⇄ `icon` (Plus) |

**Sizes**:

- `Button/SecondaryIcon/Md`: `Icon` Sm
- `Button/SecondaryIcon/Sm`: `Icon` Xs

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover | `move` |
| **Hover → Pressed**<br>On press | `micro` |

#### Use

- *When to use: the main action in a view, such as Shop now, Apply filters or Continue to checkout.*
- *When not to: to go to another page; use Link. More than one per view; use a secondary button for the rest.*

---

# Link/Primary

| **Anatomy** | **Details** |
|---|---|
| LeftIcon | - `Icon`: Xs<br>  - ⇄ `leftIcon` (Plus) |
| Label* | – |
| RightIcon | - `Icon`: Xs<br>  - ⇄ `rightIcon` (Plus) |

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover | `move` |
| **Hover → Pressed**<br>On press | `micro` |

#### Behavior

- LeftIcon, RightIcon: exactly one.

#### Use

- *When to use: to go to another page, such as Size guide or Delivery info.*
- *When not to: for an action on the page; use Button.*

---

# Tab/Bar

| **Anatomy** | **Details** |
|---|---|
| TabContainer* | - ▣ `tabContainer`<br>- 2 to 4<br>**Preferred**: `Tab/Item` |

#### Behavior

- Width: fills its container (`w-full`).
- Overflow: when the bar is wider than its container, the bar scrolls horizontally; the selected tab stays in view; no visible scrollbar.
- Selection: one `Tab/Item` at a time is `Selected`; the rest are `Default`.
- Focus ring: around `Tab/Item`, not the whole component.

---

# Tab/Item

| **Anatomy** | **Details** |
|---|---|
| Label* | – |

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover | `move` |
| **Hover → Pressed**<br>On press | `micro` |
| **Pressed → Selected**<br>On click | `move` |

#### Use

- *When to use: the main action in a view, such as Shop now, Apply filters or Continue to checkout.*
- *When not to: to go to another page; use Link. More than one per view; use a secondary button for the rest.*

---

# Input/Listbox

| **Anatomy, Content=Options** | **Details** |
|---|---|
| Options* | - ▣ `options`<br>- At least 2 |
| SearchBar | - ⏻ `showSearchBar`<br>- `Input/Listbox/Search` |
| ScrollBar | Styling, not a part: every element that scrolls has the file’s scroll bar (theme.css); it shows when the content overflows |

| **Anatomy, Content=Empty** | **Details** |
|---|---|
| SearchBar | - ⏻ `showSearchBar`<br>- `Input/Listbox/Search` |
| Placeholder* | – |

---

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

---

# Input/Listbox/Search

| **Anatomy** | **Details** |
|---|---|
| Search* | - `Icon`: Sm<br>  - ⇄ `search` (Search)<br>**Swaps to**: any `Icon/…` |
| Placeholder* | Long text: truncates on one line |

| **States** | **Animates** |
|---|---|
| **Default → Hover**<br>On hover, `micro` | – |
| **Hover → Focus**<br>On focus, `micro` | - Input › Placeholder: `translate: 28px 0`<br>- Input › Value: appears, `opacity`<br>- Input › Placeholder: text, no transition |

#### Behavior

- Width: fills its container (`w-full`).

---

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

---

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

---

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

---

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
