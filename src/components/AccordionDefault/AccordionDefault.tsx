// Accordion/Default (design/components/accordion-default.md; Figma set Accordion/Default). Uses Accordion/Header/Md.
// Accordions (foundations.md): the header is a <button aria-expanded aria-controls> inside a heading (headingLevel,
// 2–6, default 3); the panel is role="region", aria-labelledby the header. Up / Down move between the headers of
// accordions stacked in one container, Home / End jump. Closed content is inert, and hidden once closing ends.
// Open is controlled with open + onOpenChange, else the accordion keeps its own. Opening animates height with `move`
// (grid-rows-0fr → grid-rows-1fr); the icon crossfades Plus ↔ Minus with it. Fills its container.
import { useId, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { cx } from '../cx'
import { AccordionHeader } from '../AccordionHeader/AccordionHeader'
import { Icon } from '../Icon/Icon'

export type AccordionDefaultProps = {
  /** Header (⇄ header, Md): Accordion/Header/Md's props. */
  header: { headerLabel: string }
  /** AccordionSlot (▣ accordionSlot): 2 to 12 items. */
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  headingLevel?: 2 | 3 | 4 | 5 | 6
  className?: string
}

const fade = 'transition-opacity duration-(--duration-move) ease-move'

// Up / Down / Home / End between the headers of accordions stacked in one container, without wrapping
function moveFocus(e: KeyboardEvent<HTMLButtonElement>) {
  const container = e.currentTarget.closest('[data-accordion]')?.parentElement
  if (!container) return
  const headers = [...container.querySelectorAll<HTMLButtonElement>(':scope > [data-accordion] [data-accordion-header]')]
  const i = headers.indexOf(e.currentTarget)
  const to = { ArrowDown: Math.min(i + 1, headers.length - 1), ArrowUp: Math.max(i - 1, 0), Home: 0, End: headers.length - 1 }[e.key]
  if (to === undefined) return
  e.preventDefault()
  headers[to]?.focus()
}

export function AccordionDefault({ header, children, open: value, defaultOpen = false, onOpenChange, headingLevel = 3, className }: AccordionDefaultProps) {
  const [own, setOwn] = useState(defaultOpen)
  const open = value ?? own
  const id = useId()
  const Heading = `h${headingLevel}` as const

  const toggle = () => {
    if (value === undefined) setOwn(!open)
    onOpenChange?.(!open)
  }

  const icon = (
    <span className="relative inline-flex">
      <Icon name="Plus" size="sm" className={cx(fade, open ? 'opacity-0' : 'opacity-100')} />
      <Icon name="Minus" size="sm" className={cx(fade, 'absolute inset-0', open ? 'opacity-100' : 'opacity-0')} />
    </span>
  )

  return (
    <div data-accordion className={cx('flex w-full flex-col', className)}>
      <Heading className="flex">
        <AccordionHeader
          id={`${id}-header`}
          data-accordion-header
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          headerLabel={header.headerLabel}
          icon={icon}
          className="w-full"
          onClick={toggle}
          onKeyDown={moveFocus}
        />
      </Heading>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-header`}
        inert={!open}
        className={cx(
          'grid transition-[grid-template-rows,visibility] duration-(--duration-move) ease-move',
          open ? 'visible grid-rows-1fr' : 'invisible grid-rows-0fr',
        )}
      >
        <div className={cx('min-h-0 clip-focus-margin', fade, open ? 'opacity-100' : 'opacity-0')}>
          <div className="flex flex-col items-start pb-sm">{children}</div>
        </div>
      </div>
    </div>
  )
}
