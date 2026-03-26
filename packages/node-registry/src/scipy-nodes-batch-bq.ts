import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const sweepPolySignal: NodeTypeDefinition = { id: 'scipy.sweep-poly', name: 'Sweep Poly Signal', category: 'signal-processing', icon: '~', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Signal', required: false }], params: [{ name: 't_end', label: 'Duration', type: 'number', default: 1 }, { name: 'poly_json', label: 'Poly Coeffs', type: 'text', default: '[1, 0]' }, { name: 'num_points', label: 'Points', type: 'number', default: 1000 }, { name: 'phi', label: 'Phase', type: 'number', default: 0 }], python_handler: 'sweep_poly_signal', tags: ['mathematics'] }

const tRoots: NodeTypeDefinition = { id: 'scipy.t-roots', name: 'Chebyshev T Roots', category: 'special-functions', icon: 'T', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 't_roots', tags: ['mathematics'] }

const tanhsinh: NodeTypeDefinition = { id: 'scipy.tanhsinh', name: 'Tanh-Sinh Quadrature', category: 'integration', icon: '∫', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Integral', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2' }, { name: 'a', label: 'Lower', type: 'number', default: 0 }, { name: 'b', label: 'Upper', type: 'number', default: 1 }], python_handler: 'tanhsinh', tags: ['mathematics'] }

const theilslopes: NodeTypeDefinition = { id: 'scipy.theilslopes', name: 'Theil-Sen Regression', category: 'statistics', icon: 'T', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'theilslopes', tags: ['mathematics'] }

