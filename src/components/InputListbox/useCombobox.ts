// The combobox behind Input/Select and Input/Phone's country (Inputs, foundations.md): role="combobox" with
// aria-expanded and aria-controls, its list a listbox of options, the active one aria-activedescendant. Up / Down
// move, Enter picks, Esc closes, typing filters. Focus stays on the field while the list is open, unless the list has
// a search bar: then focus moves into its search input, which carries aria-activedescendant. Picking the selected
// option again does nothing. Open is controlled (open + onOpenChange) or kept by the hook.
import { useEffect, useId, useRef, useState } from 'react'
import type { FocusEvent, KeyboardEvent } from 'react'

export type ListOption = { value: string; label: string; countryCode?: string; flag?: { src?: string }; disabled?: boolean }

type Options = {
  options: ListOption[]
  value?: string
  onPick: (value: string) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** The list has a search bar. */
  search: boolean
  disabled?: boolean
}

const printable = (e: KeyboardEvent) => e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey

export function useCombobox<T extends HTMLElement>({ options, value, onPick, open: openProp, defaultOpen = false, onOpenChange, search, disabled }: Options) {
  const id = useId()
  const [own, setOwn] = useState(defaultOpen)
  const open = openProp ?? own
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(-1)
  const comboboxRef = useRef<T>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const focusSearch = useRef(false)

  const q = query.trim().toLowerCase()
  const shown = q ? options.filter((o) => o.label.toLowerCase().includes(q)) : options
  const optionId = (i: number) => `${id}-option-${i}`
  const listId = `${id}-list`

  const setOpen = (next: boolean) => {
    if (openProp === undefined) setOwn(next)
    onOpenChange?.(next)
    if (next) {
      setActive(Math.max(0, options.findIndex((o) => o.value === value)))
      focusSearch.current = search
    } else setQuery('')
  }

  // Into the search input once the list is showing (it's inert while closed); only when the user opened it
  useEffect(() => {
    if (open && focusSearch.current) searchRef.current?.focus()
    focusSearch.current = false
  }, [open])

  const close = () => {
    setOpen(false)
    comboboxRef.current?.focus()
  }

  const move = (delta: number) => {
    if (!shown.length) return
    let i = active
    for (let n = 0; n < shown.length; n++) {
      i = Math.min(Math.max(i + delta, 0), shown.length - 1)
      if (!shown[i].disabled) break
    }
    setActive(i)
    document.getElementById(optionId(i))?.scrollIntoView({ block: 'nearest' })
  }

  const pick = (i: number) => {
    const o = shown[i]
    if (!o || o.disabled) return
    if (o.value !== value) onPick(o.value)
    close()
  }

  const onComboboxKeyDown = (e: KeyboardEvent) => {
    if (disabled) return
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) setOpen(true)
      else move(e.key === 'ArrowDown' ? 1 : -1)
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (open && !search) pick(active)
      else setOpen(true)
    } else if (e.key === 'Escape' && open) {
      e.preventDefault()
      setOpen(false)
    } else if (printable(e)) {
      // Typing filters: into the search bar when there is one, else to the first option that starts with it
      if (search) {
        if (!open) setOpen(true)
      } else {
        const i = shown.findIndex((o) => !o.disabled && o.label.toLowerCase().startsWith(e.key.toLowerCase()))
        if (i >= 0) {
          if (!open) setOpen(true)
          setActive(i)
        }
      }
    }
  }

  const onSearchKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      move(e.key === 'ArrowDown' ? 1 : -1)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      pick(active)
    } else if (e.key === 'Escape') {
      e.preventDefault()
      close()
    }
  }

  // Leaving the field (and its list) closes the list
  const onBlur = (e: FocusEvent) => {
    if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false)
  }

  const activeId = open && shown[active] ? optionId(active) : undefined

  return {
    open,
    setOpen: (next: boolean) => !disabled && setOpen(next),
    shown,
    active,
    setActive,
    pick,
    optionId,
    listId,
    comboboxRef,
    rootProps: { onBlur },
    comboboxProps: {
      role: 'combobox' as const,
      'aria-expanded': open,
      'aria-controls': listId,
      'aria-haspopup': 'listbox' as const,
      'aria-activedescendant': search ? undefined : activeId,
      onKeyDown: onComboboxKeyDown,
      onClick: () => !disabled && setOpen(!open),
    },
    searchProps: {
      ref: searchRef,
      value: query,
      onChange: (e: { target: { value: string } }) => {
        setQuery(e.target.value)
        setActive(0)
      },
      onKeyDown: onSearchKeyDown,
      role: 'combobox' as const,
      'aria-expanded': open,
      'aria-controls': listId,
      'aria-autocomplete': 'list' as const,
      'aria-activedescendant': activeId,
    },
  }
}
