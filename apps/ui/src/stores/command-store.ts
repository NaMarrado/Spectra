import { create } from 'zustand'
import { CommandHistory, type Command } from '@spectra/command-bus'

const history = new CommandHistory()

interface CommandState {
  version: number
  dispatch: (cmd: Command) => void
  undo: () => void
  redo: () => void
  canUndo: boolean
  canRedo: boolean
}

export const useCommandStore = create<CommandState>((set) => ({
  version: 0,
  canUndo: false,
  canRedo: false,

  dispatch: (cmd) => {
    history.dispatch(cmd)
    set({ version: Date.now(), canUndo: history.canUndo, canRedo: history.canRedo })
  },

  undo: () => {
    history.undo()
    set({ version: Date.now(), canUndo: history.canUndo, canRedo: history.canRedo })
  },

  redo: () => {
    history.redo()
    set({ version: Date.now(), canUndo: history.canUndo, canRedo: history.canRedo })
  },
}))
