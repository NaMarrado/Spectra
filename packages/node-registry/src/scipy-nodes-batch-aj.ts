import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const logmNode: NodeTypeDefinition = { id: 'scipy.logm', name: 'Matrix Logarithm', category: 'linear-algebra', icon: 'L', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'logm', tags: ['mathematics', 'quantum'] }

const lombscargleSignal: NodeTypeDefinition = { id: 'scipy.lombscargle', name: 'Lomb-Scargle Periodogram', category: 'signal-processing', icon: 'L', inputs: [{ name: 'x_times', type: 'matrix-data', label: 'Times', required: true }, { name: 'y_values', type: 'matrix-data', label: 'Values', required: true }], outputs: [{ name: 'result', type: 'spectrum-result', label: 'Periodogram', required: false }], params: [{ name: 'freq_min', label: 'Freq Min', type: 'number', default: 0.1 }, { name: 'freq_max', label: 'Freq Max', type: 'number', default: 10 }, { name: 'num_freqs', label: 'Num Freqs', type: 'number', default: 500 }], python_handler: 'lombscargle_signal', tags: ['mathematics'] }

const lsimSystem: NodeTypeDefinition = { id: 'scipy.lsim', name: 'Linear System Simulation', category: 'signal-processing', icon: 'S', inputs: [{ name: 'system_num', type: 'matrix-data', label: 'Numerator', required: true }, { name: 'system_den', type: 'matrix-data', label: 'Denominator', required: true }, { name: 'u', type: 'matrix-data', label: 'Input', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Output', required: false }], params: [{ name: 't_end', label: 'End Time', type: 'number', default: 1 }, { name: 'num_points', label: 'Points', type: 'number', default: 200 }], python_handler: 'lsim_system', tags: ['mathematics'] }

const lsqLinear: NodeTypeDefinition = { id: 'scipy.lsq-linear', name: 'Linear Least Squares', category: 'optimization', icon: 'L', inputs: [{ name: 'matrix_a', type: 'matrix-data', label: 'A', required: true }, { name: 'vector_b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'optimization-result', label: 'Result', required: false }], params: [{ name: 'bounds_low', label: 'Bounds Low', type: 'number', default: -1e10 }, { name: 'bounds_high', label: 'Bounds High', type: 'number', default: 1e10 }, { name: 'method', label: 'Method', type: 'select', default: 'trf', options: [{ label: 'TRF', value: 'trf' }, { label: 'BVLS', value: 'bvls' }] }], python_handler: 'lsq_linear', tags: ['mathematics'] }

const luNode: NodeTypeDefinition = { id: 'scipy.lu', name: 'LU Decomposition', category: 'linear-algebra', icon: 'LU', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'P,L,U', required: false }], params: [], python_handler: 'lu', tags: ['mathematics', 'quantum'] }

const luFactorNode: NodeTypeDefinition = { id: 'scipy.lu-factor', name: 'LU Factor', category: 'linear-algebra', icon: 'LU', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'LU, Pivot', required: false }], params: [], python_handler: 'lu_factor', tags: ['mathematics'] }

const luSolveNode: NodeTypeDefinition = { id: 'scipy.lu-solve', name: 'LU Solve', category: 'linear-algebra', icon: 'LU', inputs: [{ name: 'lu', type: 'matrix-data', label: 'LU', required: true }, { name: 'piv', type: 'matrix-data', label: 'Pivot', required: true }, { name: 'b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [], python_handler: 'lu_solve', tags: ['mathematics'] }

const makeInterpSpline: NodeTypeDefinition = { id: 'scipy.make-interp-spline', name: 'Interpolating Spline', category: 'interpolation', icon: '~', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Spline', required: false }], params: [{ name: 'k', label: 'Degree', type: 'number', default: 3 }, { name: 'num_points', label: 'Points', type: 'number', default: 100 }], python_handler: 'make_interp_spline', tags: ['mathematics'] }

const makeLsqSpline: NodeTypeDefinition = { id: 'scipy.make-lsq-spline', name: 'LSQ Spline', category: 'interpolation', icon: '~', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Spline', required: false }], params: [{ name: 'k', label: 'Degree', type: 'number', default: 3 }, { name: 'num_knots', label: 'Knots', type: 'number', default: 10 }], python_handler: 'make_lsq_spline', tags: ['mathematics'] }

const makeSmoothingSpline: NodeTypeDefinition = { id: 'scipy.make-smoothing-spline', name: 'Smoothing Spline', category: 'interpolation', icon: '~', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Spline', required: false }], params: [{ name: 'lam', label: 'Lambda', type: 'number', default: 0 }, { name: 'num_points', label: 'Points', type: 'number', default: 100 }], python_handler: 'make_smoothing_spline', tags: ['mathematics'] }

const mannwhitneyu: NodeTypeDefinition = { id: 'scipy.mannwhitneyu', name: 'Mann-Whitney U Test', category: 'statistics', icon: 'U', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided', options: [{ label: 'Two-sided', value: 'two-sided' }, { label: 'Less', value: 'less' }, { label: 'Greater', value: 'greater' }] }], python_handler: 'mannwhitneyu', tags: ['mathematics'] }

const matmulToeplitz: NodeTypeDefinition = { id: 'scipy.matmul-toeplitz', name: 'Toeplitz Multiply', category: 'linear-algebra', icon: 'T', inputs: [{ name: 'c_or_cr', type: 'matrix-data', label: 'Toeplitz', required: true }, { name: 'x', type: 'matrix-data', label: 'x', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'matmul_toeplitz', tags: ['mathematics'] }

const matrixBalance: NodeTypeDefinition = { id: 'scipy.matrix-balance', name: 'Matrix Balance', category: 'linear-algebra', icon: 'B', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Balanced', required: false }], params: [], python_handler: 'matrix_balance', tags: ['mathematics'] }

const matrixNormal: NodeTypeDefinition = { id: 'scipy.matrix-normal', name: 'Matrix Normal Distribution', category: 'statistics', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PDF', value: 'pdf' }, { label: 'Log-PDF', value: 'logpdf' }] }, { name: 'mean_json', label: 'Mean', type: 'text', default: '[[0, 0], [0, 0]]' }, { name: 'rowcov_json', label: 'Row Cov', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'colcov_json', label: 'Col Cov', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'size', label: 'Size', type: 'number', default: 100 }], python_handler: 'matrix_normal', tags: ['mathematics'] }

const matrixT: NodeTypeDefinition = { id: 'scipy.matrix-t', name: 'Matrix T Distribution', category: 'statistics', icon: 'T', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PDF', value: 'pdf' }, { label: 'Log-PDF', value: 'logpdf' }] }, { name: 'df', label: 'DF', type: 'number', default: 5 }, { name: 'mean_json', label: 'Mean', type: 'text', default: '[[0, 0], [0, 0]]' }, { name: 'rowcov_json', label: 'Row Cov', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'colcov_json', label: 'Col Cov', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'size', label: 'Size', type: 'number', default: 100 }], python_handler: 'matrix_t', tags: ['mathematics'] }

const maxLenSeq: NodeTypeDefinition = { id: 'scipy.max-len-seq', name: 'Max Length Sequence', category: 'signal-processing', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sequence', required: false }], params: [{ name: 'nbits', label: 'Bits', type: 'number', default: 5 }, { name: 'state_json', label: 'State', type: 'text', default: '' }, { name: 'length', label: 'Length', type: 'number', default: 0 }, { name: 'taps_json', label: 'Taps', type: 'text', default: '' }], python_handler: 'max_len_seq_signal', tags: ['mathematics'] }

const medfiltSignal: NodeTypeDefinition = { id: 'scipy.medfilt', name: 'Median Filter', category: 'signal-processing', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'kernel_size', label: 'Kernel', type: 'number', default: 3 }], python_handler: 'medfilt_signal', tags: ['mathematics'] }

const medfilt2dSignal: NodeTypeDefinition = { id: 'scipy.medfilt2d', name: 'Median Filter 2D', category: 'signal-processing', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'kernel_size', label: 'Kernel', type: 'number', default: 3 }], python_handler: 'medfilt2d_signal', tags: ['mathematics'] }

const medianAbsDeviation: NodeTypeDefinition = { id: 'scipy.median-abs-deviation', name: 'Median Absolute Deviation', category: 'statistics', icon: 'D', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'MAD', required: false }], params: [{ name: 'scale', label: 'Scale', type: 'select', default: 'normal', options: [{ label: 'Normal', value: 'normal' }, { label: '1.0', value: '1.0' }] }], python_handler: 'median_abs_deviation', tags: ['mathematics'] }

const medianTest: NodeTypeDefinition = { id: 'scipy.median-test', name: 'Median Test', category: 'statistics', icon: 'M', inputs: [{ name: 'sample1', type: 'matrix-data', label: 'Sample 1', required: true }, { name: 'sample2', type: 'matrix-data', label: 'Sample 2', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'median_test', tags: ['mathematics'] }

export function registerScipyBatchAj() {
  registerNodeType(logmNode)
  registerNodeType(lombscargleSignal)
  registerNodeType(lsimSystem)
  registerNodeType(lsqLinear)
  registerNodeType(luNode)
  registerNodeType(luFactorNode)
  registerNodeType(luSolveNode)
  registerNodeType(makeInterpSpline)
  registerNodeType(makeLsqSpline)
  registerNodeType(makeSmoothingSpline)
  registerNodeType(mannwhitneyu)
  registerNodeType(matmulToeplitz)
  registerNodeType(matrixBalance)
  registerNodeType(matrixNormal)
  registerNodeType(matrixT)
  registerNodeType(maxLenSeq)
  registerNodeType(medfiltSignal)
  registerNodeType(medfilt2dSignal)
  registerNodeType(medianAbsDeviation)
  registerNodeType(medianTest)
}
