import type { YoloTheme } from './types'

export const defaultTheme: Required<YoloTheme> = {
  colors: {
    primary: {
      DEFAULT: '#4a90e2',
      hover: '#357abd',
      foreground: '#ffffff',
    },
    secondary: {
      DEFAULT: '#e7f3ff',
      hover: '#d0e8ff',
      foreground: '#364b69',
    },
    destructive: {
      DEFAULT: '#d83f0d',
      foreground: '#ffffff',
    },
    success: {
      DEFAULT: '#11db25',
      foreground: '#ffffff',
    },
    warning: {
      DEFAULT: '#edbd14',
      foreground: '#ffffff',
    },
    background: '#ffffff',
    surface: '#f1f1f1',
    border: '#c7d2df',
    foreground: '#364b69',
    muted: '#94a0af',
  },
  typography: {
    fontFamily: {
      sans: 'Quicksand, sans-serif',
      mono: 'JetBrains Mono, monospace',
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
    },
    fontWeight: {
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
    },
    lineHeight: {
      tight: '1.25',
      normal: '1.5',
      relaxed: '1.75',
    },
  },
  spacing: {
    '1': '0.25rem',
    '2': '0.5rem',
    '3': '0.75rem',
    '4': '1rem',
    '5': '1.25rem',
    '6': '1.5rem',
    '8': '2rem',
    '10': '2.5rem',
    '12': '3rem',
    '16': '4rem',
  },
  radius: {
    sm: '0.25rem',
    md: '0.75rem',    // 12px – input
    lg: '1rem',       // 16px – card
    xl: '1.5rem',
    full: '9999px',   // pill – button
  },
  shadow: {
    sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  },
  duration: {
    fast: '100ms',
    normal: '200ms',
    slow: '300ms',
  },
}
