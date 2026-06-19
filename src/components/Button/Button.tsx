import React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../utils/cn'

/**
 * Figma specs:
 * - btn primary NEW: bg #4a90e2, h=48px, radius=48 (pill), font Quicksand 700 16px UPPERCASE
 * - btn secondary NEW: border #4a90e2, bg transparent, text #4a90e2
 * - btn txt NEW: no bg, text #4a90e2, can be underlined
 * - action btn NEW: circular icon button
 * - disabled: bg #c7d2df
 * - sizes: large=300px, medium=250px, small=200px (width), all h=48px
 */

const buttonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2',
    'font-bold tracking-wide select-none cursor-pointer',
    'border border-transparent',
    'transition-all duration-[var(--yolo-duration-normal)]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
    'disabled:pointer-events-none',
    'uppercase text-[16px] leading-[18px]',
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-primary text-primary-foreground rounded-full',
          'hover:bg-primary-hover',
          'disabled:bg-[#c7d2df]',
        ],
        secondary: [
          'bg-transparent text-primary border-primary rounded-full',
          'hover:bg-secondary',
          'disabled:border-[#c7d2df] disabled:text-[#c7d2df]',
        ],
        white: [
          'bg-white text-primary rounded-full',
          'hover:bg-secondary',
          'shadow-sm',
          'disabled:text-[#c7d2df]',
        ],
        text: [
          'bg-transparent text-primary',
          'hover:opacity-80',
          'normal-case text-[16px]',
          'disabled:text-[#c7d2df]',
        ],
        'text-underlined': [
          'bg-transparent text-primary underline underline-offset-2',
          'hover:opacity-80',
          'normal-case text-[16px]',
          'disabled:text-[#c7d2df]',
        ],
      },
      size: {
        large: 'w-[300px] h-12 px-6',
        medium: 'w-[250px] h-12 px-5',
        small: 'w-[200px] h-12 px-4',
        icon: 'w-12 h-12 p-0 rounded-full',
        auto: 'h-12 px-6',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'medium',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading = false, leftIcon, rightIcon, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {loading ? <Spinner /> : leftIcon}
        {children}
        {!loading && rightIcon}
      </button>
    )
  },
)
Button.displayName = 'Button'

function Spinner() {
  return (
    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  )
}
