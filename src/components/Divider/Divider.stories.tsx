import type { Meta, StoryObj } from '@storybook/react'
import { Divider } from './Divider'

const meta: Meta<typeof Divider> = {
  title: 'Components/Divider',
  component: Divider,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Divider>

export const Horizontal: Story = {
  render: () => (
    <div className="w-80">
      <p className="text-sm text-foreground">Sopra</p>
      <Divider className="my-3" />
      <p className="text-sm text-foreground">Sotto</p>
    </div>
  ),
}

export const WithLabel: Story = {
  render: () => (
    <div className="w-80">
      <Divider label="oppure" />
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex items-center gap-3 h-10">
      <span className="text-sm text-foreground">Uno</span>
      <Divider orientation="vertical" />
      <span className="text-sm text-foreground">Due</span>
      <Divider orientation="vertical" />
      <span className="text-sm text-foreground">Tre</span>
    </div>
  ),
}
