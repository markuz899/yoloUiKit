import type { YoloTheme, ResolvedYoloTheme } from './types'
import { defaultTheme } from './defaultTheme'

type CSSVarMap = Record<string, string>

/**
 * Deep merge: consumer theme overrides default theme.
 */
function deepMerge<T extends object>(base: T, override?: Partial<T>): T {
  if (!override) return base
  const result = { ...base }
  for (const key in override) {
    const k = key as keyof T
    if (
      override[k] !== undefined &&
      typeof override[k] === 'object' &&
      !Array.isArray(override[k]) &&
      typeof base[k] === 'object'
    ) {
      result[k] = deepMerge(base[k] as object, override[k] as object) as T[typeof k]
    } else if (override[k] !== undefined) {
      result[k] = override[k] as T[typeof k]
    }
  }
  return result
}

/**
 * Converts a resolved YoloTheme into a flat CSS variable map.
 * All vars are prefixed with --yolo-
 */
export function themeToCSSVars(theme: ResolvedYoloTheme): CSSVarMap {
  const vars: CSSVarMap = {}

  // Colors
  const { colors } = theme
  const colorGroups = ['primary', 'secondary', 'destructive', 'success', 'warning'] as const
  for (const group of colorGroups) {
    const scale = colors[group]
    vars[`--yolo-color-${group}`] = scale.DEFAULT
    if (scale.hover) vars[`--yolo-color-${group}-hover`] = scale.hover
    if (scale.foreground) vars[`--yolo-color-${group}-foreground`] = scale.foreground
  }
  vars['--yolo-color-background'] = colors.background
  vars['--yolo-color-surface'] = colors.surface
  vars['--yolo-color-border'] = colors.border
  vars['--yolo-color-foreground'] = colors.foreground
  vars['--yolo-color-muted'] = colors.muted

  // Typography – font family
  if (theme.typography.fontFamily?.sans)
    vars['--yolo-font-family-sans'] = theme.typography.fontFamily.sans
  if (theme.typography.fontFamily?.mono)
    vars['--yolo-font-family-mono'] = theme.typography.fontFamily.mono

  // Typography – font size
  const sizes = theme.typography.fontSize ?? {}
  for (const [key, value] of Object.entries(sizes)) {
    if (value) vars[`--yolo-font-size-${key}`] = value
  }

  // Typography – font weight
  const weights = theme.typography.fontWeight ?? {}
  for (const [key, value] of Object.entries(weights)) {
    if (value) vars[`--yolo-font-weight-${key}`] = value
  }

  // Typography – line height
  const lineHeights = theme.typography.lineHeight ?? {}
  for (const [key, value] of Object.entries(lineHeights)) {
    if (value) vars[`--yolo-line-height-${key}`] = value
  }

  // Spacing
  const spacing = theme.spacing ?? {}
  for (const [key, value] of Object.entries(spacing)) {
    if (value) vars[`--yolo-spacing-${key}`] = value
  }

  // Radius
  const radius = theme.radius ?? {}
  for (const [key, value] of Object.entries(radius)) {
    if (value) vars[`--yolo-radius-${key}`] = value
  }

  // Shadow
  const shadow = theme.shadow ?? {}
  for (const [key, value] of Object.entries(shadow)) {
    if (value) vars[`--yolo-shadow-${key}`] = value
  }

  // Duration
  const duration = theme.duration ?? {}
  for (const [key, value] of Object.entries(duration)) {
    if (value) vars[`--yolo-duration-${key}`] = value
  }

  return vars
}

/**
 * Returns the resolved theme (default merged with consumer overrides)
 * and the corresponding CSS variable map.
 */
export function resolveTheme(partialTheme?: YoloTheme): {
  theme: ResolvedYoloTheme
  cssVars: CSSVarMap
} {
  const theme = deepMerge(defaultTheme, partialTheme) as ResolvedYoloTheme
  const cssVars = themeToCSSVars(theme)
  return { theme, cssVars }
}
