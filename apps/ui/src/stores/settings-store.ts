import { create } from 'zustand'

export type TerminalPosition = 'below' | 'left'

interface SettingsState {
  terminalPosition: TerminalPosition
  setTerminalPosition: (pos: TerminalPosition) => void
}

const saved = localStorage.getItem('spectra-settings')
const initial = saved ? JSON.parse(saved) : {}

export const useSettingsStore = create<SettingsState>((set) => ({
  terminalPosition: initial.terminalPosition || 'below',

  setTerminalPosition: (pos) => {
    set({ terminalPosition: pos })
    const current = JSON.parse(localStorage.getItem('spectra-settings') || '{}')
    localStorage.setItem('spectra-settings', JSON.stringify({ ...current, terminalPosition: pos }))
  },
}))