const tplquad: NodeTypeDefinition = { id: 'scipy.tplquad', name: 'Triple Integral', category: 'integration', icon: '∫', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Integral', required: false }], params: [{ name: 'expression', label: 'f(z,y,x)', type: 'text', default: 'x*y*z' }, { name: 'x_lower', label: 'x Low', type: 'number', default: 0 }, { name: 'x_upper', label: 'x High', type: 'number', default: 1 }, { name: 'y_lower', label: 'y Low', type: 'number', default: 0 }, { name: 'y_upper', label: 'y High', type: 'number', default: 1 }, { name: 'z_lower', label: 'z Low', type: 'number', default: 0 }, { name: 'z_upper', label: 'z High', type: 'number', default: 1 }], python_handler: 'tplquad', tags: ['mathematics'] }

const trimMean: NodeTypeDefinition = { id: 'scipy.trim-mean', name: 'Trimmed Mean', category: 'statistics', icon: 'T', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Mean', required: false }], params: [{ name: 'proportiontocut', label: 'Cut Proportion', type: 'number', default: 0.1 }], python_handler: 'trim_mean', tags: ['mathematics'] }

const tsRoots: NodeTypeDefinition = { id: 'scipy.ts-roots', name: 'Shifted Chebyshev T Roots', category: 'special-functions', icon: 'T', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'ts_roots', tags: ['mathematics'] }

const ttestIndFromStats: NodeTypeDefinition = { id: 'scipy.ttest-ind-from-stats', name: 'T-Test from Stats', category: 'statistics', icon: 't', inputs: [], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'mean1', label: 'Mean 1', type: 'number', default: 0 }, { name: 'std1', label: 'Std 1', type: 'number', default: 1 }, { name: 'nobs1', label: 'N1', type: 'number', default: 30 }, { name: 'mean2', label: 'Mean 2', type: 'number', default: 0 }, { name: 'std2', label: 'Std 2', type: 'number', default: 1 }, { name: 'nobs2', label: 'N2', type: 'number', default: 30 }, { name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided', options: [{ label: 'Two-sided', value: 'two-sided' }, { label: 'Less', value: 'less' }, { label: 'Greater', value: 'greater' }] }], python_handler: 'ttest_ind_from_stats', tags: ['mathematics'] }

const ttestRel: NodeTypeDefinition = { id: 'scipy.ttest-rel', name: 'Paired T-Test', category: 'statistics', icon: 't', inputs: [{ name: 'a', type: 'matrix-data', label: 'Sample A', required: true }, { name: 'b', type: 'matrix-data', label: 'Sample B', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided', options: [{ label: 'Two-sided', value: 'two-sided' }, { label: 'Less', value: 'less' }, { label: 'Greater', value: 'greater' }] }], python_handler: 'ttest_rel', tags: ['mathematics'] }

const tukeyHsd: NodeTypeDefinition = { id: 'scipy.tukey-hsd', name: 'Tukey HSD', category: 'statistics', icon: 'T', inputs: [{ name: 'group1', type: 'matrix-data', label: 'Group 1', required: true }, { name: 'group2', type: 'matrix-data', label: 'Group 2', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'tukey_hsd', tags: ['mathematics'] }

const uRoots: NodeTypeDefinition = { id: 'scipy.u-roots', name: 'Chebyshev U Roots', category: 'special-functions', icon: 'U', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'u_roots', tags: ['mathematics'] }

const uniformDirection: NodeTypeDefinition = { id: 'scipy.uniform-direction', name: 'Uniform Direction', category: 'statistics', icon: 'U', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Samples', required: false }], params: [{ name: 'dim', label: 'Dimension', type: 'number', default: 3 }, { name: 'size', label: 'Size', type: 'number', default: 100 }], python_handler: 'uniform_direction', tags: ['mathematics'] }

const unitImpulseSignal: NodeTypeDefinition = { id: 'scipy.unit-impulse', name: 'Unit Impulse', category: 'signal-processing', icon: 'I', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Signal', required: false }], params: [{ name: 'shape_size', label: 'Size', type: 'number', default: 100 }, { name: 'idx', label: 'Index', type: 'text', default: 'mid' }], python_handler: 'unit_impulse_signal', tags: ['mathematics'] }

const unitaryGroup: NodeTypeDefinition = { id: 'scipy.unitary-group', name: 'Unitary Group', category: 'statistics', icon: 'U', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'dim', label: 'Dimension', type: 'number', default: 3 }, { name: 'size', label: 'Size', type: 'number', default: 1 }], python_handler: 'unitary_group', tags: ['mathematics', 'quantum'] }

const upfirdnSignal: NodeTypeDefinition = { id: 'scipy.upfirdn', name: 'Polyphase FIR', category: 'signal-processing', icon: 'U', inputs: [{ name: 'h', type: 'matrix-data', label: 'Filter', required: true }, { name: 'x', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'up', label: 'Up', type: 'number', default: 1 }, { name: 'down', label: 'Down', type: 'number', default: 1 }], python_handler: 'upfirdn_signal', tags: ['mathematics'] }

const usRoots: NodeTypeDefinition = { id: 'scipy.us-roots', name: 'Shifted Chebyshev U Roots', category: 'special-functions', icon: 'U', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots', required: false }], params: [{ name: 'n', label: 'N', type: 'number', default: 5 }], python_handler: 'us_roots', tags: ['mathematics'] }

const variation: NodeTypeDefinition = { id: 'scipy.variation', name: 'Coefficient of Variation', category: 'statistics', icon: 'V', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'CV', required: false }], params: [], python_handler: 'variation', tags: ['mathematics'] }

const vectorstrengthSignal: NodeTypeDefinition = { id: 'scipy.vectorstrength', name: 'Vector Strength', category: 'signal-processing', icon: 'V', inputs: [{ name: 'events', type: 'matrix-data', label: 'Events', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Strength', required: false }], params: [{ name: 'period', label: 'Period', type: 'number', default: 1.0 }], python_handler: 'vectorstrength_signal', tags: ['mathematics'] }

const vonmisesFisher: NodeTypeDefinition = { id: 'scipy.vonmises-fisher', name: 'Von Mises-Fisher', category: 'statistics', icon: 'V', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PDF', value: 'pdf' }, { label: 'Log-PDF', value: 'logpdf' }] }, { name: 'mu_json', label: 'Mean Direction', type: 'text', default: '[1, 0, 0]' }, { name: 'kappa', label: 'Concentration', type: 'number', default: 1 }, { name: 'size', label: 'Size', type: 'number', default: 100 }], python_handler: 'vonmises_fisher', tags: ['mathematics'] }

const wassersteinDistance: NodeTypeDefinition = { id: 'scipy.wasserstein-distance', name: 'Wasserstein Distance', category: 'statistics', icon: 'W', inputs: [{ name: 'u', type: 'matrix-data', label: 'U', required: true }, { name: 'v', type: 'matrix-data', label: 'V', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Distance', required: false }], params: [], python_handler: 'wasserstein_distance', tags: ['mathematics'] }

export function registerScipyBatchBq() {
  registerNodeType(sweepPolySignal)
  registerNodeType(tRoots)
  registerNodeType(tanhsinh)
  registerNodeType(theilslopes)
  registerNodeType(tplquad)
  registerNodeType(trimMean)
  registerNodeType(tsRoots)
  registerNodeType(ttestIndFromStats)
  registerNodeType(ttestRel)
  registerNodeType(tukeyHsd)
  registerNodeType(uRoots)
  registerNodeType(uniformDirection)
  registerNodeType(unitImpulseSignal)
  registerNodeType(unitaryGroup)
  registerNodeType(upfirdnSignal)
  registerNodeType(usRoots)
  registerNodeType(variation)
  registerNodeType(vectorstrengthSignal)
  registerNodeType(vonmisesFisher)
  registerNodeType(wassersteinDistance)
}
