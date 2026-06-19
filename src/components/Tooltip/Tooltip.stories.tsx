import type { Meta, StoryObj } from '@storybook/react'
import { Tooltip } from './Tooltip'
import { Button } from '../Button'

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  decorators: [(Story) => <div className="p-16 flex justify-center"><Story /></div>],
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Default: Story = {
  render: () => (
    <Tooltip content="Suggerimento utile">
      <Button size="auto">Passa col mouse</Button>
    </Tooltip>
  ),
}

export const Sides: Story = {
  render: () => (
    <div className="flex gap-6">
      <Tooltip content="In alto" side="top"><Button size="auto" variant="secondary">Top</Button></Tooltip>
      <Tooltip content="In basso" side="bottom"><Button size="auto" variant="secondary">Bottom</Button></Tooltip>
      <Tooltip content="A sinistra" side="left"><Button size="auto" variant="secondary">Left</Button></Tooltip>
      <Tooltip content="A destra" side="right"><Button size="auto" variant="secondary">Right</Button></Tooltip>
    </div>
  ),
}
