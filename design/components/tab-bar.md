<!-- design/components/tab-bar.md from GrebFig. Figma: Spec 14029:31870, Tab/Bar: set 13971:57433. Values are in theme.css. Uses: tab-item.md. -->

# Tab/Bar

| **Anatomy** | **Details** |
|---|---|
| TabContainer* | - ▣ `tabContainer`<br>- 2 to 4<br>**Preferred**: `Tab/Item` |

#### Behavior

- Width: fills its container (`w-full`).
- Overflow: when the bar is wider than its container, the bar scrolls horizontally; the selected tab stays in view; no visible scrollbar.
- Selection: one `Tab/Item` at a time is `Selected`; the rest are `Default`.
- Focus ring: around `Tab/Item`, not the whole component.
