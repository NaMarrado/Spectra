import { useState, useCallback, useEffect } from 'react'

type Theme = 'dark' | 'light'

function getStoredTheme(): Theme {
  const stored = localStorage.getItem('spectra-theme')
  return stored === 'light' ? 'light' : 'dark'
}

export function useThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getStoredTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('spectra-theme', next)
  }, [theme])

  return { theme, toggle }
}
