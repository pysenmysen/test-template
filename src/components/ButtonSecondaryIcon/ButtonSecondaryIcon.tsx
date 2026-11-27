// Button/SecondaryIcon (design/components/button-secondaryicon.md; Figma sets Button/SecondaryIcon/Md, /Sm).
import { IconButton } from '../Button/Button'
import type { IconButtonProps } from '../Button/Button'
import { secondary } from '../Button/colors'

export function ButtonSecondaryIcon(props: IconButtonProps) {
  return <IconButton colors={secondary} {...props} />
}
