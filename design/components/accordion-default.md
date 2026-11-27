<!-- design/components/accordion-default.md from GrebFig. Figma: Spec 14048:37815, Accordion/Default: set 14048:37725. Values are in theme.css. Uses: accordion-header.md, link-primary.md. -->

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
