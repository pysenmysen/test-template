<!-- design/components/breadcrumb-trail.md from GrebFig. Figma: Spec 14029:31506, Breadcrumb/Trail: set 14029:31245. Values are in theme.css. Uses: breadcrumb-item.md. -->

# Breadcrumb/Trail

| **Anatomy** | **Details** |
|---|---|
| TrailContainer | - ⏻ `showTrailContainer`<br>- ▣ `trailContainer`<br>- 1 to 4<br>**Preferred**: `Breadcrumb/Item` |
| Active* | `Breadcrumb/Item` |

#### Behavior

- Type: `Links`.
- Width: fills its container (`w-full`).
- Overflow: when the trail is wider than its container, the active crumb truncates with an ellipsis.
