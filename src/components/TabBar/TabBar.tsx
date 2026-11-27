// Tab/Bar (design/components/tab-bar.md; Figma set Tab/Bar).
// Tabs (foundations.md): tabs that switch content in place are a tablist with an aria-label, one tab in the tab order;
// arrow keys move focus, Home / End jump, Enter or Space selects. Each tab names its panel (aria-controls). A bar
// whose tabs have an href is a <nav> of links, every link in the tab order. One Tab/Item is Selected at a time.
// Fills its container; when wider, it scrolls sideways with no visible scrollbar, the selected tab kept in view.
import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { cx } from '../cx'
import { TabItem } from '../TabItem/TabItem'

type Tab = { label: string; href?: string; id?: string; panelId?: string }

export type TabBarProps = {
  /** TabContainer (▣ tabContainer): 2 to 4 tabs. */
  tabContainer: Tab[]
  /** The tablist's (or nav's) accessible name. */
  'aria-label': string
  /** The selected tab's index: controlled with onSelectedChange, else the bar keeps its own from defaultSelected. */
  selected?: number
  defaultSelected?: number
  onSelectedChange?: (index: number) => void
  className?: string
}

export function TabBar({ tabContainer, selected: value, defaultSelected = 0, onSelectedChange, className, ...rest }: TabBarProps) {
  const [own, setOwn] = useState(defaultSelected)
  const selected = value ?? own
  const select = (i: number) => {
    if (value === undefined) setOwn(i)
    onSelectedChange?.(i)
  }
  const refs = useRef<(HTMLElement | null)[]>([])
  const links = tabContainer.some((t) => t.href)

  // The selected tab stays in view
  useEffect(() => {
    refs.current[selected]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [selected])

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const last = tabContainer.length - 1
    const to = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key]
    if (to === undefined) return
    e.preventDefault()
    refs.current[to]?.focus()
  }

  // Padding of the ring offset with a negative margin of the same keeps the focus ring inside the scroll container
  const row = cx('-m-(--focus-ring-offset) flex items-center gap-sm overflow-x-auto p-(--focus-ring-offset) scrollbar-none')

  if (links)
    return (
      <nav aria-label={rest['aria-label']} className={cx('w-full', className)}>
        <div className={row}>
          {tabContainer.map((t, i) => (
            <TabItem key={t.label} ref={(el) => { refs.current[i] = el }} label={t.label} href={t.href ?? ''} selected={i === selected} />
          ))}
        </div>
      </nav>
    )

  return (
    <div className={cx('w-full', className)}>
      <div role="tablist" aria-label={rest['aria-label']} className={row}>
        {tabContainer.map((t, i) => (
          <TabItem
            key={t.label}
            ref={(el) => { refs.current[i] = el }}
            id={t.id}
            aria-controls={t.panelId}
            label={t.label}
            selected={i === selected}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          />
        ))}
      </div>
    </div>
  )
}
