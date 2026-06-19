import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}', './.storybook/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand
        primary: {
          DEFAULT: 'var(--yolo-color-primary)',
          hover: 'var(--yolo-color-primary-hover)',
          foreground: 'var(--yolo-color-primary-foreground)',
        },
        secondary: {
          DEFAULT: 'var(--yolo-color-secondary)',
          hover: 'var(--yolo-color-secondary-hover)',
          foreground: 'var(--yolo-color-secondary-foreground)',
        },
        destructive: {
          DEFAULT: 'var(--yolo-color-destructive)',
          foreground: 'var(--yolo-color-destructive-foreground)',
        },
        success: {
          DEFAULT: 'var(--yolo-color-success)',
          foreground: 'var(--yolo-color-success-foreground)',
        },
        warning: {
          DEFAULT: 'var(--yolo-color-warning)',
          foreground: 'var(--yolo-color-warning-foreground)',
        },
        // Surface
        background: 'var(--yolo-color-background)',
        surface: 'var(--yolo-color-surface)',
        border: 'var(--yolo-color-border)',
        // Text
        foreground: 'var(--yolo-color-foreground)',
        muted: 'var(--yolo-color-muted)',
      },
      fontFamily: {
        sans: ['var(--yolo-font-family-sans)', 'sans-serif'],
        mono: ['var(--yolo-font-family-mono)', 'monospace'],
      },
      fontSize: {
        xs: 'var(--yolo-font-size-xs)',
        sm: 'var(--yolo-font-size-sm)',
        base: 'var(--yolo-font-size-base)',
        lg: 'var(--yolo-font-size-lg)',
        xl: 'var(--yolo-font-size-xl)',
        '2xl': 'var(--yolo-font-size-2xl)',
        '3xl': 'var(--yolo-font-size-3xl)',
      },
      borderRadius: {
        sm: 'var(--yolo-radius-sm)',
        DEFAULT: 'var(--yolo-radius-md)',
        md: 'var(--yolo-radius-md)',
        lg: 'var(--yolo-radius-lg)',
        xl: 'var(--yolo-radius-xl)',
        full: 'var(--yolo-radius-full)',
      },
      spacing: {
        '1': 'var(--yolo-spacing-1)',
        '2': 'var(--yolo-spacing-2)',
        '3': 'var(--yolo-spacing-3)',
        '4': 'var(--yolo-spacing-4)',
        '5': 'var(--yolo-spacing-5)',
        '6': 'var(--yolo-spacing-6)',
        '8': 'var(--yolo-spacing-8)',
        '10': 'var(--yolo-spacing-10)',
        '12': 'var(--yolo-spacing-12)',
        '16': 'var(--yolo-spacing-16)',
      },
      boxShadow: {
        sm: 'var(--yolo-shadow-sm)',
        DEFAULT: 'var(--yolo-shadow-md)',
        md: 'var(--yolo-shadow-md)',
        lg: 'var(--yolo-shadow-lg)',
      },
      transitionDuration: {
        DEFAULT: 'var(--yolo-duration-normal)',
        fast: 'var(--yolo-duration-fast)',
        slow: 'var(--yolo-duration-slow)',
      },
    },
  },
  plugins: [],
}

export default config
