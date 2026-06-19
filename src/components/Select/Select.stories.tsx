import type { Meta, StoryObj } from '@storybook/react'
import { Select } from './Select'

const options = [
  { value: 'it', label: 'Italia' },
  { value: 'fr', label: 'Francia' },
  { value: 'de', label: 'Germania' },
  { value: 'es', label: 'Spagna' },
  { value: 'uk', label: 'Regno Unito', disabled: true },
]

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  args: { options },
  decorators: [(Story) => <div className="w-72"><Story /></div>],
}

export default meta
type Story = StoryObj<typeof Select>

export const Default: Story = {
  args: { placeholder: 'Seleziona un paese...' },
}

export const WithLabel: Story = {
  args: { label: 'Paese', placeholder: 'Seleziona...' },
}

export const Selected: Story = {
  args: { label: 'Paese', defaultValue: 'it' },
}

export const WithError: Story = {
  args: { label: 'Paese', error: 'Questo campo è obbligatorio.' },
}

export const Disabled: Story = {
  args: { label: 'Paese', defaultValue: 'fr', disabled: true },
}
