import type { Meta, StoryObj } from '@storybook/react'
import { Textarea } from './Textarea'

const meta: Meta<typeof Textarea> = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  decorators: [(Story) => <div className="w-80"><Story /></div>],
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = { args: { placeholder: 'Scrivi un messaggio…' } }
export const WithLabel: Story = { args: { label: 'Descrizione', placeholder: 'Racconta qualcosa…' } }
export const WithHint: Story = { args: { label: 'Bio', hint: 'Massimo 200 caratteri.', placeholder: 'La tua bio…' } }
export const WithError: Story = { args: { label: 'Commento', error: 'Il commento è obbligatorio.' } }
export const Disabled: Story = { args: { label: 'Note', value: 'Non modificabile', disabled: true } }
