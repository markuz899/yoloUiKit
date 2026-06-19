import React from 'react'
import { cn } from '../../utils/cn'

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Valore corrente (0–max) */
  value: number
  max?: number
  tone?: 'primary' | 'success' | 'warning' | 'destructive'
  /** Mostra la percentuale a destra */
  showValue?: boolean
  label?: string
}

const toneClass: Record<NonNullable<ProgressProps['tone']>, string> = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  destructive: 'bg-destructive',
}

export function Progress({ value, max = 100, tone = 'primary', showValue, label, className, ...props }: ProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={cn('w-full', className)} {...props}>
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1">
          {label && <span className="text-sm font-medium text-foreground">{label}</span>}
          {showValue && <span className="text-sm font-medium text-muted">{Math.round(pct)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className="h-2 w-full rounded-full bg-surface overflow-hidden"
      >
        <div
          className={cn('h-full rounded-full transition-[width] duration-[var(--yolo-duration-normal)]', toneClass[tone])}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
