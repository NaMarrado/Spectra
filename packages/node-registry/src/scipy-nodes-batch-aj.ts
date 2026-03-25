import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const logmNode: NodeTypeDefinition = { id: 'scipy.logm', name: 'Matrix Logarithm', category: 'Linear Algebra', icon: 'Λ', inputs: [{ name: 'matrix', label: 'Matrix', type: 'matrix-data' }], outputs: [{ name: 'result', label: 'Result', type: 'matrix-data' }], params: [], python_handler: 'logm', tags: ['linear-algebra', 'scipy'] }

const lombscargleNode: NodeTypeDefinition = { id: 'scipy.lombscargle', name: 'Lomb-Scargle Periodogram', category: 'Signal Processing', icon: '~', inputs: [{ name: 'x_times', label: 'X Times', type: 'xy-data' }, { name: 'y_values', label: 'Y Values', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Periodogram', type: 'spectrum-result' }], params: [{ name: 'freq_min', label: 'Freq Min', type: 'number', defaultValue: 0.1 }, { name: 'freq_max', label: 'Freq Max', type: 'number', defaultValue: 10 }, { name: 'num_freqs', label: 'Num Freqs', type: 'number', defaultValue: 500 }], python_handler: 'lombscargle_signal', tags: ['signal-processing', 'scipy'] }

const lsimNode: NodeTypeDefinition = { id: 'scipy.lsim', name: 'Linear System Simulation', category: 'Signal Processing', icon: '→', inputs: [{ name: 'system_num', label: 'Numerator', type: 'xy-data' }, { name: 'system_den', label: 'Denominator', type: 'xy-data' }, { name: 'u', label: 'Input', type: 'xy-data' }], outputs: [{ name: 'tout', label: 'Time Out', type: 'xy-data' }, { name: 'yout', label: 'Output', type: 'xy-data' }, { name: 'xout', label: 'State', type: 'xy-data' }], params: [{ name: 't_end', label: 'T End', type: 'number', defaultValue: 1 }, { name: 'num_points', label: 'Num Points', type: 'number', defaultValue: 200 }], python_handler: 'lsim_system', tags: ['signal-processing', 'scipy'] }

const lsqLinearNode: NodeTypeDefinition = { id: 'scipy.lsq_linear', name: 'Linear Least Squares', category: 'Optimization', icon: '∑', inputs: [{ name: 'matrix_a', label: 'Matrix A', type: 'matrix-data' }, { name: 'vector_b', label: 'Vector B', type: 'xy-data' }], outputs: [{ name: 'lsq_result', label: 'Result', type: 'optimization-result' }], params: [{ name: 'bounds_low', label: 'Bounds Low', type: 'number', defaultValue: -1e10 }, { name: 'bounds_high', label: 'Bounds High', type: 'number', defaultValue: 1e10 }, { name: 'method', label: 'Method', type: 'select', options: ['trf', 'bvls'], defaultValue: 'trf' }], python_handler: 'lsq_linear', tags: ['optimization', 'scipy'] }

const luNode: NodeTypeDefinition = { id: 'scipy.lu', name: 'LU Decomposition', category: 'Linear Algebra', icon: 'L', inputs: [{ name: 'matrix', label: 'Matrix', type: 'matrix-data' }], outputs: [{ name: 'P', label: 'P', type: 'matrix-data' }, { name: 'L', label: 'L', type: 'matrix-data' }, { name: 'U', label: 'U', type: 'matrix-data' }], params: [], python_handler: 'lu', tags: ['linear-algebra', 'scipy'] }

const luFactorNode: NodeTypeDefinition = { id: 'scipy.lu_factor', name: 'LU Factor', category: 'Linear Algebra', icon: 'L', inputs: [{ name: 'matrix', label: 'Matrix', type: 'matrix-data' }], outputs: [{ name: 'lu', label: 'LU', type: 'matrix-data' }, { name: 'piv', label: 'Pivot', type: 'xy-data' }], params: [], python_handler: 'lu_factor_handler', tags: ['linear-algebra', 'scipy'] }

const luSolveNode: NodeTypeDefinition = { id: 'scipy.lu_solve', name: 'LU Solve', category: 'Linear Algebra', icon: 'L', inputs: [{ name: 'lu', label: 'LU', type: 'matrix-data' }, { name: 'piv', label: 'Pivot', type: 'xy-data' }, { name: 'b', label: 'B', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Result', type: 'xy-data' }], params: [], python_handler: 'lu_solve_handler', tags: ['linear-algebra', 'scipy'] }

const makeInterpSplineNode: NodeTypeDefinition = { id: 'scipy.make_interp_spline', name: 'Interpolating Spline', category: 'Interpolation', icon: '~', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Spline', type: 'xy-data' }], params: [{ name: 'k', label: 'Degree', type: 'number', defaultValue: 3 }, { name: 'num_points', label: 'Num Points', type: 'number', defaultValue: 100 }], python_handler: 'make_interp_spline_handler', tags: ['interpolation', 'scipy'] }

const makeLsqSplineNode: NodeTypeDefinition = { id: 'scipy.make_lsq_spline', name: 'LSQ Spline', category: 'Interpolation', icon: '~', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Spline', type: 'xy-data' }], params: [{ name: 'k', label: 'Degree', type: 'number', defaultValue: 3 }, { name: 'num_knots', label: 'Num Knots', type: 'number', defaultValue: 10 }], python_handler: 'make_lsq_spline_handler', tags: ['interpolation', 'scipy'] }

const makeSmoothingSplineNode: NodeTypeDefinition = { id: 'scipy.make_smoothing_spline', name: 'Smoothing Spline', category: 'Interpolation', icon: '~', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Spline', type: 'xy-data' }], params: [{ name: 'lam', label: 'Lambda', type: 'number' }, { name: 'num_points', label: 'Num Points', type: 'number', defaultValue: 100 }], python_handler: 'make_smoothing_spline_handler', tags: ['interpolation', 'scipy'] }

const mannwhitneyuNode: NodeTypeDefinition = { id: 'scipy.mannwhitneyu', name: 'Mann-Whitney U Test', category: 'Statistics', icon: 'U', inputs: [{ name: 'x', label: 'X', type: 'xy-data' }, { name: 'y', label: 'Y', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Result', type: 'stats-result' }], params: [{ name: 'alternative', label: 'Alternative', type: 'select', options: ['two-sided', 'less', 'greater'], defaultValue: 'two-sided' }], python_handler: 'mannwhitneyu_handler', tags: ['statistics', 'scipy'] }

const matmulToeplitzNode: NodeTypeDefinition = { id: 'scipy.matmul_toeplitz', name: 'Toeplitz Multiply', category: 'Linear Algebra', icon: 'T', inputs: [{ name: 'c_or_cr', label: 'C or CR', type: 'xy-data' }, { name: 'x', label: 'X', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Result', type: 'xy-data' }], params: [], python_handler: 'matmul_toeplitz_handler', tags: ['linear-algebra', 'scipy'] }

const matrixBalanceNode: NodeTypeDefinition = { id: 'scipy.matrix_balance', name: 'Matrix Balance', category: 'Linear Algebra', icon: 'B', inputs: [{ name: 'matrix', label: 'Matrix', type: 'matrix-data' }], outputs: [{ name: 'balanced', label: 'Balanced', type: 'matrix-data' }, { name: 'transform', label: 'Transform', type: 'matrix-data' }], params: [], python_handler: 'matrix_balance_handler', tags: ['linear-algebra', 'scipy'] }

const matrixNormalNode: NodeTypeDefinition = { id: 'scipy.matrix_normal', name: 'Matrix Normal Distribution', category: 'Statistics', icon: 'N', inputs: [{ name: 'x', label: 'X', type: 'matrix-data' }], outputs: [{ name: 'result', label: 'Result', type: 'matrix-data' }], params: [{ name: 'operation', label: 'Operation', type: 'select', options: ['sample', 'pdf', 'logpdf'], defaultValue: 'sample' }, { name: 'mean_json', label: 'Mean', type: 'text', defaultValue: '[[0, 0], [0, 0]]' }, { name: 'rowcov_json', label: 'Row Cov', type: 'text', defaultValue: '[[1, 0], [0, 1]]' }, { name: 'colcov_json', label: 'Col Cov', type: 'text', defaultValue: '[[1, 0], [0, 1]]' }, { name: 'size', label: 'Size', type: 'number', defaultValue: 100 }], python_handler: 'matrix_normal_handler', tags: ['statistics', 'scipy'] }

const matrixTNode: NodeTypeDefinition = { id: 'scipy.matrix_t', name: 'Matrix T Distribution', category: 'Statistics', icon: 'T', inputs: [{ name: 'x', label: 'X', type: 'matrix-data' }], outputs: [{ name: 'result', label: 'Result', type: 'matrix-data' }], params: [{ name: 'operation', label: 'Operation', type: 'select', options: ['sample', 'pdf', 'logpdf'], defaultValue: 'sample' }, { name: 'df', label: 'DF', type: 'number', defaultValue: 5 }, { name: 'mean_json', label: 'Mean', type: 'text', defaultValue: '[[0, 0], [0, 0]]' }, { name: 'rowcov_json', label: 'Row Cov', type: 'text', defaultValue: '[[1, 0], [0, 1]]' }, { name: 'colcov_json', label: 'Col Cov', type: 'text', defaultValue: '[[1, 0], [0, 1]]' }, { name: 'size', label: 'Size', type: 'number', defaultValue: 100 }], python_handler: 'matrix_t_handler', tags: ['statistics', 'scipy'] }

const maxLenSeqNode: NodeTypeDefinition = { id: 'scipy.max_len_seq', name: 'Max Length Sequence', category: 'Signal Processing', icon: 'S', inputs: [], outputs: [{ name: 'sequence', label: 'Sequence', type: 'xy-data' }, { name: 'state', label: 'State', type: 'xy-data' }], params: [{ name: 'nbits', label: 'N Bits', type: 'number', defaultValue: 5 }, { name: 'state_json', label: 'State', type: 'text' }, { name: 'length', label: 'Length', type: 'number' }, { name: 'taps_json', label: 'Taps', type: 'text' }], python_handler: 'max_len_seq_signal', tags: ['signal-processing', 'scipy'] }

const medfiltNode: NodeTypeDefinition = { id: 'scipy.medfilt', name: 'Median Filter', category: 'Signal Processing', icon: 'M', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Filtered', type: 'xy-data' }], params: [{ name: 'kernel_size', label: 'Kernel Size', type: 'number', defaultValue: 3 }], python_handler: 'medfilt_signal', tags: ['signal-processing', 'scipy'] }

const medfilt2dNode: NodeTypeDefinition = { id: 'scipy.medfilt2d', name: 'Median Filter 2D', category: 'Signal Processing', icon: 'M', inputs: [{ name: 'data', label: 'Data', type: 'matrix-data' }], outputs: [{ name: 'result', label: 'Filtered', type: 'matrix-data' }], params: [{ name: 'kernel_size', label: 'Kernel Size', type: 'number', defaultValue: 3 }], python_handler: 'medfilt2d_signal', tags: ['signal-processing', 'scipy'] }

const medianAbsDeviationNode: NodeTypeDefinition = { id: 'scipy.median_abs_deviation', name: 'Median Absolute Deviation', category: 'Statistics', icon: 'D', inputs: [{ name: 'data', label: 'Data', type: 'xy-data' }], outputs: [{ name: 'result', label: 'MAD', type: 'number' }], params: [{ name: 'scale', label: 'Scale', type: 'select', options: ['normal', '1.0'], defaultValue: 'normal' }], python_handler: 'median_abs_deviation_handler', tags: ['statistics', 'scipy'] }

const medianTestNode: NodeTypeDefinition = { id: 'scipy.median_test', name: 'Median Test', category: 'Statistics', icon: 'T', inputs: [{ name: 'sample1', label: 'Sample 1', type: 'xy-data' }, { name: 'sample2', label: 'Sample 2', type: 'xy-data' }], outputs: [{ name: 'result', label: 'Result', type: 'stats-result' }], params: [], python_handler: 'median_test_handler', tags: ['statistics', 'scipy'] }

export function registerScipyBatchAj() {
  registerNodeType(logmNode)
  registerNodeType(lombscargleNode)
  registerNodeType(lsimNode)
  registerNodeType(lsqLinearNode)
  registerNodeType(luNode)
  registerNodeType(luFactorNode)
  registerNodeType(luSolveNode)
  registerNodeType(makeInterpSplineNode)
  registerNodeType(makeLsqSplineNode)
  registerNodeType(makeSmoothingSplineNode)
  registerNodeType(mannwhitneyuNode)
  registerNodeType(matmulToeplitzNode)
  registerNodeType(matrixBalanceNode)
  registerNodeType(matrixNormalNode)
  registerNodeType(matrixTNode)
  registerNodeType(maxLenSeqNode)
  registerNodeType(medfiltNode)
  registerNodeType(medfilt2dNode)
  registerNodeType(medianAbsDeviationNode)
  registerNodeType(medianTestNode)
}
