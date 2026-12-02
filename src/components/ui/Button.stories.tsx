import preview from "../../../.storybook/preview";
import { expect } from 'storybook/test'
import Button, {
  BackButton,
  LinkButton,
  NavigationButton,
} from './Button'

const meta = preview.meta({
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Универсальная кнопка интерфейса. Поддерживает три визуальных варианта, светлую и тёмную темы, иконку и стандартные свойства кнопки из Base UI. В этом же модуле доступны LinkButton, BackButton и NavigationButton — примеры приведены ниже.',
      },
    },
  },
  argTypes: {
    children: {
      control: 'text',
      description: 'Текст или содержимое кнопки.',
    },
    variant: {
      control: 'select',
      description: 'Визуальный вариант кнопки.',
      options: ['primary', 'secondary', 'tertiary'],
    },
    theme: {
      control: 'select',
      description: 'Цветовая тема кнопки.',
      options: ['light', 'dark'],
    },
    icon: {
      control: false,
      description:
        'Необязательная иконка слева от содержимого. Иконка скрыта от скринридеров.',
    },
    disabled: {
      description: 'Отключает кнопку и её взаимодействие.',
    },
    type: {
      control: 'select',
      description:
        'Тип HTML-кнопки. По умолчанию — button; для отправки формы укажите submit.',
      options: ['button', 'submit', 'reset'],
    },
  },
})

export const Primary = meta.story({
  args: {
    children: 'Button primary',
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Button primary' }),
    ).toBeVisible()
  },
})

export const Secondary = meta.story({
  args: {
    children: 'Button Secondary',
    variant: 'secondary',
  },
})

export const Tertiary = meta.story({
  args: {
    children: 'Tertiary',
    variant: 'tertiary',
  },
})

export const Disabled = meta.story({
  args: {
    children: 'Disabled',
    disabled: true,
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Disabled' }),
    ).toBeDisabled()
  },
})

export const WithIcon = meta.story({
  args: {
    children: 'Primary with icon',
    icon: (
      <svg viewBox="0 0 16 16">
        <path d="m3 8 3.2 3.2L13 4.5" />
      </svg>
    ),
  },
})

export const CssCheck = meta.story({
  args: {
    children: 'Submit',
  },
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Submit' })
    await expect(getComputedStyle(button).backgroundColor).toBe(
      'rgb(245, 26, 81)',
    )
  },
})

export const Link = meta.story({
  render: () => <LinkButton href="#next-steps">Link-button</LinkButton>,
  parameters: {
    docs: {
      description: {
        story:
          'LinkButton — стилизованная ссылка для навигации. Принимает стандартные свойства HTML-ссылки, включая href, и свойство theme.',
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('link', { name: 'Link-button' }),
    ).toHaveAttribute('href', '#next-steps')
  },
})

export const Back = meta.story({
  render: () => <BackButton />,
  parameters: {
    docs: {
      description: {
        story:
          'BackButton — кнопка возврата с декоративной стрелкой. Текст по умолчанию — «Назад к»; поддерживает children, theme и стандартные свойства кнопки.',
      },
    },
  },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole('button', { name: 'Назад к' }),
    ).toBeVisible()
  },
})

export const PreviousNavigation = meta.story({
  render: () => (
    <NavigationButton
      direction="previous"
      label="Предыдущая"
      title="Тема 2"
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'NavigationButton для перехода к предыдущему элементу. direction обязателен; title задаёт название элемента, label можно использовать для переопределения подписи, theme — для выбора темы.',
      },
    },
  },
})

export const NextNavigation = meta.story({
  render: () => (
    <NavigationButton
      direction="next"
      label="Следующая"
      title="Тема 2"
    />
  ),
  parameters: {
    docs: {
      description: {
        story:
          'NavigationButton для перехода к следующему элементу. direction обязателен; title задаёт название элемента, label можно использовать для переопределения подписи, theme — для выбора темы.',
      },
    },
  },
})
