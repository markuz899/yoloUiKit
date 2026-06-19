import type { Meta, StoryObj } from '@storybook/react'
import { Feedback } from './Feedback'

const meta: Meta<typeof Feedback> = {
  title: 'Components/Feedback',
  component: Feedback,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'inline-radio', options: ['error', 'high-warning', 'light-warning', 'confirm'] },
  },
  decorators: [(Story) => <div className="w-96"><Story /></div>],
}

export default meta
type Story = StoryObj<typeof Feedback>

export const Error: Story = {
  args: { type: 'error', message: 'Si è verificato un errore. Riprova.' },
}

export const HighWarning: Story = {
  args: { type: 'high-warning', message: 'Attenzione: azione irreversibile.' },
}

export const LightWarning: Story = {
  args: { type: 'light-warning', message: 'Alcuni campi necessitano di revisione.' },
}

export const Confirm: Story = {
  args: { type: 'confirm', message: 'Operazione completata con successo.' },
}

export const Closable: Story = {
  args: { type: 'confirm', message: 'Modifiche salvate.', onClose: () => {} },
}

export const AllTypes: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Feedback type="error" message="Si è verificato un errore. Riprova." />
      <Feedback type="high-warning" message="Attenzione: azione irreversibile." />
      <Feedback type="light-warning" message="Alcuni campi necessitano di revisione." />
      <Feedback type="confirm" message="Operazione completata con successo." />
    </div>
  ),
}
