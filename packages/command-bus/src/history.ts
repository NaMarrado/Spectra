import type { Command } from './command'

export class CommandHistory {
  private past: Command[] = []
  private future: Command[] = []

  dispatch(cmd: Command) {
    cmd.execute()
    this.past.push(cmd)
    this.future = []
  }

  undo() {
    const cmd = this.past.pop()
    if (!cmd) return
    cmd.undo()
    this.future.push(cmd)
  }

  redo() {
    const cmd = this.future.pop()
    if (!cmd) return
    cmd.execute()
    this.past.push(cmd)
  }

  get canUndo() { return this.past.length > 0 }
  get canRedo() { return this.future.length > 0 }
}
