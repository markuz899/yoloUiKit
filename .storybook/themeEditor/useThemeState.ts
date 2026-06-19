import { useCallback, useEffect, useState } from 'react'
import { defaultTheme } from '../../src/theme/defaultTheme'
import type { YoloTheme } from '../../src/theme/types'

const STORAGE_KEY = 'yolo-storybook-theme'

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value))
}

function loadFromStorage(): YoloTheme {
  if (typeof window === 'undefined') return clone(defaultTheme)
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return clone(defaultTheme)
    const parsed = JSON.parse(raw)
    return { ...clone(defaultTheme), ...parsed }
  } catch {
    return clone(defaultTheme)
  }
}

export interface ThemeStateApi {
  theme: YoloTheme
  setToken: (path: string[], value: string) => void
  reset: () => void
  download: () => void
  importJson: (raw: string) => { ok: true } | { ok: false; error: string }
}

export function useThemeState(): ThemeStateApi {
  const [theme, setTheme] = useState<YoloTheme>(() => loadFromStorage())

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(theme))
    } catch {
      // ignore quota / private mode
    }
  }, [theme])

  const setToken = useCallback((path: string[], value: string) => {
    setTheme((prev) => {
      const next = clone(prev) as Record<string, unknown>
      let cursor: Record<string, unknown> = next
      for (let i = 0; i < path.length - 1; i++) {
        const key = path[i]
        if (typeof cursor[key] !== 'object' || cursor[key] === null) {
          cursor[key] = {}
        }
        cursor = cursor[key] as Record<string, unknown>
      }
      cursor[path[path.length - 1]] = value
      return next as YoloTheme
    })
  }, [])

  const reset = useCallback(() => {
    setTheme(clone(defaultTheme))
  }, [])

  const download = useCallback(() => {
    const blob = new Blob([JSON.stringify(theme, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'yolo-theme.json'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [theme])

  const importJson = useCallback((raw: string): { ok: true } | { ok: false; error: string } => {
    try {
      const parsed = JSON.parse(raw)
      if (typeof parsed !== 'object' || parsed === null) {
        return { ok: false, error: 'Il JSON deve essere un oggetto.' }
      }
      setTheme({ ...clone(defaultTheme), ...parsed })
      return { ok: true }
    } catch (e) {
      return { ok: false, error: (e as Error).message }
    }
  }, [])

  return { theme, setToken, reset, download, importJson }
}
