// Elements/Flag, as Input/Listbox/Option, Input/Select and Input/Phone place it: a 12px image with the frame's stroke on
// top (Code: on a frame whose children have a fill, the stroke is an ::after). Inputs: an option's flag is on every
// option or on none; a missing one is the placeholder image, never a gap.
import placeholder from '../../assets/images/elements-flag.png'
import { cx } from '../cx'

type FlagProps = {
  /** The country's flag image; the placeholder when there's none. */
  src?: string
  /** The stroke's colour class (`after:inset-ring-ui-border-default`): fields colour it with their border. */
  stroke?: string
  className?: string
}

export function Flag({ src, stroke = 'after:inset-ring-ui-border-default', className }: FlagProps) {
  return (
    <span
      className={cx(
        'relative inline-flex size-sm shrink-0 overflow-clip after:absolute after:inset-0 after:inset-ring-(length:--stroke-default)',
        stroke,
        className,
      )}
    >
      <img alt="" src={src ?? placeholder} className="size-full object-cover" />
    </span>
  )
}
