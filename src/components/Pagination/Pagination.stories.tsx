import type { Meta, StoryObj } from '@storybook/react'
import React from 'react'
import { Pagination } from './Pagination'

const meta: Meta<typeof Pagination> = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Pagination>

export const Default: Story = {
  render: () => {
    const [page, setPage] = React.useState(1)
    return <Pagination page={page} total={5} onPageChange={setPage} />
  },
}

export const ManyPages: Story = {
  render: () => {
    const [page, setPage] = React.useState(6)
    return <Pagination page={page} total={20} onPageChange={setPage} />
  },
}
