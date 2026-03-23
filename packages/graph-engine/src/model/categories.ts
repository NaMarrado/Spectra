export type NodeCategory = 'sources' | 'materials' | 'structures' | 'solvers' | 'analysis' | 'output' | 'utility' | 'groups'

export const CATEGORY_COLORS: Record<NodeCategory, string> = {
  sources: 'var(--node-source)',
  materials: 'var(--node-material)',
  structures: 'var(--node-structure)',
  solvers: 'var(--node-solver)',
  analysis: 'var(--node-analysis)',
  output: 'var(--node-output)',
  utility: '#8b8b8b',
  groups: '#06b6d4',
}
