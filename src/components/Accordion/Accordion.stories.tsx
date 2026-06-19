import type { Meta, StoryObj } from '@storybook/react'
import { Accordion, AccordionItem } from './Accordion'

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  decorators: [(Story) => <div className="w-[427px] max-w-full"><Story /></div>],
}

export default meta
type Story = StoryObj<typeof Accordion>

const items = [
  { id: '1', question: 'Come posso effettuare un ordine?', answer: 'Seleziona i prodotti e procedi al checkout seguendo i passaggi guidati.' },
  { id: '2', question: 'Quali metodi di pagamento accettate?', answer: 'Accettiamo carte di credito, PayPal e bonifico bancario.' },
  { id: '3', question: 'Posso restituire un prodotto?', answer: 'Sì, hai 30 giorni di tempo per effettuare un reso gratuito.', defaultOpen: true },
]

export const Multiple: Story = {
  args: { items, mode: 'multiple' },
}

export const Single: Story = {
  args: { items, mode: 'single' },
}

export const SingleItem: StoryObj<typeof AccordionItem> = {
  render: () => (
    <AccordionItem
      question="Questo è un singolo item?"
      answer="Sì, AccordionItem può essere usato da solo, con stato interno non controllato."
    />
  ),
}
