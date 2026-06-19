import type { Meta, StoryObj } from '@storybook/react'
import { RadioButton, RadioLabel, RadioGroup } from './Radio'

const meta: Meta<typeof RadioButton> = {
  title: 'Components/Radio',
  component: RadioButton,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof RadioButton>

export const Default: Story = {
  args: { defaultChecked: true },
}

export const Unchecked: Story = {
  args: { defaultChecked: false },
}

export const Disabled: Story = {
  args: { defaultChecked: true, disabled: true },
}

export const WhiteOnDark: Story = {
  args: { defaultChecked: true, color: 'white' },
  decorators: [(Story) => <div className="bg-primary p-4 rounded-lg"><Story /></div>],
}

export const WithLabel: StoryObj<typeof RadioLabel> = {
  render: () => <RadioLabel label="Accetto i termini" defaultChecked />,
}

export const LabelLeft: StoryObj<typeof RadioLabel> = {
  render: () => <RadioLabel label="Notifiche email" labelPosition="left" />,
}

export const Group: StoryObj<typeof RadioGroup> = {
  render: () => (
    <RadioGroup
      defaultValue="standard"
      options={[
        { value: 'standard', label: 'Spedizione standard' },
        { value: 'express', label: 'Spedizione express' },
        { value: 'pickup', label: 'Ritiro in negozio' },
        { value: 'unavailable', label: 'Non disponibile', disabled: true },
      ]}
    />
  ),
}
