<!-- design/components/breadcrumb-item.md from GrebFig. Figma: Spec 14029:31589, Breadcrumb/Item: set 14029:31254. Values are in theme.css. -->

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
