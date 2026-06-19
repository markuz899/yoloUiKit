import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './Input'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: { placeholder: 'Enter text…' },
}

export const WithLabel: Story = {
  args: { label: 'Email address', placeholder: 'you@example.com', type: 'email' },
}

export const WithHint: Story = {
  args: { label: 'Username', hint: 'Only letters and numbers, 3–20 characters.', placeholder: 'johndoe' },
}

export const WithError: Story = {
  args: { label: 'Password', error: 'Password must be at least 8 characters.', type: 'password' },
}

export const Disabled: Story = {
  args: { label: 'Disabled', value: 'Cannot edit', disabled: true },
}
