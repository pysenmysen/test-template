<!-- design/components/accordion-header.md from GrebFig. Figma: Spec 13971:57692, Accordion/Header/Md: set 13971:57778. Values are in theme.css. -->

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
