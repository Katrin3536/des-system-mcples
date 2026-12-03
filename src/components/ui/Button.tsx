import type { ComponentProps, ReactNode } from 'react'
import { Button as BaseButton } from '@base-ui/react/button'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary'
export type ButtonTheme = 'light' | 'dark'

export type ButtonProps = Omit<ComponentProps<typeof BaseButton>, 'className'> & {
  className?: string
  icon?: ReactNode
  theme?: ButtonTheme
  variant?: ButtonVariant
}

export function Button({
  children,
  className,
  icon,
  theme = 'light',
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  const classes = [
    'button',
    `button--${variant}`,
    `button--${theme}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <BaseButton className={classes} type={type} {...props}>
      {icon && (
        <span aria-hidden="true" className="button__icon">
          {icon}
        </span>
      )}
      {children}
    </BaseButton>
  )
}

export type LinkButtonProps = ComponentProps<'a'> & {
  theme?: ButtonTheme
}

export function LinkButton({
  children,
  className,
  theme = 'light',
  ...props
}: LinkButtonProps) {
  const classes = ['button-link', `button-link--${theme}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <a className={classes} {...props}>
      {children}
    </a>
  )
}

export type BackButtonProps = Omit<
  ButtonProps,
  'children' | 'icon' | 'variant'
> & {
  children?: ReactNode
}

export function BackButton({
  children = 'Назад к',
  className,
  theme = 'light',
  type = 'button',
  ...props
}: BackButtonProps) {
  const classes = ['button-back', `button-back--${theme}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <BaseButton className={classes} type={type} {...props}>
      <svg aria-hidden="true" className="button-back__icon" viewBox="0 0 16 16">
        <path d="M10.5 3.5 6 8l4.5 4.5M6.5 8H14" />
      </svg>
      {children}
    </BaseButton>
  )
}

export type NavigationButtonProps = Omit<
  ButtonProps,
  'children' | 'icon' | 'variant'
> & {
  direction: 'next' | 'previous'
  label?: string
  theme?: ButtonTheme
  title: string
}

export function NavigationButton({
  className,
  direction,
  label,
  theme = 'light',
  title,
  type = 'button',
  ...props
}: NavigationButtonProps) {
  const classes = [
    'button-navigation',
    `button-navigation--${theme}`,
    `button-navigation--${direction}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const content = (
    <span className="button-navigation__text">
      <span className="button-navigation__label">
        {label ?? (direction === 'previous' ? 'Предыдущая' : 'Следующая')}
      </span>
      <span className="button-navigation__title">{title}</span>
    </span>
  )
  const icon = (
    <svg
      aria-hidden="true"
      className="button-navigation__icon"
      viewBox="0 0 24 24"
    >
      {direction === 'previous' ? (
        <path d="m15 5-7 7 7 7" />
      ) : (
        <path d="m9 5 7 7-7 7" />
      )}
    </svg>
  )

  return (
    <BaseButton className={classes} type={type} {...props}>
      {direction === 'previous' ? (
        <>
          {icon}
          {content}
        </>
      ) : (
        <>
          {content}
          {icon}
        </>
      )}
    </BaseButton>
  )
}

export default Button
