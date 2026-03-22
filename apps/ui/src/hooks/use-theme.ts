import { useState, useCallback } from 'react'

type Theme = 'dark' | 'light'

export function useThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark')

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
  }, [theme])

  return { theme, toggle }
}
