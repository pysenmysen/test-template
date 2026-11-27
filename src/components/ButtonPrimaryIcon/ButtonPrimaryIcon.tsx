// Button/PrimaryIcon (design/components/button-primaryicon.md; Figma sets Button/PrimaryIcon/Md, /Sm).
import { IconButton } from '../Button/Button'
import type { IconButtonProps } from '../Button/Button'
import { primary } from '../Button/colors'

export function ButtonPrimaryIcon(props: IconButtonProps) {
  return <IconButton colors={primary} {...props} />
}
