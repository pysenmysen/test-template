// Input/Listbox (design/components/input-listbox.md; Figma set Input/Listbox). Uses Input/Listbox/Search and
// Input/Listbox/Option. The list a select opens: an optional search bar over its options (role="listbox"), or a
// placeholder when nothing matches (Content=Empty). The options scroll with the file's thin scroll bar (theme.css).
import type { ReactNode } from 'react'
import { cx } from '../cx'
import { InputListboxSearch } from '../InputListboxSearch/InputListboxSearch'
import type { InputListboxSearchProps } from '../InputListboxSearch/InputListboxSearch'

export type InputListboxProps = {
  /** Options (▣ options): at least 2 Input/Listbox/Option. None is Content=Empty. */
  options?: ReactNode
  /** SearchBar (⏻ showSearchBar): Input/Listbox/Search's props. */
  searchBar?: InputListboxSearchProps
  /** Placeholder: what Content=Empty says. */
  placeholder: string
  /** The listbox's id, for the field's aria-controls. */
  id?: string
  'aria-labelledby'?: string
  /** Set by the field when the list has no search bar to carry it. */
  'aria-activedescendant'?: string
  className?: string
}

export function InputListbox({ options, searchBar, placeholder, id, className, ...aria }: InputListboxProps) {
  const empty = !options || (Array.isArray(options) && options.length === 0)
  return (
    <div className={cx('w-full pt-4xs', className)}>
      <div
        className={cx(
          'relative flex flex-col rounded-xs bg-input-fill-default clip-focus-margin',
          // ListboxContainer's stroke sits on top: its options have a fill
          'after:pointer-events-none after:absolute after:inset-0 after:rounded-xs after:inset-ring-(length:--stroke-default) after:inset-ring-input-border-focus',
        )}
      >
        {searchBar && <InputListboxSearch {...searchBar} />}
        <div id={id} role="listbox" {...aria} className={cx('max-h-12xl overflow-y-auto', empty && 'hidden')}>
          {options}
        </div>
        {empty && <p className="px-sm pt-sm pb-md text-secondary-14-120 text-input-value-default">{placeholder}</p>}
      </div>
    </div>
  )
}
