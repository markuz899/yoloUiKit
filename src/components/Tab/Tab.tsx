import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Figma specs (tab pagina NEW + tab navigation NEW):
 * - h=48px layout VERTICAL, gap=8
 * - active: text #4a90e2 (or #364b69 depending on color), bottom line 2px solid
 * - inactive: text #94a0af (muted), no line
 * - Color=blue: active line #4a90e2
 * - Color=white: active line #ffffff
 * - Size=big: 245×80px with padding 8px
 */

// ─── Context ──────────────────────────────────

interface TabContextValue {
  selected: string
  onSelect: (value: string) => void
  color: 'blue' | 'white'
}

const TabContext = React.createContext<TabContextValue | null>(null)

function useTabContext() {
  const ctx = React.useContext(TabContext)
  if (!ctx) throw new Error('Tab components must be used inside <TabGroup>')
  return ctx
}

// ─── TabGroup (root) ─────────────────────────

export interface TabGroupProps {
  defaultValue?: string
  value?: string
  onValueChange?: (value: string) => void
  color?: 'blue' | 'white'
  children: React.ReactNode
  className?: string
}

export function TabGroup({ defaultValue = '', value, onValueChange, color = 'blue', children, className }: TabGroupProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const isControlled = value !== undefined
  const selected = isControlled ? value : internal

  const onSelect = (val: string) => {
    if (!isControlled) setInternal(val)
    onValueChange?.(val)
  }

  return (
    <TabContext.Provider value={{ selected, onSelect, color }}>
      <div className={cn('flex flex-col w-full', className)}>
        {children}
      </div>
    </TabContext.Provider>
  )
}

// ─── TabList ─────────────────────────────────

export interface TabListProps {
  children: React.ReactNode
  className?: string
}

export function TabList({ children, className }: TabListProps) {
  return (
    <div role="tablist" className={cn('flex items-end gap-6 border-b border-border', className)}>
      {children}
    </div>
  )
}

// ─── Tab ─────────────────────────────────────

export interface TabProps {
  value: string
  children: React.ReactNode
  icon?: React.ReactNode
  size?: 'medium' | 'big'
  disabled?: boolean
  className?: string
}

export function Tab({ value, children, icon, size = 'medium', disabled, className }: TabProps) {
  const { selected, onSelect, color } = useTabContext()
  const isActive = selected === value

  return (
    <button
      role="tab"
      aria-selected={isActive}
      disabled={disabled}
      onClick={() => !disabled && onSelect(value)}
      className={cn(
        'flex flex-col items-center justify-between gap-2 shrink-0',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 rounded-t-sm',
        'transition-colors duration-[var(--yolo-duration-fast)]',
        'disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer',
        size === 'medium' && 'h-12 pb-2',
        size === 'big' && 'h-20 p-2 min-w-[130px]',
        className,
      )}
    >
      {/* Label row */}
      <span className={cn(
        'flex items-center gap-2 font-semibold text-sm',
        isActive && color === 'blue' && 'text-primary',
        isActive && color === 'white' && 'text-white',
        !isActive && 'text-muted',
      )}>
        {icon && <span className="w-5 h-5">{icon}</span>}
        {children}
      </span>

      {/* Active underline */}
      <span className={cn(
        'w-full h-0.5 rounded-full transition-colors duration-[var(--yolo-duration-fast)]',
        isActive && color === 'blue' && 'bg-primary',
        isActive && color === 'white' && 'bg-white',
        !isActive && 'bg-transparent',
      )} />
    </button>
  )
}

// ─── TabPanel ────────────────────────────────

export interface TabPanelProps {
  value: string
  children: React.ReactNode
  className?: string
}

export function TabPanel({ value, children, className }: TabPanelProps) {
  const { selected } = useTabContext()
  if (selected !== value) return null

  return (
    <div role="tabpanel" className={cn('py-4', className)}>
      {children}
    </div>
  )
}
