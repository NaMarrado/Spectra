import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const istftSignal: NodeTypeDefinition = { id: 'scipy.istft_signal', name: 'Inverse STFT', category: 'Signal', icon: 'waveform', inputs: [{ name: 'Zxx_real', name: 'Zxx Real', type: 'matrix-data', required: true }, { name: 'Zxx_imag', name: 'Zxx Imaginary', type: 'matrix-data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Time Series', required: false }], params: [{ name: 'fs', label: 'Sampling Frequency', type: 'number', default: 1.0 }, { name: 'nperseg', label: 'Window Length', type: 'number', default: 256 }, { name: 'window', name: 'Window', type: 'select', options: ['hann', 'hamming', 'blackman'], default: 'hann' }], python_handler: 'handle_istft_signal', tags: ['signal', 'scipy'] }

const jRoots: NodeTypeDefinition = { id: 'scipy.j_roots', name: 'Jacobi Quadrature Roots', category: 'Quadrature', icon: 'formula', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Roots & Weights', required: false }], params: [{ name: 'n', label: 'Order', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.0 }, { name: 'beta', label: 'Beta', type: 'number', default: 0.0 }], python_handler: 'handle_j_roots', tags: ['quadrature', 'scipy'] }

const jarqueBera: NodeTypeDefinition = { id: 'scipy.jarque_bera', name: 'Jarque-Bera Test', category: 'Statistics', icon: 'chart', inputs: [{ name: 'data', name: 'Data', type: 'xy-data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [], python_handler: 'handle_jarque_bera', tags: ['statistics', 'scipy'] }

const jsRoots: NodeTypeDefinition = { id: 'scipy.js_roots', name: 'Jacobi Shifted Quadrature Roots', category: 'Quadrature', icon: 'formula', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Roots & Weights', required: false }], params: [{ name: 'n', label: 'Order', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.0 }, { name: 'beta', label: 'Beta', type: 'number', default: 0.0 }], python_handler: 'handle_js_roots', tags: ['quadrature', 'scipy'] }

const kendalltau: NodeTypeDefinition = { id: 'scipy.kendalltau', name: 'Kendall Tau Correlation', category: 'Statistics', icon: 'chart', inputs: [{ name: 'x', name: 'X Data', type: 'xy-data', required: true }, { name: 'y', name: 'Y Data', type: 'xy-data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Correlation Result', required: false }], params: [], python_handler: 'handle_kendalltau', tags: ['statistics', 'scipy'] }

const kroghInterpolator: NodeTypeDefinition = { id: 'scipy.krogh_interpolator', name: 'Krogh Interpolation', category: 'Interpolation', icon: 'curve', inputs: [{ name: 'data', name: 'Data Points', type: 'xy-data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Interpolated', required: false }], params: [{ name: 'num_points', label: 'Output Points', type: 'number', default: 100 }], python_handler: 'handle_krogh_interpolator', tags: ['interpolation', 'scipy'] }

const kruskal: NodeTypeDefinition = { id: 'scipy.kruskal', name: 'Kruskal-Wallis Test', category: 'Statistics', icon: 'chart', inputs: [{ name: 'group1', name: 'Group 1', type: 'xy-data', required: true }, { name: 'group2', name: 'Group 2', type: 'xy-data', required: true }, { name: 'group3', name: 'Group 3', type: 'xy-data', required: false }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [], python_handler: 'handle_kruskal', tags: ['statistics', 'scipy'] }

const kstest: NodeTypeDefinition = { id: 'scipy.kstest', name: 'Kolmogorov-Smirnov Test', category: 'Statistics', icon: 'chart', inputs: [{ name: 'sample', name: 'Sample', type: 'xy-data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [{ name: 'distribution', name: 'Distribution', type: 'select', options: ['norm', 'uniform', 'expon'], default: 'norm' }], python_handler: 'handle_kstest', tags: ['statistics', 'scipy'] }

const kurtosis: NodeTypeDefinition = { id: 'scipy.kurtosis', name: 'Kurtosis', category: 'Statistics', icon: 'chart', inputs: [{ name: 'data', name: 'Data', type: 'xy-data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Kurtosis Value', required: false }], params: [{ name: 'fisher', name: 'Fisher', type: 'select', options: ['true', 'false'], default: 'true' }, { name: 'bias', name: 'Bias Correct', type: 'select', options: ['true', 'false'], default: 'true' }], python_handler: 'handle_kurtosis', tags: ['statistics', 'scipy'] }

const lRoots: NodeTypeDefinition = { id: 'scipy.l_roots', name: 'Laguerre Quadrature Roots', category: 'Quadrature', icon: 'formula', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Roots & Weights', required: false }], params: [{ name: 'n', label: 'Order', type: 'number', default: 5 }], python_handler: 'handle_l_roots', tags: ['quadrature', 'scipy'] }

const laRoots: NodeTypeDefinition = { id: 'scipy.la_roots', name: 'Generalized Laguerre Quadrature Roots', category: 'Quadrature', icon: 'formula', inputs: [], outputs: [{ name: 'result', type: 'xy-data', label: 'Roots & Weights', required: false }], params: [{ name: 'n', label: 'Order', type: 'number', default: 5 }, { name: 'alpha', label: 'Alpha', type: 'number', default: 0.0 }], python_handler: 'handle_la_roots', tags: ['quadrature', 'scipy'] }

const lagrangeInterpolator: NodeTypeDefinition = { id: 'scipy.lagrange_interpolator', name: 'Lagrange Interpolation', category: 'Interpolation', icon: 'curve', inputs: [{ name: 'data', name: 'Data Points', type: 'xy-data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Interpolated', required: false }], params: [{ name: 'num_points', label: 'Output Points', type: 'number', default: 100 }], python_handler: 'handle_lagrange_interpolator', tags: ['interpolation', 'scipy'] }

const leastSquares: NodeTypeDefinition = { id: 'scipy.least_squares', name: 'Least Squares Fit', category: 'Fitting', icon: 'chart', inputs: [{ name: 'data', name: 'Data', type: 'xy-data', required: true }], outputs: [{ name: 'fit_result', type: 'fit-result', label: 'Fit Result', required: false }], params: [{ name: 'model', name: 'Model', type: 'select', options: ['linear', 'quadratic', 'exponential', 'gaussian', 'power', 'logarithmic'], default: 'linear' }], python_handler: 'handle_least_squares', tags: ['fitting', 'scipy'] }

const lebedevRule: NodeTypeDefinition = { id: 'scipy.lebedev_rule', name: 'Lebedev Quadrature Rule', category: 'Quadrature', icon: 'formula', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Points & Weights', required: false }], params: [{ name: 'degree', label: 'Degree', type: 'number', default: 3 }], python_handler: 'handle_lebedev_rule', tags: ['quadrature', 'scipy'] }

const levene: NodeTypeDefinition = { id: 'scipy.levene', name: 'Levene Variance Test', category: 'Statistics', icon: 'chart', inputs: [{ name: 'sample1', name: 'Sample 1', type: 'xy-data', required: true }, { name: 'sample2', name: 'Sample 2', type: 'xy-data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [{ name: 'center', name: 'Center', type: 'select', options: ['median', 'mean'], default: 'median' }], python_handler: 'handle_levene', tags: ['statistics', 'scipy'] }

const lfilterApply: NodeTypeDefinition = { id: 'scipy.lfilter_apply', name: 'IIR Filter Apply', category: 'Signal', icon: 'waveform', inputs: [{ name: 'data', name: 'Signal', type: 'xy-data', required: true }, { name: 'coeffs_b', name: 'B Coefficients', type: 'xy-data', required: true }, { name: 'coeffs_a', name: 'A Coefficients', type: 'xy-data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Filtered', required: false }], params: [], python_handler: 'handle_lfilter_apply', tags: ['signal', 'scipy'] }

const linearSumAssignment: NodeTypeDefinition = { id: 'scipy.linear_sum_assignment', name: 'Linear Sum Assignment', category: 'Optimization', icon: 'chart', inputs: [{ name: 'matrix', name: 'Cost Matrix', type: 'matrix-data', required: true }], outputs: [{ name: 'assignment_result', type: 'optimization-result', label: 'Assignment', required: false }], params: [{ name: 'maximize', name: 'Maximize', type: 'select', options: ['true', 'false'], default: 'false' }], python_handler: 'handle_linear_sum_assignment', tags: ['optimization', 'scipy'] }

const linprog: NodeTypeDefinition = { id: 'scipy.linprog', name: 'Linear Programming', category: 'Optimization', icon: 'chart', inputs: [{ name: 'c_data', name: 'Objective Coeffs', type: 'xy-data', required: true }, { name: 'A_ub_data', name: 'Constraint Matrix', type: 'matrix-data', required: true }, { name: 'b_ub_data', name: 'Constraint RHS', type: 'xy-data', required: true }], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Solution', required: false }], params: [{ name: 'method', name: 'Method', type: 'select', options: ['highs', 'highs-ds', 'highs-ipm'], default: 'highs' }], python_handler: 'handle_linprog', tags: ['optimization', 'scipy'] }

const linregress: NodeTypeDefinition = { id: 'scipy.linregress', name: 'Linear Regression', category: 'Statistics', icon: 'chart', inputs: [{ name: 'x', name: 'X Data', type: 'xy-data', required: true }, { name: 'y', name: 'Y Data', type: 'xy-data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Regression Result', required: false }], params: [], python_handler: 'handle_linregress', tags: ['statistics', 'scipy'] }

const lmoment: NodeTypeDefinition = { id: 'scipy.lmoment', name: 'L-Moment', category: 'Statistics', icon: 'chart', inputs: [{ name: 'data', name: 'Data', type: 'xy-data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'L-Moment Value', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 1 }], python_handler: 'handle_lmoment', tags: ['statistics', 'scipy'] }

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
  registerNodeType(linprog)
  registerNodeType(linregress)
  registerNodeType(lmoment)
}
