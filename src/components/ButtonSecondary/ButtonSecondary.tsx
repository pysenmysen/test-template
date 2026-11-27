// Button/Secondary (design/components/button-secondary.md; Figma sets Button/Secondary/Md, /Sm).
import { LabelButton } from '../Button/Button'
import type { LabelButtonProps } from '../Button/Button'
import { secondary } from '../Button/colors'

export function ButtonSecondary(props: LabelButtonProps) {
  return <LabelButton colors={secondary} {...props} />
}
