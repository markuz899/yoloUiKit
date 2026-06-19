import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Figma specs (chip NEW):
 * - size: h=32px, radius=32 (pill)
 * - Status=active: bg #e7f3ff (secondary), text #4a90e2
 * - Status=enabled: bg transparent, border #c7d2df, text #364b69
 * - Status=disabled: bg #f1f1f1, text #94a0af
 */

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  status?: 'active' | 'enabled' | 'disabled'
  children: React.ReactNode
  onClick?: () => void
  className?: string
}

export function Chip({ status = 'enabled', children, onClick, className, disabled, ...props }: ChipProps) {
  return (
    <button
      onClick={onClick}
      disabled={status === 'disabled' || disabled}
      className={cn(
        'inline-flex items-center justify-center px-4 h-8 rounded-full text-sm font-semibold',
        'transition-colors duration-[var(--yolo-duration-fast)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1',
        'cursor-pointer select-none',
        status === 'active' && 'bg-secondary text-primary border border-primary/20',
        status === 'enabled' && 'bg-transparent border border-border text-foreground hover:bg-secondary hover:border-primary hover:text-primary',
        (status === 'disabled' || disabled) && 'bg-surface text-muted border border-transparent cursor-not-allowed pointer-events-none',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
