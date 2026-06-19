import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Figma specs (accordion NEW):
 * - State=Default: 427×128px, bg #fff, radius=8, padding 16px, gap=16px, HORIZONTAL layout
 *   children: [question text, chevron icon]
 * - State=Opened: 427×257px, VERTICAL layout
 *   children: [Frame1 (header), Rectangle (divider), answer text]
 * - font Quicksand, text color #364b69
 */

export interface AccordionItemProps {
  question: string
  answer: React.ReactNode
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}

export function AccordionItem({ question, answer, defaultOpen = false, open, onOpenChange, className }: AccordionItemProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : internalOpen

  const toggle = () => {
    if (!isControlled) setInternalOpen(!isOpen)
    onOpenChange?.(!isOpen)
  }

  return (
    <div
      className={cn(
        'bg-white rounded-lg shadow-sm border border-border overflow-hidden',
        'transition-all duration-[var(--yolo-duration-normal)]',
        className,
      )}
    >
      {/* Header */}
      <button
        onClick={toggle}
        aria-expanded={isOpen}
        className={cn(
          'w-full flex items-center justify-between gap-4 p-4 text-left',
          'font-semibold text-foreground text-sm',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset',
          'cursor-pointer transition-colors duration-[var(--yolo-duration-fast)]',
          'hover:bg-surface/50',
        )}
      >
        <span className="flex-1">{question}</span>
        <ChevronIcon
          className={cn(
            'shrink-0 w-5 h-5 text-primary transition-transform duration-[var(--yolo-duration-normal)]',
            isOpen && 'rotate-180',
          )}
        />
      </button>

      {/* Divider + Content */}
      {isOpen && (
        <>
          <div className="h-px bg-border mx-4" />
          <div className="p-4 text-sm text-foreground font-medium leading-relaxed">
            {answer}
          </div>
        </>
      )}
    </div>
  )
}

// ─── Accordion Group ─────────────────────────

export interface AccordionProps {
  items: Array<{ id: string; question: string; answer: React.ReactNode; defaultOpen?: boolean }>
  /** 'single' allows only one item open at a time */
  mode?: 'single' | 'multiple'
  className?: string
}

export function Accordion({ items, mode = 'multiple', className }: AccordionProps) {
  const [openItems, setOpenItems] = React.useState<Set<string>>(
    new Set(items.filter(i => i.defaultOpen).map(i => i.id)),
  )

  const handleChange = (id: string, isOpen: boolean) => {
    setOpenItems(prev => {
      const next = new Set(prev)
      if (isOpen) {
        if (mode === 'single') next.clear()
        next.add(id)
      } else {
        next.delete(id)
      }
      return next
    })
  }

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {items.map(item => (
        <AccordionItem
          key={item.id}
          question={item.question}
          answer={item.answer}
          open={openItems.has(item.id)}
          onOpenChange={(isOpen) => handleChange(item.id, isOpen)}
        />
      ))}
    </div>
  )
}

// ─── Internal icon ────────────────────────────

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}
