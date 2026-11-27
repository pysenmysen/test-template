// Accordion/Header/Md (design/components/accordion-header.md; Figma set Accordion/Header/Md).
// The row the user clicks to open or close an accordion: a <button> (Accordions: Accordion/Default gives it
// aria-expanded and aria-controls and puts it in a heading). Hover takes `micro` (the Icon steps left,
// translate: -space/xs 0), Pressed `move` (back to 0). Hugs its content; fills its container when the page asks.
import type { ButtonHTMLAttributes, ReactElement } from 'react'
import { cx } from '../cx'
import { focusRing } from '../Focus/focusRing'
import { Icon } from '../Icon/Icon'
import type { IconName } from '../Icon/Icon'

export type AccordionHeaderProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  headerLabel: string
  /** Icon (⇄ icon, Sm): an icon, or Accordion/Default's own Plus/Minus crossfade. */
  icon: IconName | ReactElement
}

export function AccordionHeader({ headerLabel, icon, className, type = 'button', ...rest }: AccordionHeaderProps) {
  return (
    <button
      type={type}
      className={cx(
        'group flex items-start gap-sm py-sm text-start text-misc-14-100-uc',
        'text-ui-link-default hover:text-ui-link-hover active:text-ui-link-pressed transition-[color] duration-(--duration-micro) ease-micro active:duration-(--duration-move) active:ease-move',
        focusRing(),
        className,
      )}
      {...rest}
    >
      <span className="min-w-0 flex-1">{headerLabel}</span>
      <span
        data-icon-size="sm"
        className="inline-flex shrink-0 transition-[translate] duration-(--duration-micro) ease-micro group-hover:-translate-x-xs group-active:translate-x-0 group-active:duration-(--duration-move) group-active:ease-move"
      >
        {typeof icon === 'string' ? <Icon name={icon} size="sm" /> : icon}
      </span>
    </button>
  )
}
