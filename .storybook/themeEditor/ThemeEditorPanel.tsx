import React, { useState } from 'react'
import { SECTIONS, getTokenValue, type TokenDef } from './tokens'
import type { ThemeStateApi } from './useThemeState'

// All styles inline / scoped so they never depend on the theme being edited.
// If the user wipes the color tokens, the panel must stay readable.

const palette = {
  bg: '#1e1f23',
  bgSoft: '#26282d',
  border: '#3a3d44',
  text: '#e6e7ea',
  textMuted: '#9ba0aa',
  accent: '#5b9dff',
  danger: '#ff6b6b',
}

const styles: Record<string, React.CSSProperties> = {
  fab: {
    position: 'fixed',
    bottom: 20,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: '50%',
    border: 'none',
    background: palette.accent,
    color: '#fff',
    fontSize: 20,
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
    zIndex: 99999,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  panel: {
    position: 'fixed',
    bottom: 76,
    right: 20,
    width: 340,
    maxHeight: 'calc(100vh - 110px)',
    background: palette.bg,
    color: palette.text,
    border: `1px solid ${palette.border}`,
    borderRadius: 10,
    boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
    zIndex: 99998,
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    fontSize: 13,
    overflow: 'hidden',
  },
  header: {
    padding: '10px 12px',
    borderBottom: `1px solid ${palette.border}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  title: { fontWeight: 600, fontSize: 13 },
  actions: { display: 'flex', gap: 6 },
  btn: {
    background: palette.bgSoft,
    color: palette.text,
    border: `1px solid ${palette.border}`,
    borderRadius: 6,
    padding: '4px 8px',
    fontSize: 11,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  btnDanger: {
    background: 'transparent',
    color: palette.danger,
    border: `1px solid ${palette.danger}`,
    borderRadius: 6,
    padding: '4px 8px',
    fontSize: 11,
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  body: {
    overflowY: 'auto',
    padding: 4,
  },
  section: {
    borderBottom: `1px solid ${palette.border}`,
  },
  sectionHeader: {
    width: '100%',
    background: 'transparent',
    color: palette.text,
    border: 'none',
    padding: '10px 12px',
    fontSize: 12,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    fontFamily: 'inherit',
  },
  sectionBody: { padding: '4px 12px 12px 12px' },
  groupTitle: {
    fontSize: 10,
    color: palette.textMuted,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    margin: '10px 0 6px 0',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  label: {
    flex: '0 0 110px',
    fontSize: 11,
    color: palette.textMuted,
  },
  textInput: {
    flex: 1,
    background: palette.bgSoft,
    color: palette.text,
    border: `1px solid ${palette.border}`,
    borderRadius: 4,
    padding: '4px 6px',
    fontSize: 11,
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
    minWidth: 0,
  },
  colorRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  colorSwatch: {
    width: 24,
    height: 24,
    border: `1px solid ${palette.border}`,
    borderRadius: 4,
    padding: 0,
    background: 'transparent',
    cursor: 'pointer',
  },
  footer: {
    padding: 8,
    borderTop: `1px solid ${palette.border}`,
    fontSize: 10,
    color: palette.textMuted,
    textAlign: 'center',
  },
}

interface Props {
  api: ThemeStateApi
}

function TokenInput({
  token,
  value,
  onChange,
}: {
  token: TokenDef
  value: string
  onChange: (v: string) => void
}) {
  if (token.kind === 'color') {
    return (
      <div style={styles.colorRow}>
        <input
          type="color"
          value={value || '#000000'}
          onChange={(e) => onChange(e.target.value)}
          style={styles.colorSwatch}
          aria-label={token.label}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={styles.textInput}
          spellCheck={false}
        />
      </div>
    )
  }
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={styles.textInput}
      spellCheck={false}
    />
  )
}

export function ThemeEditorPanel({ api }: Props) {
  const [open, setOpen] = useState(false)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    colors: true,
  })

  const toggleSection = (id: string) =>
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <>
      <button
        type="button"
        style={styles.fab}
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle theme editor"
        title="Theme editor"
      >
        {open ? '×' : '🎨'}
      </button>
      {open && (
        <div style={styles.panel} role="dialog" aria-label="Theme editor">
          <div style={styles.header}>
            <span style={styles.title}>Theme editor</span>
            <div style={styles.actions}>
              <button type="button" style={styles.btn} onClick={api.download}>
                Download JSON
              </button>
              <button type="button" style={styles.btnDanger} onClick={api.reset}>
                Reset
              </button>
            </div>
          </div>
          <div style={styles.body}>
            {SECTIONS.map((section) => {
              const isOpen = openSections[section.id] ?? false
              return (
                <div key={section.id} style={styles.section}>
                  <button
                    type="button"
                    style={styles.sectionHeader}
                    onClick={() => toggleSection(section.id)}
                  >
                    <span>{section.title}</span>
                    <span style={{ color: palette.textMuted }}>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && (
                    <div style={styles.sectionBody}>
                      {section.groups.map((group, gi) => (
                        <div key={gi}>
                          {group.title && <div style={styles.groupTitle}>{group.title}</div>}
                          {group.tokens.map((token) => (
                            <div key={token.path.join('.')} style={styles.row}>
                              <label style={styles.label}>{token.label}</label>
                              <TokenInput
                                token={token}
                                value={getTokenValue(api.theme, token.path)}
                                onChange={(v) => api.setToken(token.path, v)}
                              />
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          <div style={styles.footer}>Persistito in localStorage</div>
        </div>
      )}
    </>
  )
}
