import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Figma specs (toggle btn NEW):
 * - size: 40×24px, radius=24 (pill)
 * - Active=true, Color=blue: bg #4a90e2
 * - Active=false: bg #c7d2df
 * - Knob: white circle, absolute positioned
 *
 * switch label NEW: toggle + label, gap=12px
 */

export interface ToggleProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  label?: string
  labelPosition?: 'left' | 'right'
  color?: 'blue' | 'white'
  id?: string
  className?: string
}

export function Toggle({
  checked,
  defaultChecked = false,
  onChange,
  disabled,
  label,
  labelPosition = 'right',
  color = 'blue',
  id,
  className,
}: ToggleProps) {
  const [internalChecked, setInternalChecked] = React.useState(defaultChecked)
  const isControlled = checked !== undefined
  const isActive = isControlled ? checked : internalChecked
  const toggleId = id ?? `yolo-toggle-${Math.random().toString(36).slice(2)}`

  const handleChange = () => {
    if (disabled) return
    const next = !isActive
    if (!isControlled) setInternalChecked(next)
    onChange?.(next)
  }

  const track = (
    <button
      role="switch"
      aria-checked={isActive}
      aria-labelledby={label ? `${toggleId}-label` : undefined}
      disabled={disabled}
      onClick={handleChange}
      className={cn(
        'relative inline-flex items-center w-10 h-6 rounded-full shrink-0',
        'transition-colors duration-[var(--yolo-duration-normal)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
        isActive && color === 'blue' && 'bg-primary',
        isActive && color === 'white' && 'bg-white border border-border',
        !isActive && 'bg-[#c7d2df]',
        className,
      )}
    >
      <span
        className={cn(
          'absolute top-0.5 w-5 h-5 rounded-full shadow-sm',
          'transition-transform duration-[var(--yolo-duration-normal)]',
          isActive ? 'translate-x-4' : 'translate-x-0.5',
          color === 'white' && isActive ? 'bg-primary' : 'bg-white',
        )}
      />
    </button>
  )

  if (!label) return track

  return (
    <div className="inline-flex items-center gap-3">
      {labelPosition === 'left' && (
        <span id={`${toggleId}-label`} className="text-sm font-medium text-foreground">
          {label}
        </span>
      )}
      {track}
      {labelPosition === 'right' && (
        <span id={`${toggleId}-label`} className="text-sm font-medium text-foreground">
          {label}
        </span>
      )}
    </div>
  )
}
