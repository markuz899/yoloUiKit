import React from 'react'
import { cn } from '../../utils/cn'

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
  page: number
  total: number
  onPageChange: (page: number) => void
  /** Pagine adiacenti mostrate attorno a quella corrente */
  siblings?: number
}

/** Costruisce la sequenza di pagine con ellissi (es. 1 … 4 5 6 … 20). */
function buildRange(page: number, total: number, siblings: number): (number | 'dots')[] {
  const range: (number | 'dots')[] = []
  const start = Math.max(2, page - siblings)
  const end = Math.min(total - 1, page + siblings)

  range.push(1)
  if (start > 2) range.push('dots')
  for (let i = start; i <= end; i++) range.push(i)
  if (end < total - 1) range.push('dots')
  if (total > 1) range.push(total)

  return range
}

export function Pagination({ page, total, onPageChange, siblings = 1, className, ...props }: PaginationProps) {
  if (total <= 1) return null
  const pages = buildRange(page, total, siblings)

  const go = (p: number) => {
    const next = Math.min(total, Math.max(1, p))
    if (next !== page) onPageChange(next)
  }

  return (
    <nav aria-label="Paginazione" className={cn('flex items-center gap-1', className)} {...props}>
      <ArrowButton direction="prev" disabled={page === 1} onClick={() => go(page - 1)} />
      {pages.map((p, i) =>
        p === 'dots' ? (
          <span key={`dots-${i}`} className="px-2 text-muted select-none">…</span>
        ) : (
          <button
            key={p}
            aria-current={p === page ? 'page' : undefined}
            onClick={() => go(p)}
            className={cn(
              'min-w-9 h-9 px-2 rounded-md text-sm font-semibold',
              'transition-colors duration-[var(--yolo-duration-fast)] cursor-pointer',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              p === page
                ? 'bg-primary text-primary-foreground'
                : 'text-foreground hover:bg-surface',
            )}
          >
            {p}
          </button>
        ),
      )}
      <ArrowButton direction="next" disabled={page === total} onClick={() => go(page + 1)} />
    </nav>
  )
}

function ArrowButton({ direction, disabled, onClick }: { direction: 'prev' | 'next'; disabled: boolean; onClick: () => void }) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Pagina precedente' : 'Pagina successiva'}
      className={cn(
        'w-9 h-9 flex items-center justify-center rounded-md text-foreground',
        'transition-colors duration-[var(--yolo-duration-fast)] cursor-pointer',
        'hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
      )}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={direction === 'prev' ? 'M15 18l-6-6 6-6' : 'M9 18l6-6-6-6'} />
      </svg>
    </button>
  )
}
