import type { Meta, StoryObj } from '@storybook/react'
import { Progress } from './Progress'

const meta: Meta<typeof Progress> = {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  decorators: [(Story) => <div className="w-80"><Story /></div>],
  argTypes: {
    tone: { control: 'inline-radio', options: ['primary', 'success', 'warning', 'destructive'] },
  },
}

export default meta
type Story = StoryObj<typeof Progress>

export const Default: Story = { args: { value: 40 } }
export const WithLabel: Story = { args: { value: 65, label: 'Upload', showValue: true } }
export const Success: Story = { args: { value: 100, tone: 'success', label: 'Completato', showValue: true } }

export const Tones: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Progress value={25} tone="primary" showValue />
      <Progress value={50} tone="success" showValue />
      <Progress value={75} tone="warning" showValue />
      <Progress value={90} tone="destructive" showValue />
    </div>
  ),
}
