import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Figma specs (input txt NEW):
 * - size: 280×48px, radius=12, border 1px #c7d2df, bg #fff
 * - states: empty, filled, error (border #d83f0d), warning (border #edbd14), locked (bg #f1f1f1)
 * - helper text: gap 4px below
 * - font: Quicksand
 */

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
  error?: string
  warning?: string
  leftAddon?: React.ReactNode
  rightAddon?: React.ReactNode
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, warning, leftAddon, rightAddon, id, disabled, readOnly, ...props }, ref) => {
    const inputId = id ?? `yolo-input-${Math.random().toString(36).slice(2)}`
    const isLocked = disabled || readOnly
    const alertState = error ? 'error' : warning ? 'warning' : 'none'

    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label htmlFor={inputId} className="text-sm font-semibold text-foreground mb-1">
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftAddon && (
            <span className="absolute left-3 flex items-center text-muted pointer-events-none">
              {leftAddon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={!!error}
            aria-describedby={
              error ? `${inputId}-error`
              : warning ? `${inputId}-warning`
              : hint ? `${inputId}-hint`
              : undefined
            }
            className={cn(
              'w-full h-12 rounded-md bg-background text-foreground text-base font-medium',
              'px-4 py-3',
              'border border-border',
              'placeholder:text-muted',
              'transition-colors duration-[var(--yolo-duration-fast)]',
              'focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20',
              // alert states
              alertState === 'error' && 'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/20',
              alertState === 'warning' && 'border-warning focus-visible:border-warning focus-visible:ring-warning/20',
              // locked state
              isLocked && 'bg-surface cursor-not-allowed opacity-75',
              leftAddon && 'pl-10',
              rightAddon && 'pr-10',
              className,
            )}
            {...props}
          />

          {rightAddon && (
            <span className="absolute right-3 flex items-center text-muted pointer-events-none">
              {rightAddon}
            </span>
          )}
        </div>

        {hint && !error && !warning && (
          <p id={`${inputId}-hint`} className="text-xs text-muted mt-1">
            {hint}
          </p>
        )}
        {error && (
          <p id={`${inputId}-error`} className="text-xs text-destructive mt-1 font-semibold" role="alert">
            {error}
          </p>
        )}
        {warning && !error && (
          <p id={`${inputId}-warning`} className="text-xs text-warning mt-1 font-semibold" role="alert">
            {warning}
          </p>
        )}
      </div>
    )
  },
)
Input.displayName = 'Input'
