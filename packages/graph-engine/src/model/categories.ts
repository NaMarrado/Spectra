export type NodeCategory = 'sources' | 'materials' | 'structures' | 'solvers' | 'analysis' | 'output' | 'groups'

export const CATEGORY_COLORS: Record<NodeCategory, string> = {
  sources: 'var(--node-source)',
  materials: 'var(--node-material)',
  structures: 'var(--node-structure)',
  solvers: 'var(--node-solver)',
  analysis: 'var(--node-analysis)',
  output: 'var(--node-output)',
  groups: '#06b6d4',
}
