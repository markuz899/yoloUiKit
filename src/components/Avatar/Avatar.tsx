import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../utils/cn'

const avatarVariants = cva(
  'relative inline-flex items-center justify-center shrink-0 rounded-full overflow-hidden bg-secondary text-secondary-foreground font-semibold select-none',
  {
    variants: {
      size: {
        sm: 'w-8 h-8 text-xs',
        md: 'w-10 h-10 text-sm',
        lg: 'w-12 h-12 text-base',
        xl: 'w-16 h-16 text-lg',
      },
    },
    defaultVariants: { size: 'md' },
  },
)

export interface AvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {
  src?: string
  alt?: string
  /** Nome usato per generare le iniziali quando manca l'immagine */
  name?: string
  /** Pallino di stato in basso a destra */
  status?: 'online' | 'offline' | 'busy'
}

const statusColor: Record<NonNullable<AvatarProps['status']>, string> = {
  online: 'bg-success',
  offline: 'bg-muted',
  busy: 'bg-destructive',
}

export function Avatar({ className, size, src, alt, name, status, ...props }: AvatarProps) {
  const [failed, setFailed] = React.useState(false)
  const initials = name
    ? name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase()).join('')
    : null

  return (
    <span className={cn(avatarVariants({ size }), className)} {...props}>
      {src && !failed ? (
        <img src={src} alt={alt ?? name ?? ''} onError={() => setFailed(true)} className="w-full h-full object-cover" />
      ) : initials ? (
        <span>{initials}</span>
      ) : (
        <UserIcon className="w-1/2 h-1/2 text-muted" />
      )}

      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 block rounded-full ring-2 ring-background',
            'w-1/4 h-1/4',
            statusColor[status],
          )}
          aria-label={status}
        />
      )}
    </span>
  )
}

function UserIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5z" />
    </svg>
  )
}
