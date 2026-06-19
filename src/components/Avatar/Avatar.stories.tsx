import type { Meta, StoryObj } from '@storybook/react'
import { Avatar } from './Avatar'

const meta: Meta<typeof Avatar> = {
  title: 'Components/Avatar',
  component: Avatar,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
    status: { control: 'inline-radio', options: [undefined, 'online', 'offline', 'busy'] },
  },
}

export default meta
type Story = StoryObj<typeof Avatar>

export const Image: Story = {
  args: { src: 'https://i.pravatar.cc/150?img=12', name: 'Marco Rossi', size: 'lg' },
}

export const Initials: Story = {
  args: { name: 'Giulia Bianchi', size: 'lg' },
}

export const Fallback: Story = {
  args: { size: 'lg' },
}

export const WithStatus: Story = {
  args: { name: 'Anna Verdi', status: 'online', size: 'lg' },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar name="Sm" size="sm" />
      <Avatar name="Md" size="md" />
      <Avatar name="Lg" size="lg" />
      <Avatar name="Xl" size="xl" />
    </div>
  ),
}
