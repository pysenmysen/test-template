// Input/Listbox/Search (design/components/input-listbox-search.md; Figma set Input/Listbox/Search).
// The search bar at the top of a listbox: a text input that filters the list as the user types (Inputs: focus moves
// into it when the list opens, and it carries aria-activedescendant). Hover and Focus take `micro`. Fills its container.
import type { InputHTMLAttributes, Ref } from 'react'
import { cx } from '../cx'
import { fieldFocusRing } from '../Focus/focusRing'
import { Icon } from '../Icon/Icon'
import type { IconName } from '../Icon/Icon'
import styles from './InputListboxSearch.module.css'

export type InputListboxSearchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'children'> & {
  /** Search (⇄ search, Sm): any Icon. */
  search: IconName
  /** Placeholder: an example, shown only while empty. Long text truncates on one line. */
  placeholder: string
  ref?: Ref<HTMLInputElement>
}

export function InputListboxSearch({ search, className, ...rest }: InputListboxSearchProps) {
  return (
    <div className={cx('w-full bg-input-fill-default px-sm', className)}>
      <div className={cx('relative flex items-center gap-sm py-sm', styles.searchBar, fieldFocusRing)}>
        <Icon name={search} size="sm" className="text-input-value-default" />
        <input
          type="search"
          autoComplete="off"
          className="w-full min-w-0 flex-1 bg-transparent p-0 text-misc-inputswitch text-ellipsis text-input-value-default outline-none placeholder:text-input-label-default"
          {...rest}
        />
      </div>
    </div>
  )
}
