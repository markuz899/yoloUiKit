import type { Meta, StoryObj } from '@storybook/react'
import { Skeleton } from './Skeleton'

const meta: Meta<typeof Skeleton> = {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Skeleton>

export const Text: Story = { args: { variant: 'text', width: 240 } }
export const Circle: Story = { args: { variant: 'circle', width: 48, height: 48 } }
export const Rect: Story = { args: { variant: 'rect', width: 240, height: 120 } }

export const Card: Story = {
  render: () => (
    <div className="w-72 flex flex-col gap-3">
      <Skeleton variant="rect" height={140} />
      <div className="flex items-center gap-3">
        <Skeleton variant="circle" width={40} height={40} />
        <div className="flex-1 flex flex-col gap-2">
          <Skeleton variant="text" width="60%" />
          <Skeleton variant="text" width="40%" />
        </div>
      </div>
    </div>
  ),
}
