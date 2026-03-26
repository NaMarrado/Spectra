import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const qrMultiply: NodeTypeDefinition = { id: 'scipy.qr-multiply', name: 'QR Multiply', category: 'linear-algebra', icon: 'Q', inputs: [{ name: 'a', type: 'matrix-data', label: 'A', required: true }, { name: 'c', type: 'matrix-data', label: 'C', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'mode', label: 'Mode', type: 'select', default: 'left', options: [{ label: 'Left', value: 'left' }, { label: 'Right', value: 'right' }] }], python_handler: 'qr_multiply', tags: ['mathematics'] }

const qrUpdate: NodeTypeDefinition = { id: 'scipy.qr-update', name: 'QR Update', category: 'linear-algebra', icon: 'Q', inputs: [{ name: 'Q', type: 'matrix-data', label: 'Q', required: true }, { name: 'R', type: 'matrix-data', label: 'R', required: true }, { name: 'u', type: 'matrix-data', label: 'u', required: true }, { name: 'v', type: 'matrix-data', label: 'v', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'qr_update', tags: ['mathematics'] }

const quad: NodeTypeDefinition = { id: 'scipy.quad', name: 'Integrate (Quad)', category: 'integration', icon: '∫', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Integral', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2' }, { name: 'lower', label: 'Lower', type: 'number', default: 0 }, { name: 'upper', label: 'Upper', type: 'number', default: 1 }], python_handler: 'quad_integrate', tags: ['mathematics'] }

const quadVec: NodeTypeDefinition = { id: 'scipy.quad-vec', name: 'Integrate Vectorized', category: 'integration', icon: '∫', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Integral', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'np.array([x, x**2])' }, { name: 'a', label: 'Lower', type: 'number', default: 0 }, { name: 'b', label: 'Upper', type: 'number', default: 1 }], python_handler: 'quad_vec', tags: ['mathematics'] }

const quadraticAssignment: NodeTypeDefinition = { id: 'scipy.quadratic-assignment', name: 'Quadratic Assignment', category: 'optimization', icon: 'Q', inputs: [{ name: 'A', type: 'matrix-data', label: 'A', required: true }, { name: 'B', type: 'matrix-data', label: 'B', required: true }], outputs: [{ name: 'result', type: 'optimization-result', label: 'Result', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'faq', options: [{ label: 'FAQ', value: 'faq' }, { label: '2-opt', value: '2opt' }] }], python_handler: 'quadratic_assignment', tags: ['mathematics'] }

const quantileTest: NodeTypeDefinition = { id: 'scipy.quantile-test', name: 'Quantile Test', category: 'statistics', icon: 'Q', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'q', label: 'Quantile', type: 'number', default: 0.5 }, { name: 'p', label: 'Probability', type: 'number', default: 0.5 }, { name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided', options: [{ label: 'Two-sided', value: 'two-sided' }, { label: 'Less', value: 'less' }, { label: 'Greater', value: 'greater' }] }], python_handler: 'quantile_test', tags: ['mathematics'] }

const randomCorrelation: NodeTypeDefinition = { id: 'scipy.random-correlation', name: 'Random Correlation Matrix', category: 'statistics', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'eigs_json', label: 'Eigenvalues', type: 'text', default: '[1, 1, 1]' }], python_handler: 'random_correlation', tags: ['mathematics'] }

const randomTable: NodeTypeDefinition = { id: 'scipy.random-table', name: 'Random Contingency Table', category: 'statistics', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Table', required: false }], params: [{ name: 'row_json', label: 'Row Margins', type: 'text', default: '[1, 2, 3]' }, { name: 'col_json', label: 'Col Margins', type: 'text', default: '[2, 1, 3]' }], python_handler: 'random_table', tags: ['mathematics'] }

const rankdata: NodeTypeDefinition = { id: 'scipy.rankdata', name: 'Rank Data', category: 'statistics', icon: 'R', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Ranked', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'average', options: [{ label: 'Average', value: 'average' }, { label: 'Min', value: 'min' }, { label: 'Max', value: 'max' }, { label: 'Dense', value: 'dense' }, { label: 'Ordinal', value: 'ordinal' }] }], python_handler: 'rankdata', tags: ['mathematics'] }

const ranksums: NodeTypeDefinition = { id: 'scipy.ranksums', name: 'Wilcoxon Rank Sum', category: 'statistics', icon: 'W', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided', options: [{ label: 'Two-sided', value: 'two-sided' }, { label: 'Less', value: 'less' }, { label: 'Greater', value: 'greater' }] }], python_handler: 'ranksums', tags: ['mathematics'] }

const regularGridInterpolator: NodeTypeDefinition = { id: 'scipy.regular-grid-interpolator', name: 'Regular Grid Interpolator', category: 'interpolation', icon: '#', inputs: [{ name: 'grid_data', type: 'matrix-data', label: 'Grid Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Interpolated', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'linear', options: [{ label: 'Linear', value: 'linear' }, { label: 'Nearest', value: 'nearest' }] }, { name: 'num_points', label: 'Points', type: 'number', default: 50 }], python_handler: 'regular_grid_interpolator', tags: ['mathematics'] }

const remezFilter: NodeTypeDefinition = { id: 'scipy.remez-filter', name: 'Remez Filter', category: 'signal-processing', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'numtaps', label: 'Taps', type: 'number', default: 51 }, { name: 'bands_json', label: 'Bands', type: 'text', default: '[0, 0.5, 1]' }, { name: 'desired_json', label: 'Desired', type: 'text', default: '[1, 0]' }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }], python_handler: 'remez_filter', tags: ['mathematics'] }

