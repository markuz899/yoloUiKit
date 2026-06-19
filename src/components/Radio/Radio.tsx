import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Figma specs (radio btn NEW):
 * - size: 24×24px, two ellipses (outer ring + inner dot)
 * - Active=true, Color=blue: outer border #4a90e2, inner dot #4a90e2
 * - Active=false: outer border #c7d2df, no inner dot
 * - Active=true, Color=white: outer border #fff, inner dot #fff
 *
 * radio label NEW: radio + label, gap=12px
 * radio list NEW: stacked group of radio labels
 */

// ─── Single Radio Button ─────────────────────

export interface RadioProps {
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  color?: 'blue' | 'white'
  id?: string
  className?: string
}

export function RadioButton({ checked, defaultChecked = false, onChange, disabled, color = 'blue', id, className }: RadioProps) {
  const [internal, setInternal] = React.useState(defaultChecked)
  const isControlled = checked !== undefined
  const isActive = isControlled ? checked : internal
  const radioId = id ?? `yolo-radio-${Math.random().toString(36).slice(2)}`

  const handle = () => {
    if (disabled || isActive) return
    if (!isControlled) setInternal(true)
    onChange?.(true)
  }

  return (
    <button
      role="radio"
      id={radioId}
      aria-checked={isActive}
      disabled={disabled}
      onClick={handle}
      className={cn(
        'w-6 h-6 rounded-full shrink-0 border-2 flex items-center justify-center',
        'transition-colors duration-[var(--yolo-duration-fast)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
        isActive && color === 'blue' && 'border-primary',
        isActive && color === 'white' && 'border-white',
        !isActive && 'border-border',
        className,
      )}
    >
      {isActive && (
        <span
          className={cn(
            'w-3 h-3 rounded-full',
            color === 'blue' ? 'bg-primary' : 'bg-white',
          )}
        />
      )}
    </button>
  )
}

// ─── Radio with Label ────────────────────────

export interface RadioLabelProps {
  label: string
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  color?: 'blue' | 'white'
  labelPosition?: 'left' | 'right'
  id?: string
  className?: string
}

export function RadioLabel({
  label,
  checked,
  defaultChecked,
  onChange,
  disabled,
  color = 'blue',
  labelPosition = 'right',
  id,
  className,
}: RadioLabelProps) {
  const radioId = id ?? `yolo-radio-${Math.random().toString(36).slice(2)}`

  return (
    <div className={cn('inline-flex items-center gap-3 cursor-pointer', disabled && 'opacity-50 cursor-not-allowed', className)}>
      {labelPosition === 'left' && (
        <label htmlFor={radioId} className="text-sm font-medium text-foreground cursor-pointer">
          {label}
        </label>
      )}
      <RadioButton
        id={radioId}
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={onChange}
        disabled={disabled}
        color={color}
      />
      {labelPosition === 'right' && (
        <label htmlFor={radioId} className="text-sm font-medium text-foreground cursor-pointer">
          {label}
        </label>
      )}
    </div>
  )
}

// ─── Radio Group ─────────────────────────────

export interface RadioOption {
  value: string
  label: string
  disabled?: boolean
}

export interface RadioGroupProps {
  options: RadioOption[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  color?: 'blue' | 'white'
  labelPosition?: 'left' | 'right'
  className?: string
}

export function RadioGroup({
  options,
  value,
  defaultValue,
  onChange,
  color = 'blue',
  labelPosition = 'right',
  className,
}: RadioGroupProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? '')
  const isControlled = value !== undefined
  const selected = isControlled ? value : internal

  return (
    <div role="radiogroup" className={cn('flex flex-col gap-3', className)}>
      {options.map((opt) => (
        <RadioLabel
          key={opt.value}
          label={opt.label}
          checked={selected === opt.value}
          onChange={() => {
            if (!isControlled) setInternal(opt.value)
            onChange?.(opt.value)
          }}
          disabled={opt.disabled}
          color={color}
          labelPosition={labelPosition}
        />
      ))}
    </div>
  )
}
