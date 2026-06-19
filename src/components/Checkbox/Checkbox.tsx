import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Checkbox coerente col design system Yolo:
 * - box 24×24, radius 6, border #c7d2df
 * - checked: bg #4a90e2, segno di spunta bianco
 * - indeterminate: bg #4a90e2 con trattino
 */

export interface CheckboxProps {
  label?: string
  checked?: boolean
  defaultChecked?: boolean
  indeterminate?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  labelPosition?: 'left' | 'right'
  id?: string
  className?: string
}

export function Checkbox({
  label,
  checked,
  defaultChecked = false,
  indeterminate = false,
  onChange,
  disabled,
  labelPosition = 'right',
  id,
  className,
}: CheckboxProps) {
  const [internal, setInternal] = React.useState(defaultChecked)
  const isControlled = checked !== undefined
  const isChecked = isControlled ? checked : internal
  const boxId = id ?? `yolo-checkbox-${Math.random().toString(36).slice(2)}`

  const toggle = () => {
    if (disabled) return
    if (!isControlled) setInternal(!isChecked)
    onChange?.(!isChecked)
  }

  const box = (
    <button
      role="checkbox"
      id={boxId}
      aria-checked={indeterminate ? 'mixed' : isChecked}
      disabled={disabled}
      onClick={toggle}
      className={cn(
        'w-6 h-6 rounded-md shrink-0 border-2 flex items-center justify-center',
        'transition-colors duration-[var(--yolo-duration-fast)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
        isChecked || indeterminate ? 'bg-primary border-primary' : 'bg-background border-border',
        className,
      )}
    >
      {indeterminate ? (
        <span className="w-4 h-0.4 rounded-full bg-primary-foreground" />
      ) : isChecked ? (
        <CheckIcon className="w-4 h-4 text-primary-foreground" />
      ) : null}
    </button>
  )

  if (!label) return box

  return (
    <div className={cn('inline-flex items-center gap-3', disabled && 'opacity-50', className)}>
      {labelPosition === 'left' && (
        <label htmlFor={boxId} className="text-sm font-medium text-foreground cursor-pointer select-none">
          {label}
        </label>
      )}
      {box}
      {labelPosition === 'right' && (
        <label htmlFor={boxId} className="text-sm font-medium text-foreground cursor-pointer select-none">
          {label}
        </label>
      )}
    </div>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}
