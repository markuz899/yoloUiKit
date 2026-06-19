// Descriptive map of every editable token in YoloTheme.
// Used by the editor to render the right input widget per token.

export type TokenInputKind = 'color' | 'text'

export interface TokenDef {
  /** Path inside YoloTheme, e.g. ['colors', 'primary', 'DEFAULT'] */
  path: string[]
  /** Human-readable label rendered in the editor */
  label: string
  kind: TokenInputKind
}

export interface TokenSection {
  id: string
  title: string
  groups: { title?: string; tokens: TokenDef[] }[]
}

const colorScale = (group: string, label: string): TokenDef[] => [
  { path: ['colors', group, 'DEFAULT'], label: `${label} • base`, kind: 'color' },
  { path: ['colors', group, 'hover'], label: `${label} • hover`, kind: 'color' },
  { path: ['colors', group, 'foreground'], label: `${label} • foreground`, kind: 'color' },
]

export const SECTIONS: TokenSection[] = [
  {
    id: 'colors',
    title: 'Colors',
    groups: [
      { title: 'Primary', tokens: colorScale('primary', 'Primary') },
      { title: 'Secondary', tokens: colorScale('secondary', 'Secondary') },
      { title: 'Destructive', tokens: colorScale('destructive', 'Destructive') },
      { title: 'Success', tokens: colorScale('success', 'Success') },
      { title: 'Warning', tokens: colorScale('warning', 'Warning') },
      {
        title: 'Surface',
        tokens: [
          { path: ['colors', 'background'], label: 'Background', kind: 'color' },
          { path: ['colors', 'surface'], label: 'Surface', kind: 'color' },
          { path: ['colors', 'border'], label: 'Border', kind: 'color' },
          { path: ['colors', 'foreground'], label: 'Foreground', kind: 'color' },
          { path: ['colors', 'muted'], label: 'Muted', kind: 'color' },
        ],
      },
    ],
  },
  {
    id: 'typography',
    title: 'Typography',
    groups: [
      {
        title: 'Font family',
        tokens: [
          { path: ['typography', 'fontFamily', 'sans'], label: 'Sans', kind: 'text' },
          { path: ['typography', 'fontFamily', 'mono'], label: 'Mono', kind: 'text' },
        ],
      },
      {
        title: 'Font size',
        tokens: (['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl'] as const).map((k) => ({
          path: ['typography', 'fontSize', k],
          label: k,
          kind: 'text' as const,
        })),
      },
      {
        title: 'Font weight',
        tokens: (['normal', 'medium', 'semibold', 'bold'] as const).map((k) => ({
          path: ['typography', 'fontWeight', k],
          label: k,
          kind: 'text' as const,
        })),
      },
      {
        title: 'Line height',
        tokens: (['tight', 'normal', 'relaxed'] as const).map((k) => ({
          path: ['typography', 'lineHeight', k],
          label: k,
          kind: 'text' as const,
        })),
      },
    ],
  },
  {
    id: 'spacing',
    title: 'Spacing',
    groups: [
      {
        tokens: (['1', '2', '3', '4', '5', '6', '8', '10', '12', '16'] as const).map((k) => ({
          path: ['spacing', k],
          label: k,
          kind: 'text' as const,
        })),
      },
    ],
  },
  {
    id: 'radius',
    title: 'Radius',
    groups: [
      {
        tokens: (['sm', 'md', 'lg', 'xl', 'full'] as const).map((k) => ({
          path: ['radius', k],
          label: k,
          kind: 'text' as const,
        })),
      },
    ],
  },
  {
    id: 'shadow',
    title: 'Shadow',
    groups: [
      {
        tokens: (['sm', 'md', 'lg'] as const).map((k) => ({
          path: ['shadow', k],
          label: k,
          kind: 'text' as const,
        })),
      },
    ],
  },
  {
    id: 'duration',
    title: 'Duration',
    groups: [
      {
        tokens: (['fast', 'normal', 'slow'] as const).map((k) => ({
          path: ['duration', k],
          label: k,
          kind: 'text' as const,
        })),
      },
    ],
  },
]

export function getTokenValue(theme: unknown, path: string[]): string {
  let cursor: unknown = theme
  for (const key of path) {
    if (typeof cursor !== 'object' || cursor === null) return ''
    cursor = (cursor as Record<string, unknown>)[key]
  }
  return typeof cursor === 'string' ? cursor : ''
}
