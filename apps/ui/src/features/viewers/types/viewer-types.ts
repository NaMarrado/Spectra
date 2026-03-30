export interface ViewDefinition {
  id: string
  labelKey: string
  detectKey?: string
  universal?: boolean
  tags?: string[]
}

export const VIEW_DEFINITIONS: ViewDefinition[] = [
  { id: 'summary', labelKey: 'view_switcher.summary', universal: true },
  { id: 'spectrum', labelKey: 'view_switcher.spectrum', detectKey: 'spectrum', tags: ['optics'] },
  { id: 'layers', labelKey: 'view_switcher.layers', detectKey: 'image', tags: ['optics', 'quantum'] },
  { id: 'electrical', labelKey: 'view_switcher.electrical', detectKey: 'electrical', tags: ['optics'] },
  { id: 'profitability', labelKey: 'view_switcher.profitability', detectKey: 'profitability', tags: ['universal'] },
  { id: 'dynamics', labelKey: 'view_switcher.dynamics', detectKey: 'dynamics', tags: ['quantum'] },
  { id: 'quantum-state', labelKey: 'view_switcher.quantum_state', detectKey: 'quantum_state', tags: ['quantum'] },
  { id: 'wigner', labelKey: 'view_switcher.wigner', detectKey: 'wigner', tags: ['quantum'] },
  { id: 'q-function', labelKey: 'view_switcher.q_function', detectKey: 'q_function', tags: ['quantum'] },
  { id: 'correlation', labelKey: 'view_switcher.correlation', detectKey: 'correlation', tags: ['quantum'] },
  { id: 'power-spectrum', labelKey: 'view_switcher.power_spectrum', detectKey: 'spectrum_result', tags: ['quantum', 'optics'] },
  { id: 'matrix', labelKey: 'view_switcher.matrix', detectKey: 'matrix_result', tags: ['numpy', 'quantum'] },
  { id: 'fft', labelKey: 'view_switcher.fft', detectKey: 'fft_data', tags: ['numpy', 'quantum', 'optics'] },
  { id: 'histogram', labelKey: 'view_switcher.histogram', detectKey: 'histogram', tags: ['numpy'] },
  { id: 'floquet', labelKey: 'view_switcher.floquet', detectKey: 'floquet', tags: ['quantum'] },
  { id: 'fit', labelKey: 'view_switcher.fit', detectKey: 'fit', tags: ['numpy'] },
  { id: 'kinetics', labelKey: 'view_switcher.kinetics', detectKey: 'concentration', tags: ['chemistry'] },
  { id: 'thermodynamics', labelKey: 'view_switcher.thermodynamics', detectKey: 'thermodynamics', tags: ['chemistry'] },
  { id: 'molecule', labelKey: 'view_switcher.molecule', detectKey: 'molecule', tags: ['chemistry'] },
  { id: 'reaction', labelKey: 'view_switcher.reaction', detectKey: 'reaction', tags: ['chemistry'] },
  { id: 'molecule_3d', labelKey: 'view_switcher.molecule_3d', detectKey: 'molecule', tags: ['chemistry'] },
  { id: 'data', labelKey: 'view_switcher.data', universal: true },
  { id: 'terminal', labelKey: 'view_switcher.terminal', universal: true },
]
