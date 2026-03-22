import type { RunRecord } from './run-record'

export interface RunDiff {
  paramChanges: { node: string; param: string; oldValue: unknown; newValue: unknown }[]
}

export function diffRuns(a: RunRecord, b: RunRecord): RunDiff {
  const changes: RunDiff['paramChanges'] = []

  for (const [nodeId, params] of Object.entries(b.params)) {
    const oldParams = a.params[nodeId] ?? {}
    for (const [key, val] of Object.entries(params as Record<string, unknown>)) {
      if (JSON.stringify(oldParams[key]) !== JSON.stringify(val)) {
        changes.push({ node: nodeId, param: key, oldValue: oldParams[key], newValue: val })
      }
    }
  }

  return { paramChanges: changes }
}
