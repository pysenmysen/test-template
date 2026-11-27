// Icons (foundations.md): the one component that places an icon. One SVG per glyph and size in src/assets/icons/,
// drawn in currentColor, so the parent's text colour sets it. Size is the icon-size mode (data-icon-size), whose
// --px-value is the size; the component that places an icon sets it.
import { cx } from '../cx'

const files = import.meta.glob<string>('../../assets/icons/*.svg', { query: '?raw', import: 'default', eager: true })
const svgs: Record<string, string> = {}
for (const [path, svg] of Object.entries(files)) svgs[path.split('/').pop()!.replace(/\.svg$/, '')] = svg

/** Figma's Icon/[Name], as the Spec writes it in a swap (⇄ leftIcon (Plus)). */
export type IconName =
  | 'Account' | 'AccountFilled' | 'ArrowDown' | 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'Back' | 'Basket'
  | 'Check' | 'ChevronDown' | 'ChevronLeft' | 'ChevronRight' | 'ChevronUp' | 'Cross' | 'Edit' | 'Filter' | 'Info'
  | 'Minus' | 'Navigation' | 'Play' | 'Plus' | 'Search' | 'Show' | 'ShowHide' | 'Sort' | 'Wishlist' | 'WishlistFilled'

export type IconSize = 'xs' | 'sm' | 'md'

type IconProps = { name: IconName; size: IconSize; className?: string }

export function Icon({ name, size, className }: IconProps) {
  const svg = svgs[`${name.toLowerCase()}-${size}`]
  // A glyph without this size is a hole in the export, not something to draw here
  if (!svg) console.warn(`Icon/${name} has no ${size} file in src/assets/icons/`)
  return (
    <span
      aria-hidden="true"
      data-icon-size={size}
      className={cx('inline-flex size-(--px-value) shrink-0 [&>svg]:size-full', className)}
      dangerouslySetInnerHTML={{ __html: svg ?? '' }}
    />
  )
}
