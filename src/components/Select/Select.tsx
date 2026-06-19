import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Figma specs (select NEW):
 * - 280×48px, radius=12, border 1px #c7d2df
 * - Status: empty, empty locked, selected, selected locked, drop down, drop down selected, empty error
 * - drop down: radius=12, expands with list items below input
 * - chevron icon on right
 */

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps {
  options: SelectOption[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  placeholder?: string
  label?: string
  error?: string
  disabled?: boolean
  id?: string
  className?: string
}

export function Select({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = 'Seleziona...',
  label,
  error,
  disabled,
  id,
  className,
}: SelectProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? '')
  const [open, setOpen] = React.useState(false)
  const isControlled = value !== undefined
  const selected = isControlled ? value : internal
  const selectId = id ?? `yolo-select-${Math.random().toString(36).slice(2)}`
  const ref = React.useRef<HTMLDivElement>(null)

  const selectedOption = options.find(o => o.value === selected)

  // Close on outside click
  React.useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSelect = (opt: SelectOption) => {
    if (opt.disabled) return
    if (!isControlled) setInternal(opt.value)
    onChange?.(opt.value)
    setOpen(false)
  }

  return (
    <div className={cn('flex flex-col gap-1 w-full', className)} ref={ref}>
      {label && (
        <label htmlFor={selectId} className="text-sm font-semibold text-foreground mb-1">
          {label}
        </label>
      )}

      <div className="relative">
        {/* Trigger */}
        <button
          id={selectId}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          disabled={disabled}
          onClick={() => !disabled && setOpen(!open)}
          className={cn(
            'w-full h-12 flex items-center justify-between px-4 rounded-md',
            'border border-border bg-background text-base font-medium',
            'transition-colors duration-[var(--yolo-duration-fast)]',
            'focus-visible:outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20',
            open && 'border-primary ring-2 ring-primary/20',
            error && 'border-destructive focus-visible:ring-destructive/20',
            disabled && 'bg-surface cursor-not-allowed opacity-75',
            !selectedOption && 'text-muted',
          )}
        >
          <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
          <ChevronIcon
            className={cn(
              'shrink-0 w-5 h-5 text-muted transition-transform duration-[var(--yolo-duration-normal)]',
              open && 'rotate-180',
            )}
          />
        </button>

        {/* Dropdown */}
        {open && (
          <ul
            role="listbox"
            className={cn(
              'absolute z-50 top-full mt-1 w-full',
              'bg-background border border-border rounded-md shadow-md',
              'overflow-y-auto max-h-60',
              'py-1',
            )}
          >
            {options.map(opt => (
              <li
                key={opt.value}
                role="option"
                aria-selected={selected === opt.value}
                onClick={() => handleSelect(opt)}
                className={cn(
                  'flex items-center px-4 py-3 text-sm font-medium cursor-pointer',
                  'transition-colors duration-[var(--yolo-duration-fast)]',
                  selected === opt.value
                    ? 'bg-secondary text-primary'
                    : 'text-foreground hover:bg-surface',
                  opt.disabled && 'text-muted cursor-not-allowed',
                )}
              >
                {opt.label}
                {selected === opt.value && <CheckIcon className="ml-auto w-4 h-4 text-primary" />}
              </li>
            ))}
          </ul>
        )}
      </div>

      {error && (
        <p className="text-xs text-destructive mt-1 font-semibold" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

// ─── Internal icons ───────────────────────────

function ChevronIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  )
}
