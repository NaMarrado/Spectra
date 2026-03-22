export interface RunRecord {
  id: string
  timestamp: string
  duration: number
  status: 'completed' | 'failed'
  nodeCount: number
  edgeCount: number
  params: Record<string, Record<string, unknown>>
  results: Record<string, unknown> | null
  error: string | null
}
