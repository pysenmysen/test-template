import type { ButtonColors } from './Button'

export const primary: ButtonColors = {
  fill: 'bg-button-primary-fill-default hover:bg-button-primary-fill-hover active:bg-button-primary-fill-pressed disabled:bg-button-primary-fill-disabled',
  border: 'inset-ring-button-primary-border-default hover:inset-ring-button-primary-border-hover active:inset-ring-button-primary-border-pressed disabled:inset-ring-button-primary-border-disabled',
  content: 'text-button-primary-content-default hover:text-button-primary-content-hover active:text-button-primary-content-pressed disabled:text-button-primary-content-disabled',
}

export const secondary: ButtonColors = {
  fill: 'bg-button-secondary-fill-default hover:bg-button-secondary-fill-hover active:bg-button-secondary-fill-pressed disabled:bg-button-secondary-fill-disabled',
  border: 'inset-ring-button-secondary-border-default hover:inset-ring-button-secondary-border-hover active:inset-ring-button-secondary-border-pressed disabled:inset-ring-button-secondary-border-disabled',
  content: 'text-button-secondary-content-default hover:text-button-secondary-content-hover active:text-button-secondary-content-pressed disabled:text-button-secondary-content-disabled',
}
