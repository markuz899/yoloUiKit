import React, { createContext, useContext, useMemo } from 'react'
import type { YoloTheme } from './types'
import { resolveTheme } from './resolveTheme'

// ─────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────

interface YoloContextValue {
  theme: Required<YoloTheme>
}

const YoloContext = createContext<YoloContextValue | null>(null)

// ─────────────────────────────────────────────
// Provider
// ─────────────────────────────────────────────

export interface YoloProviderProps {
  /** Partial theme JSON – merged with the built-in default theme */
  theme?: YoloTheme
  /** CSS class applied to the wrapper div (optional) */
  className?: string
  children: React.ReactNode
}

/**
 * <YoloProvider> wraps your app (or a subtree) and injects all design tokens
 * as CSS custom properties on a scoped wrapper div.
 *
 * Usage:
 * ```tsx
 * import myTheme from './theme.json'
 * <YoloProvider theme={myTheme}>
 *   <App />
 * </YoloProvider>
 * ```
 */
export function YoloProvider({ theme: themeProp, className, children }: YoloProviderProps) {
  const { theme, cssVars } = useMemo(() => resolveTheme(themeProp), [themeProp])

  const style = useMemo(
    () => cssVars as React.CSSProperties,
    [cssVars],
  )

  return (
    <YoloContext.Provider value={{ theme }}>
      <div
        data-yolo-provider
        className={className}
        style={style}
      >
        {children}
      </div>
    </YoloContext.Provider>
  )
}

// ─────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────

/**
 * Access the resolved theme object from any component inside <YoloProvider>.
 */
export function useYoloTheme(): Required<YoloTheme> {
  const ctx = useContext(YoloContext)
  if (!ctx) {
    throw new Error('useYoloTheme must be used inside <YoloProvider>')
  }
  return ctx.theme
}
