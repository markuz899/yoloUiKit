import type { Meta, StoryObj } from '@storybook/react'
import { Chip } from './Chip'

const meta: Meta<typeof Chip> = {
  title: 'Components/Chip',
  component: Chip,
  tags: ['autodocs'],
  argTypes: {
    status: { control: 'inline-radio', options: ['active', 'enabled', 'disabled'] },
  },
}

export default meta
type Story = StoryObj<typeof Chip>

export const Enabled: Story = {
  args: { status: 'enabled', children: 'Categoria' },
}

export const Active: Story = {
  args: { status: 'active', children: 'Selezionata' },
}

export const Disabled: Story = {
  args: { status: 'disabled', children: 'Disabilitata' },
}

export const Group: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Chip status="active">Tutti</Chip>
      <Chip status="enabled">Ristoranti</Chip>
      <Chip status="enabled">Bar</Chip>
      <Chip status="enabled">Hotel</Chip>
      <Chip status="disabled">Chiusi</Chip>
    </div>
  ),
}