const resamplePolySignal: NodeTypeDefinition = { id: 'scipy.resample-poly', name: 'Resample Polyphase', category: 'signal-processing', icon: 'R', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Resampled', required: false }], params: [{ name: 'up', label: 'Up', type: 'number', default: 1 }, { name: 'down', label: 'Down', type: 'number', default: 2 }], python_handler: 'resample_poly_signal', tags: ['mathematics'] }

const resampleSignal: NodeTypeDefinition = { id: 'scipy.resample', name: 'Resample Signal', category: 'signal-processing', icon: 'R', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Resampled', required: false }], params: [{ name: 'num', label: 'Samples', type: 'number', default: 100 }], python_handler: 'resample_signal', tags: ['mathematics'] }

const rfft: NodeTypeDefinition = { id: 'scipy.rfft', name: 'Real FFT', category: 'transforms', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_rfft', tags: ['mathematics'] }

const rfft2: NodeTypeDefinition = { id: 'scipy.rfft2', name: 'Real FFT 2D', category: 'transforms', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_rfft2', tags: ['mathematics'] }

const rfftfreq: NodeTypeDefinition = { id: 'scipy.rfftfreq', name: 'Real FFT Frequencies', category: 'transforms', icon: 'F', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Frequencies', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 1 }, { name: 'd', label: 'Spacing', type: 'number', default: 1.0 }], python_handler: 'scipy_rfftfreq', tags: ['mathematics'] }

const rfftn: NodeTypeDefinition = { id: 'scipy.rfftn', name: 'Real FFT N-D', category: 'transforms', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'scipy_rfftn', tags: ['mathematics'] }

const romb: NodeTypeDefinition = { id: 'scipy.romb', name: 'Romberg Integration', category: 'integration', icon: 'R', inputs: [{ name: 'data', type: 'matrix-data', label: 'Y Values', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Integral', required: false }], params: [{ name: 'dx', label: 'Spacing', type: 'number', default: 1.0 }], python_handler: 'romb', tags: ['mathematics'] }

const rootNode: NodeTypeDefinition = { id: 'scipy.root', name: 'Find Root', category: 'optimization', icon: 'R', inputs: [], outputs: [{ name: 'result', type: 'optimization-result', label: 'Root', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2 - 4' }, { name: 'x0', label: 'x0', type: 'number', default: 1.0 }, { name: 'method', label: 'Method', type: 'select', default: 'hybr', options: [{ label: 'hybr', value: 'hybr' }, { label: 'lm', value: 'lm' }, { label: 'broyden1', value: 'broyden1' }, { label: 'anderson', value: 'anderson' }] }], python_handler: 'root_find', tags: ['mathematics'] }

export function registerScipyBatchAq() {
  registerNodeType(qrMultiply)
  registerNodeType(qrUpdate)
  registerNodeType(quad)
  registerNodeType(quadVec)
  registerNodeType(quadraticAssignment)
  registerNodeType(quantileTest)
  registerNodeType(randomCorrelation)
  registerNodeType(randomTable)
  registerNodeType(rankdata)
  registerNodeType(ranksums)
  registerNodeType(regularGridInterpolator)
  registerNodeType(remezFilter)
  registerNodeType(resamplePolySignal)
  registerNodeType(resampleSignal)
  registerNodeType(rfft)
  registerNodeType(rfft2)
  registerNodeType(rfftfreq)
  registerNodeType(rfftn)
  registerNodeType(romb)
  registerNodeType(rootNode)
}
