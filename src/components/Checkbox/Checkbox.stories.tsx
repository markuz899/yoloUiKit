import type { Meta, StoryObj } from '@storybook/react'
import { Checkbox } from './Checkbox'

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Checkbox>

export const Default: Story = { args: { defaultChecked: true } }
export const Unchecked: Story = { args: { defaultChecked: false } }
export const Indeterminate: Story = { args: { indeterminate: true } }
export const WithLabel: Story = { args: { label: 'Accetto i termini', defaultChecked: true } }
export const LabelLeft: Story = { args: { label: 'Ricordami', labelPosition: 'left' } }
export const Disabled: Story = { args: { label: 'Non modificabile', defaultChecked: true, disabled: true } }

export const Group: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Checkbox label="Email" defaultChecked />
      <Checkbox label="SMS" />
      <Checkbox label="Notifiche push" defaultChecked />
      <Checkbox label="Telefono (non disponibile)" disabled />
    </div>
  ),
}
