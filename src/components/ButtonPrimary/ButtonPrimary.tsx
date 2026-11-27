// Button/Primary (design/components/button-primary.md; Figma sets Button/Primary/Md, /Sm).
import { LabelButton } from '../Button/Button'
import type { LabelButtonProps } from '../Button/Button'
import { primary } from '../Button/colors'

export function ButtonPrimary(props: LabelButtonProps) {
  return <LabelButton colors={primary} {...props} />
}
