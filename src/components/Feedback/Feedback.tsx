import React from 'react'
import { cn } from '../../utils/cn'

/**
 * Figma specs (Feedback component set):
 * - h=40px, radius=12, padding: 4px 10px, gap=8px
 * - Type=Error:         bg #fff3f0, border-left accent #d83f0d
 * - Type=High warning:  bg #fff3f0, border-left accent #ff7448
 * - Type=Light warning: bg #f3eed9, border-left accent #edbd14
 * - Type=Confirm:       bg #def2e0, border-left accent #11db25
 * All have icon + text, font Quicksand
 */

export type FeedbackType = 'error' | 'high-warning' | 'light-warning' | 'confirm'

export interface FeedbackProps extends React.HTMLAttributes<HTMLDivElement> {
  type: FeedbackType
  message: string
  onClose?: () => void
}

const config: Record<FeedbackType, { bg: string; accent: string; icon: React.ReactNode }> = {
  error: {
    bg: 'bg-[#fff3f0]',
    accent: 'border-l-[#d83f0d]',
    icon: <ErrorIcon />,
  },
  'high-warning': {
    bg: 'bg-[#fff3f0]',
    accent: 'border-l-[#ff7448]',
    icon: <WarningIcon color="#ff7448" />,
  },
  'light-warning': {
    bg: 'bg-[#f3eed9]',
    accent: 'border-l-[#edbd14]',
    icon: <WarningIcon color="#edbd14" />,
  },
  confirm: {
    bg: 'bg-[#def2e0]',
    accent: 'border-l-[#11db25]',
    icon: <SuccessIcon />,
  },
}

export function Feedback({ type, message, onClose, className, ...props }: FeedbackProps) {
  const { bg, accent, icon } = config[type]

  return (
    <div
      role="alert"
      className={cn(
        'flex items-center gap-2 min-h-[40px] rounded-xl border-l-4 px-3 py-1',
        bg,
        accent,
        className,
      )}
      {...props}
    >
      <span className="shrink-0">{icon}</span>
      <p className="text-sm font-medium text-foreground flex-1">{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Chiudi"
          className="shrink-0 text-muted hover:text-foreground transition-colors ml-1"
        >
          <CloseIcon />
        </button>
      )}
    </div>
  )
}

// ─── Internal icons ───────────────────────────

function ErrorIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="#d83f0d" strokeWidth="2" />
      <path d="M12 7v6M12 17h.01" stroke="#d83f0d" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function WarningIcon({ color }: { color: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 9v4M12 17h.01" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function SuccessIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="#11db25" strokeWidth="2" />
      <path d="M9 12l2 2 4-4" stroke="#11db25" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
