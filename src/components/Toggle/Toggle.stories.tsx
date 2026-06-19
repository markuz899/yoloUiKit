import type { Meta, StoryObj } from '@storybook/react'
import { Toggle } from './Toggle'

const meta: Meta<typeof Toggle> = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof Toggle>

export const Default: Story = { args: { defaultChecked: true } }
export const WithLabel: Story = { args: { label: 'Attiva notifiche', defaultChecked: true } }
export const LabelLeft: Story = { args: { label: 'Attiva', labelPosition: 'left', defaultChecked: false } }
export const Disabled: Story = { args: { label: 'Disabilitato', disabled: true } }
