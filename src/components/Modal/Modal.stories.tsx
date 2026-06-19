import type { Meta, StoryObj } from '@storybook/react'
import React from 'react'
import { Modal } from './Modal'
import { Button } from '../Button'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Modal>

export const Default: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    return (
      <>
        <Button size="auto" onClick={() => setOpen(true)}>Apri modale</Button>
        <Modal
          open={open}
          onClose={() => setOpen(false)}
          title="Conferma azione"
          footer={
            <>
              <Button size="auto" variant="secondary" onClick={() => setOpen(false)}>Annulla</Button>
              <Button size="auto" onClick={() => setOpen(false)}>Conferma</Button>
            </>
          }
        >
          <p>Sei sicuro di voler procedere? Questa azione non può essere annullata.</p>
        </Modal>
      </>
    )
  },
}

export const WithoutFooter: Story = {
  render: () => {
    const [open, setOpen] = React.useState(false)
    return (
      <>
        <Button size="auto" onClick={() => setOpen(true)}>Apri</Button>
        <Modal open={open} onClose={() => setOpen(false)} title="Informazioni">
          <p>Una semplice finestra modale con solo contenuto testuale e nessun footer.</p>
        </Modal>
      </>
    )
  },
}
