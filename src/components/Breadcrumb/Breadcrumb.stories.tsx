import type { Meta, StoryObj } from '@storybook/react'
import { Breadcrumb } from './Breadcrumb'

const meta: Meta<typeof Breadcrumb> = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Breadcrumb>

export const Default: Story = {
  args: {
    items: [
      { label: 'Home', href: '#' },
      { label: 'Prodotti', href: '#' },
      { label: 'Scarpe', href: '#' },
      { label: 'Sneakers' },
    ],
  },
}

export const Short: Story = {
  args: {
    items: [
      { label: 'Home', href: '#' },
      { label: 'Impostazioni' },
    ],
  },
}

export const SlashSeparator: Story = {
  args: {
    separator: '/',
    items: [
      { label: 'Dashboard', href: '#' },
      { label: 'Utenti', href: '#' },
      { label: 'Dettaglio' },
    ],
  },
}
