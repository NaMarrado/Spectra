import type { RunRecord } from './run-record'

let runs: RunRecord[] = []
let listeners: (() => void)[] = []

function notify() {
  listeners.forEach((cb) => cb())
}

export function addRun(run: RunRecord) {
  runs = [run, ...runs]
  notify()
}

export function getRuns(): RunRecord[] {
  return runs
}

export function getRun(id: string): RunRecord | undefined {
  return runs.find((r) => r.id === id)
}

export function deleteRun(id: string) {
  runs = runs.filter((r) => r.id !== id)
  notify()
}

export function onRunsChange(cb: () => void): () => void {
  listeners.push(cb)
  return () => { listeners = listeners.filter((l) => l !== cb) }
}
