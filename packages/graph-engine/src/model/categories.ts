export type NodeCategory = 'sources' | 'materials' | 'structures' | 'solvers' | 'analysis' | 'output' | 'utility' | 'groups' | 'signal-processing' | 'statistics' | 'interpolation' | 'linear-algebra' | 'special-functions' | 'integration' | 'optimization' | 'image-processing' | 'spatial' | 'clustering' | 'transforms'

export const CATEGORY_COLORS: Record<NodeCategory, string> = {
  sources: 'var(--node-source)',
  materials: 'var(--node-material)',
  structures: 'var(--node-structure)',
  solvers: 'var(--node-solver)',
  analysis: 'var(--node-analysis)',
  output: 'var(--node-output)',
  utility: '#8b8b8b',
  groups: '#06b6d4',
  'signal-processing': '#0ea5e9',
  statistics: '#8b5cf6',
  interpolation: '#f97316',
  'linear-algebra': '#14b8a6',
  'special-functions': '#a855f7',
  integration: '#ef4444',
  optimization: '#22c55e',
  'image-processing': '#ec4899',
  spatial: '#06b6d4',
  clustering: '#f59e0b',
  transforms: '#6366f1',
}
