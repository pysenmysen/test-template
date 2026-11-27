<!-- design/components/input-listbox-search.md from GrebFig. Figma: Spec 14151:36352, Input/Listbox/Search: set 14151:33202. Values are in theme.css. -->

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
