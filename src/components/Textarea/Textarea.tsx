import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Textarea coerente con Input: radius 12, border #c7d2df, helper text gap 4px.
 */

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  hint?: string
  error?: string
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, hint, error, id, disabled, readOnly, rows = 4, ...props }, ref) => {
    const areaId = id ?? `yolo-textarea-${Math.random().toString(36).slice(2)}`
    const isLocked = disabled || readOnly

    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label htmlFor={areaId} className="text-sm font-semibold text-foreground mb-1">
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={areaId}
          rows={rows}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={!!error}
          aria-describedby={error ? `${areaId}-error` : hint ? `${areaId}-hint` : undefined}
          className={cn(
            'w-full rounded-md bg-background text-foreground text-base font-medium',
            'px-4 py-3 resize-y',
            'border border-border',
            'placeholder:text-muted',
            'transition-colors duration-[var(--yolo-duration-fast)]',
            'focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20',
            error && 'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20',
            isLocked && 'bg-surface cursor-not-allowed opacity-75',
            className,
          )}
          {...props}
        />

        {hint && !error && (
          <p id={`${areaId}-hint`} className="text-xs text-muted mt-1">
            {hint}
          </p>
        )}
        {error && (
          <p id={`${areaId}-error`} className="text-xs text-destructive mt-1 font-semibold" role="alert">
            {error}
          </p>
        )}
      </div>
    )
  },
)
Textarea.displayName = 'Textarea'
