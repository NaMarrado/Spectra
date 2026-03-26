import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const airyFunction: NodeTypeDefinition = { id: 'scipy.airy-function', name: 'Airy Function', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Airy Functions', required: false }], params: [{ name: 'x_min', label: 'X Min', type: 'number', default: -15 }, { name: 'x_max', label: 'X Max', type: 'number', default: 5 }, { name: 'num_points', label: 'Number of Points', type: 'number', default: 500 }], python_handler: 'airy', tags: ['scipy'] }

const akimaInterpolator: NodeTypeDefinition = { id: 'scipy.akima-interpolator', name: 'Akima Interpolator', category: 'interpolation', icon: '∿', inputs: [{ name: 'data', type: 'xy-data', label: 'Data Points', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Interpolated', required: false }], params: [{ name: 'num_points', label: 'Output Points', type: 'number', default: 100 }], python_handler: 'akima_interpolator', tags: ['scipy'] }

const alexandergovern: NodeTypeDefinition = { id: 'scipy.alexander-govern', name: 'Alexander Govern Test', category: 'statistics', icon: '∑', inputs: [{ name: 'sample1', type: 'matrix-data', label: 'Sample 1', required: true }, { name: 'sample2', type: 'matrix-data', label: 'Sample 2', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [], python_handler: 'alexandergovern', tags: ['scipy'] }

const anderson: NodeTypeDefinition = { id: 'scipy.anderson-test', name: 'Anderson Test', category: 'statistics', icon: '∑', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [{ name: 'dist', label: 'Distribution', type: 'select', default: 'norm' }], python_handler: 'anderson', tags: ['scipy'] }

const andersonKsamp: NodeTypeDefinition = { id: 'scipy.anderson-ksamp', name: 'Anderson K-Sample Test', category: 'statistics', icon: '∑', inputs: [{ name: 'sample1', type: 'matrix-data', label: 'Sample 1', required: true }, { name: 'sample2', type: 'matrix-data', label: 'Sample 2', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [], python_handler: 'anderson_ksamp', tags: ['scipy'] }

const ansari: NodeTypeDefinition = { id: 'scipy.ansari-test', name: 'Ansari-Bradley Test', category: 'statistics', icon: '∑', inputs: [{ name: 'x', type: 'matrix-data', label: 'Sample X', required: true }, { name: 'y', type: 'matrix-data', label: 'Sample Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [], python_handler: 'ansari', tags: ['scipy'] }

const approximateTaylor: NodeTypeDefinition = { id: 'scipy.approximate-taylor', name: 'Approximate Taylor Polynomial', category: 'interpolation', icon: 'P', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Polynomial Coefficients', required: false }], params: [{ name: 'expression', label: 'Expression', type: 'text', default: 'x**2' }, { name: 'x0', label: 'Center', type: 'number', default: 0 }, { name: 'degree', label: 'Degree', type: 'number', default: 5 }, { name: 'scale', label: 'Scale', type: 'number', default: 1 }], python_handler: 'approximate_taylor', tags: ['scipy'] }

const barnardExact: NodeTypeDefinition = { id: 'scipy.barnard-exact', name: 'Barnard Exact Test', category: 'statistics', icon: '∑', inputs: [{ name: 'table', type: 'matrix-data', label: 'Contingency Table', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [{ name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided' }], python_handler: 'barnard_exact', tags: ['scipy'] }

const bartlett: NodeTypeDefinition = { id: 'scipy.bartlett-test', name: 'Bartlett Test', category: 'statistics', icon: '∑', inputs: [{ name: 'sample1', type: 'matrix-data', label: 'Sample 1', required: true }, { name: 'sample2', type: 'matrix-data', label: 'Sample 2', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [], python_handler: 'bartlett', tags: ['scipy'] }

const barycentricInterpolator: NodeTypeDefinition = { id: 'scipy.barycentric-interpolator', name: 'Barycentric Interpolator', category: 'interpolation', icon: '∿', inputs: [{ name: 'data', type: 'xy-data', label: 'Data Points', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Interpolated', required: false }], params: [{ name: 'num_points', label: 'Output Points', type: 'number', default: 100 }], python_handler: 'barycentric_interpolator', tags: ['scipy'] }

const basinhopping: NodeTypeDefinition = { id: 'scipy.basinhopping', name: 'Basin Hopping Optimizer', category: 'optimization', icon: '⬇', inputs: [], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Optimization Result', required: false }], params: [{ name: 'expression', label: 'Expression', type: 'text', default: 'x**2' }, { name: 'x0', label: 'Initial Value', type: 'number', default: 0.0 }, { name: 'niter', label: 'Iterations', type: 'number', default: 100 }, { name: 'T', label: 'Temperature', type: 'number', default: 1.0 }, { name: 'stepsize', label: 'Step Size', type: 'number', default: 0.5 }, { name: 'seed', label: 'Random Seed', type: 'number', default: 0 }], python_handler: 'basinhopping', tags: ['scipy'] }

const bayesMvs: NodeTypeDefinition = { id: 'scipy.bayes-mvs', name: 'Bayes MVS', category: 'statistics', icon: '∑', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Bayes Result', required: false }], params: [{ name: 'alpha', label: 'Alpha', type: 'number', default: 0.9 }], python_handler: 'bayes_mvs', tags: ['scipy'] }

const bessel: NodeTypeDefinition = { id: 'scipy.bessel-function', name: 'Bessel Function', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Bessel Result', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 0 }, { name: 'function', label: 'Function Type', type: 'select', default: 'J' }, { name: 'x_min', label: 'X Min', type: 'number', default: 0.1 }, { name: 'x_max', label: 'X Max', type: 'number', default: 20 }, { name: 'num_points', label: 'Number of Points', type: 'number', default: 200 }], python_handler: 'bessel', tags: ['scipy'] }

const besselFilter: NodeTypeDefinition = { id: 'scipy.bessel-filter', name: 'Bessel Filter', category: 'signal-processing', icon: '∿', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 4 }, { name: 'cutoff', label: 'Cutoff Frequency', type: 'number', default: 0.1 }, { name: 'btype', label: 'Filter Type', type: 'select', default: 'low' }, { name: 'fs', label: 'Sampling Frequency', type: 'number', default: 1.0 }, { name: 'norm', label: 'Normalization', type: 'select', default: 'phase' }], python_handler: 'bessel_filter', tags: ['scipy', 'numpy'] }

const betaFunc: NodeTypeDefinition = { id: 'scipy.beta-function', name: 'Beta Function', category: 'special-functions', icon: 'ƒ', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'a', label: 'A', type: 'number', default: 1.0 }, { name: 'b', label: 'B', type: 'number', default: 1.0 }, { name: 'function', label: 'Function', type: 'select', default: 'beta' }, { name: 'x', label: 'X', type: 'number', default: 0.5 }], python_handler: 'beta', tags: ['scipy'] }

const binnedStatistic: NodeTypeDefinition = { id: 'scipy.binned-statistic', name: 'Binned Statistic', category: 'statistics', icon: '⊡', inputs: [{ name: 'x', type: 'matrix-data', label: 'X Values', required: true }, { name: 'values', type: 'matrix-data', label: 'Values', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Binned Result', required: false }], params: [{ name: 'statistic', label: 'Statistic', type: 'select', default: 'mean' }, { name: 'bins', label: 'Number of Bins', type: 'number', default: 10 }], python_handler: 'binned_statistic', tags: ['scipy'] }

const binnedStatistic2d: NodeTypeDefinition = { id: 'scipy.binned-statistic-2d', name: 'Binned Statistic 2D', category: 'statistics', icon: '⊡', inputs: [{ name: 'x', type: 'matrix-data', label: 'X Values', required: true }, { name: 'y', type: 'matrix-data', label: 'Y Values', required: true }, { name: 'values', type: 'matrix-data', label: 'Values', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Binned Result', required: false }], params: [{ name: 'statistic', label: 'Statistic', type: 'select', default: 'mean' }, { name: 'bins', label: 'Number of Bins', type: 'number', default: 10 }], python_handler: 'binned_statistic_2d', tags: ['scipy'] }

const binnedStatisticDd: NodeTypeDefinition = { id: 'scipy.binned-statistic-dd', name: 'Binned Statistic N-D', category: 'statistics', icon: '⊡', inputs: [{ name: 'sample', type: 'matrix-data', label: 'Sample Data', required: true }, { name: 'values', type: 'matrix-data', label: 'Values', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Binned Result', required: false }], params: [{ name: 'statistic', label: 'Statistic', type: 'select', default: 'mean' }, { name: 'bins', label: 'Number of Bins', type: 'number', default: 10 }], python_handler: 'binned_statistic_dd', tags: ['scipy'] }

const binomtest: NodeTypeDefinition = { id: 'scipy.binomtest', name: 'Binomial Test', category: 'statistics', icon: '∑', inputs: [], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [{ name: 'k', label: 'Successes', type: 'number', default: 5 }, { name: 'n', label: 'Trials', type: 'number', default: 10 }, { name: 'p', label: 'Probability', type: 'number', default: 0.5 }, { name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided' }], python_handler: 'binomtest', tags: ['scipy'] }

const bodeResponse: NodeTypeDefinition = { id: 'scipy.bode-response', name: 'Bode Response', category: 'signal-processing', icon: '⟨', inputs: [{ name: 'system_num', type: 'matrix-data', label: 'Numerator', required: true }, { name: 'system_den', type: 'matrix-data', label: 'Denominator', required: true }], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Bode Response', required: false }], params: [{ name: 'n_freqs', label: 'Number of Frequencies', type: 'number', default: 200 }], python_handler: 'bode_response', tags: ['scipy'] }

export function registerScipyBatchAa() {
  registerNodeType(airyFunction)
  registerNodeType(akimaInterpolator)
  registerNodeType(alexandergovern)
  registerNodeType(anderson)
  registerNodeType(andersonKsamp)
  registerNodeType(ansari)
  registerNodeType(approximateTaylor)
  registerNodeType(barnardExact)
  registerNodeType(bartlett)
  registerNodeType(barycentricInterpolator)
  registerNodeType(basinhopping)
  registerNodeType(bayesMvs)
  registerNodeType(bessel)
  registerNodeType(besselFilter)
  registerNodeType(betaFunc)
  registerNodeType(binnedStatistic)
  registerNodeType(binnedStatistic2d)
  registerNodeType(binnedStatisticDd)
  registerNodeType(binomtest)
  registerNodeType(bodeResponse)
}
