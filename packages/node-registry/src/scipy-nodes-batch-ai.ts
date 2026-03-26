import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const istftSignal: NodeTypeDefinition = { id: 'scipy.istft-signal', name: 'Inverse STFT', category: 'signal-processing', icon: 'S', inputs: [{ name: 'Zxx_real', type: 'matrix-data', label: 'Zxx Real', required: true }, { name: 'Zxx_imag', type: 'matrix-data', label: 'Zxx Imag', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Signal', required: false }], params: [{ name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0 }, { name: 'nperseg', label: 'Window Length', type: 'number', default: 256 }, { name: 'window', label: 'Window', type: 'select', default: 'hann', options: [{ label: 'Hann', value: 'hann' }, { label: 'Hamming', value: 'hamming' }, { label: 'Blackman', value: 'blackman' }] }], python_handler: 'istft_signal', tags: ['mathematics'] }

const jRoots: NodeTypeDefinition = { id: 'scipy.j-roots', name: 'Jacobi Quadrature Roots', category: 'special-functions', icon: 'J', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots & Weights', required: false }], params: [{ name: 'n', label: 'Order', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.0 }, { name: 'beta', label: 'Beta', type: 'number', default: 0.0 }], python_handler: 'j_roots', tags: ['mathematics'] }

const jarqueBera: NodeTypeDefinition = { id: 'scipy.jarque-bera', name: 'Jarque-Bera Test', category: 'statistics', icon: 'J', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'jarque_bera', tags: ['mathematics'] }

const jsRoots: NodeTypeDefinition = { id: 'scipy.js-roots', name: 'Jacobi Shifted Roots', category: 'special-functions', icon: 'J', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots & Weights', required: false }], params: [{ name: 'n', label: 'Order', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.0 }, { name: 'beta', label: 'Beta', type: 'number', default: 0.0 }], python_handler: 'js_roots', tags: ['mathematics'] }

const kendalltau: NodeTypeDefinition = { id: 'scipy.kendalltau', name: 'Kendall Tau Correlation', category: 'statistics', icon: 'K', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'kendalltau', tags: ['mathematics'] }

const kroghInterpolator: NodeTypeDefinition = { id: 'scipy.krogh-interpolator', name: 'Krogh Interpolation', category: 'interpolation', icon: 'K', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Interpolated', required: false }], params: [{ name: 'num_points', label: 'Points', type: 'number', default: 100 }], python_handler: 'krogh_interpolator', tags: ['mathematics'] }

const kruskal: NodeTypeDefinition = { id: 'scipy.kruskal', name: 'Kruskal-Wallis Test', category: 'statistics', icon: 'K', inputs: [{ name: 'group1', type: 'matrix-data', label: 'Group 1', required: true }, { name: 'group2', type: 'matrix-data', label: 'Group 2', required: true }, { name: 'group3', type: 'matrix-data', label: 'Group 3', required: false }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'kruskal', tags: ['mathematics'] }

const kstest: NodeTypeDefinition = { id: 'scipy.kstest', name: 'Kolmogorov-Smirnov Test', category: 'statistics', icon: 'K', inputs: [{ name: 'sample', type: 'matrix-data', label: 'Sample', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'distribution', label: 'Distribution', type: 'select', default: 'norm', options: [{ label: 'Normal', value: 'norm' }, { label: 'Uniform', value: 'uniform' }, { label: 'Exponential', value: 'expon' }] }], python_handler: 'kstest', tags: ['mathematics'] }

const kurtosis: NodeTypeDefinition = { id: 'scipy.kurtosis', name: 'Kurtosis', category: 'statistics', icon: 'K', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Kurtosis', required: false }], params: [{ name: 'fisher', label: 'Fisher', type: 'select', default: 'true', options: [{ label: 'Yes', value: 'true' }, { label: 'No', value: 'false' }] }, { name: 'bias', label: 'Bias', type: 'select', default: 'true', options: [{ label: 'Yes', value: 'true' }, { label: 'No', value: 'false' }] }], python_handler: 'kurtosis', tags: ['mathematics'] }

const lRoots: NodeTypeDefinition = { id: 'scipy.l-roots', name: 'Laguerre Roots', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots & Weights', required: false }], params: [{ name: 'n', label: 'Order', type: 'number', default: 5 }], python_handler: 'l_roots', tags: ['mathematics'] }

const laRoots: NodeTypeDefinition = { id: 'scipy.la-roots', name: 'Gen. Laguerre Roots', category: 'special-functions', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Roots & Weights', required: false }], params: [{ name: 'n', label: 'Order', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.0 }], python_handler: 'la_roots', tags: ['mathematics'] }

const lagrangeInterpolator: NodeTypeDefinition = { id: 'scipy.lagrange-interpolator', name: 'Lagrange Interpolation', category: 'interpolation', icon: 'L', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Interpolated', required: false }], params: [{ name: 'num_points', label: 'Points', type: 'number', default: 100 }], python_handler: 'lagrange_interpolator', tags: ['mathematics'] }

const leastSquares: NodeTypeDefinition = { id: 'scipy.least-squares', name: 'Least Squares Fit', category: 'optimization', icon: '~', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'fit_result', type: 'fit-result', label: 'Fit', required: false }], params: [{ name: 'model', label: 'Model', type: 'select', default: 'linear', options: [{ label: 'Linear', value: 'linear' }, { label: 'Quadratic', value: 'quadratic' }, { label: 'Exponential', value: 'exponential' }, { label: 'Gaussian', value: 'gaussian' }, { label: 'Power', value: 'power' }, { label: 'Logarithmic', value: 'logarithmic' }] }], python_handler: 'least_squares_fit', tags: ['mathematics'] }

const lebedevRule: NodeTypeDefinition = { id: 'scipy.lebedev-rule', name: 'Lebedev Quadrature', category: 'integration', icon: 'L', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Points & Weights', required: false }], params: [{ name: 'degree', label: 'Degree', type: 'number', default: 3 }], python_handler: 'lebedev_rule', tags: ['mathematics'] }

const levene: NodeTypeDefinition = { id: 'scipy.levene', name: 'Levene Test', category: 'statistics', icon: 'L', inputs: [{ name: 'sample1', type: 'matrix-data', label: 'Sample 1', required: true }, { name: 'sample2', type: 'matrix-data', label: 'Sample 2', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'center', label: 'Center', type: 'select', default: 'median', options: [{ label: 'Median', value: 'median' }, { label: 'Mean', value: 'mean' }] }], python_handler: 'levene', tags: ['mathematics'] }

const lfilterApply: NodeTypeDefinition = { id: 'scipy.lfilter-apply', name: 'IIR Filter Apply', category: 'signal-processing', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }, { name: 'coeffs_b', type: 'matrix-data', label: 'B Coefficients', required: true }, { name: 'coeffs_a', type: 'matrix-data', label: 'A Coefficients', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [], python_handler: 'lfilter_apply', tags: ['mathematics'] }

const linearSumAssignment: NodeTypeDefinition = { id: 'scipy.linear-sum-assignment', name: 'Linear Sum Assignment', category: 'optimization', icon: 'A', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Cost Matrix', required: true }], outputs: [{ name: 'result', type: 'optimization-result', label: 'Assignment', required: false }], params: [{ name: 'maximize', label: 'Maximize', type: 'select', default: 'false', options: [{ label: 'No', value: 'false' }, { label: 'Yes', value: 'true' }] }], python_handler: 'linear_sum_assignment', tags: ['mathematics'] }

const linprogNode: NodeTypeDefinition = { id: 'scipy.linprog', name: 'Linear Programming', category: 'optimization', icon: 'LP', inputs: [{ name: 'c', type: 'matrix-data', label: 'Cost Vector', required: true }, { name: 'A_ub', type: 'matrix-data', label: 'A (ineq)', required: false }, { name: 'b_ub', type: 'matrix-data', label: 'b (ineq)', required: false }], outputs: [{ name: 'result', type: 'optimization-result', label: 'Result', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'highs', options: [{ label: 'HiGHS', value: 'highs' }, { label: 'HiGHS-DS', value: 'highs-ds' }, { label: 'HiGHS-IPM', value: 'highs-ipm' }] }], python_handler: 'linprog_solve', tags: ['mathematics'] }

const linregress: NodeTypeDefinition = { id: 'scipy.linregress', name: 'Linear Regression', category: 'statistics', icon: 'R', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'linregress', tags: ['mathematics'] }

const lmoment: NodeTypeDefinition = { id: 'scipy.lmoment', name: 'L-Moment', category: 'statistics', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Value', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 1 }], python_handler: 'lmoment', tags: ['mathematics'] }

export function registerScipyBatchAi() {
  registerNodeType(istftSignal)
  registerNodeType(jRoots)
  registerNodeType(jarqueBera)
  registerNodeType(jsRoots)
  registerNodeType(kendalltau)
  registerNodeType(kroghInterpolator)
  registerNodeType(kruskal)
  registerNodeType(kstest)
  registerNodeType(kurtosis)
  registerNodeType(lRoots)
  registerNodeType(laRoots)
  registerNodeType(lagrangeInterpolator)
  registerNodeType(leastSquares)
  registerNodeType(lebedevRule)
  registerNodeType(levene)
  registerNodeType(lfilterApply)
  registerNodeType(linearSumAssignment)
  registerNodeType(linprogNode)
  registerNodeType(linregress)
  registerNodeType(lmoment)
}
