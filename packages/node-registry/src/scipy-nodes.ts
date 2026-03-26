import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'
import { registerScipyBatchAa } from './scipy-nodes-batch-aa'
import { registerScipyBatchAb } from './scipy-nodes-batch-ab'
import { registerScipyBatchAc } from './scipy-nodes-batch-ac'
import { registerScipyBatchAd } from './scipy-nodes-batch-ad'
import { registerScipyBatchAe } from './scipy-nodes-batch-ae'
import { registerScipyBatchAf } from './scipy-nodes-batch-af'
import { registerScipyBatchAg } from './scipy-nodes-batch-ag'
import { registerScipyBatchAh } from './scipy-nodes-batch-ah'
import { registerScipyBatchAi } from './scipy-nodes-batch-ai'
import { registerScipyBatchAj } from './scipy-nodes-batch-aj'
import { registerScipyBatchAk } from './scipy-nodes-batch-ak'
import { registerScipyBatchAl } from './scipy-nodes-batch-al'
import { registerScipyBatchAm } from './scipy-nodes-batch-am'
import { registerScipyBatchAn } from './scipy-nodes-batch-an'
import { registerScipyBatchAo } from './scipy-nodes-batch-ao'
import { registerScipyBatchAp } from './scipy-nodes-batch-ap'
import { registerScipyBatchAq } from './scipy-nodes-batch-aq'
import { registerScipyBatchAr } from './scipy-nodes-batch-ar'
import { registerScipyBatchAs } from './scipy-nodes-batch-as'
import { registerScipyBatchAt } from './scipy-nodes-batch-at'
import { registerScipyBatchAu } from './scipy-nodes-batch-au'
import { registerScipyBatchAv } from './scipy-nodes-batch-av'
import { registerScipyBatchAw } from './scipy-nodes-batch-aw'
import { registerScipyBatchAx } from './scipy-nodes-batch-ax'
import { registerScipyBatchAy } from './scipy-nodes-batch-ay'
import { registerScipyBatchAz } from './scipy-nodes-batch-az'
import { registerScipyBatchBa } from './scipy-nodes-batch-ba'
import { registerScipyBatchBb } from './scipy-nodes-batch-bb'
import { registerScipyBatchBc } from './scipy-nodes-batch-bc'
import { registerScipyBatchBd } from './scipy-nodes-batch-bd'
import { registerScipyBatchBe } from './scipy-nodes-batch-be'
import { registerScipyBatchBf } from './scipy-nodes-batch-bf'
import { registerScipyBatchBg } from './scipy-nodes-batch-bg'
import { registerScipyBatchBh } from './scipy-nodes-batch-bh'
import { registerScipyBatchBi } from './scipy-nodes-batch-bi'
import { registerScipyBatchBj } from './scipy-nodes-batch-bj'
import { registerScipyBatchBk } from './scipy-nodes-batch-bk'
import { registerScipyBatchBl } from './scipy-nodes-batch-bl'
import { registerScipyBatchBm } from './scipy-nodes-batch-bm'
import { registerScipyBatchBn } from './scipy-nodes-batch-bn'
import { registerScipyBatchBo } from './scipy-nodes-batch-bo'
import { registerScipyBatchBp } from './scipy-nodes-batch-bp'
import { registerScipyBatchBq } from './scipy-nodes-batch-bq'
import { registerScipyBatchBr } from './scipy-nodes-batch-br'

// ── optimize ──

const curveFit: NodeTypeDefinition = { id: 'scipy.curve-fit', name: 'Curve Fit', category: 'analysis', icon: '~', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'fit_result', type: 'fit-result', label: 'Fit', required: false }], params: [{ name: 'model', label: 'Model', type: 'select', default: 'linear', options: [{ label: 'Linear', value: 'linear' }, { label: 'Quadratic', value: 'quadratic' }, { label: 'Exponential', value: 'exponential' }, { label: 'Gaussian', value: 'gaussian' }, { label: 'Power', value: 'power' }, { label: 'Logarithmic', value: 'logarithmic' }] }], python_handler: 'curve_fit', tags: ['scipy', 'numpy', 'optics', 'quantum', 'chemistry'] }

const minimize: NodeTypeDefinition = { id: 'scipy.minimize', name: 'Minimize', category: 'solvers', icon: '\u2193', inputs: [], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Result', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2' }, { name: 'x0', label: 'Initial x\u2080', type: 'number', default: 0, min: -1000, max: 1000, step: 0.1 }, { name: 'method', label: 'Method', type: 'select', default: 'BFGS', options: [{ label: 'Nelder-Mead', value: 'Nelder-Mead' }, { label: 'Powell', value: 'Powell' }, { label: 'CG', value: 'CG' }, { label: 'BFGS', value: 'BFGS' }, { label: 'L-BFGS-B', value: 'L-BFGS-B' }, { label: 'COBYLA', value: 'COBYLA' }] }], python_handler: 'minimize', tags: ['scipy'] }

const minimizeScalar: NodeTypeDefinition = { id: 'scipy.minimize-scalar', name: 'Minimize Scalar', category: 'solvers', icon: '\u2193', inputs: [], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Result', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2' }, { name: 'method', label: 'Method', type: 'select', default: 'brent', options: [{ label: 'Brent', value: 'brent' }, { label: 'Bounded', value: 'bounded' }, { label: 'Golden', value: 'golden' }] }, { name: 'bounds_low', label: 'Lower Bound', type: 'number', default: -10, min: -10000, max: 10000, step: 0.1 }, { name: 'bounds_high', label: 'Upper Bound', type: 'number', default: 10, min: -10000, max: 10000, step: 0.1 }], python_handler: 'minimize_scalar', tags: ['scipy'] }

const rootFind: NodeTypeDefinition = { id: 'scipy.root', name: 'Root Finder', category: 'solvers', icon: '\u2070', inputs: [], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Result', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2 - 2' }, { name: 'x0', label: 'Initial x\u2080', type: 'number', default: 1, min: -1000, max: 1000, step: 0.1 }, { name: 'method', label: 'Method', type: 'select', default: 'hybr', options: [{ label: 'hybr', value: 'hybr' }, { label: 'lm', value: 'lm' }, { label: 'broyden1', value: 'broyden1' }, { label: 'anderson', value: 'anderson' }] }], python_handler: 'root_find', tags: ['scipy'] }

const leastSquaresFit: NodeTypeDefinition = { id: 'scipy.least-squares', name: 'Least Squares', category: 'analysis', icon: '\u2016', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'fit_result', type: 'fit-result', label: 'Fit', required: false }], params: [{ name: 'model', label: 'Model', type: 'select', default: 'linear', options: [{ label: 'Linear', value: 'linear' }, { label: 'Quadratic', value: 'quadratic' }, { label: 'Exponential', value: 'exponential' }, { label: 'Gaussian', value: 'gaussian' }, { label: 'Power', value: 'power' }, { label: 'Logarithmic', value: 'logarithmic' }] }], python_handler: 'least_squares_fit', tags: ['scipy', 'numpy'] }

const linprogSolve: NodeTypeDefinition = { id: 'scipy.linprog', name: 'Linear Programming', category: 'solvers', icon: 'LP', inputs: [{ name: 'c', type: 'matrix-data', label: 'Cost Vector', required: true }, { name: 'A_ub', type: 'matrix-data', label: 'A (ineq)', required: false }, { name: 'b_ub', type: 'matrix-data', label: 'b (ineq)', required: false }], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Result', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'highs', options: [{ label: 'HiGHS', value: 'highs' }, { label: 'HiGHS-DS', value: 'highs-ds' }, { label: 'HiGHS-IPM', value: 'highs-ipm' }] }], python_handler: 'linprog_solve', tags: ['scipy'] }

// ── signal ──

const butterFilter: NodeTypeDefinition = { id: 'scipy.butter-filter', name: 'Butterworth Filter', category: 'analysis', icon: '\u223F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 4, min: 1, max: 20, step: 1 }, { name: 'cutoff', label: 'Cutoff Freq', type: 'number', default: 0.1, min: 0.001, max: 1000, step: 0.01 }, { name: 'btype', label: 'Type', type: 'select', default: 'low', options: [{ label: 'Lowpass', value: 'low' }, { label: 'Highpass', value: 'high' }, { label: 'Bandpass', value: 'band' }, { label: 'Bandstop', value: 'bandstop' }] }, { name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0, min: 0.001, max: 100000, step: 1 }], python_handler: 'butter_filter', tags: ['scipy', 'numpy', 'optics'] }

const welchPsd: NodeTypeDefinition = { id: 'scipy.welch', name: 'Welch PSD', category: 'analysis', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'spectrum-result', label: 'PSD', required: false }], params: [{ name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0, min: 0.001, max: 100000, step: 1 }, { name: 'nperseg', label: 'Segment Length', type: 'number', default: 256, min: 16, max: 65536, step: 16 }, { name: 'window', label: 'Window', type: 'select', default: 'hann', options: [{ label: 'Hann', value: 'hann' }, { label: 'Hamming', value: 'hamming' }, { label: 'Blackman', value: 'blackman' }, { label: 'Bartlett', value: 'bartlett' }] }], python_handler: 'welch_psd', tags: ['scipy', 'numpy', 'quantum'] }

const spectrogramCompute: NodeTypeDefinition = { id: 'scipy.spectrogram', name: 'Spectrogram', category: 'analysis', icon: '\u2593', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'spectrogram-data', label: 'Spectrogram', required: false }], params: [{ name: 'fs', label: 'Sample Rate', type: 'number', default: 1.0, min: 0.001, max: 100000, step: 1 }, { name: 'nperseg', label: 'Segment Length', type: 'number', default: 256, min: 16, max: 65536, step: 16 }, { name: 'window', label: 'Window', type: 'select', default: 'hann', options: [{ label: 'Hann', value: 'hann' }, { label: 'Hamming', value: 'hamming' }, { label: 'Blackman', value: 'blackman' }] }], python_handler: 'spectrogram_compute', tags: ['scipy', 'numpy'] }

const findPeaks: NodeTypeDefinition = { id: 'scipy.find-peaks', name: 'Find Peaks', category: 'analysis', icon: '\u2227', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'peaks-data', label: 'Peaks', required: false }], params: [{ name: 'height', label: 'Min Height', type: 'number', default: 0, min: -1000000, max: 1000000, step: 0.1 }, { name: 'distance', label: 'Min Distance', type: 'number', default: 1, min: 1, max: 10000, step: 1 }, { name: 'prominence', label: 'Min Prominence', type: 'number', default: 0, min: 0, max: 1000000, step: 0.1 }], python_handler: 'find_peaks', tags: ['scipy', 'numpy', 'optics', 'quantum'] }

const savgolFilter: NodeTypeDefinition = { id: 'scipy.savgol-filter', name: 'Savitzky-Golay Filter', category: 'analysis', icon: '\u223C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Smoothed', required: false }], params: [{ name: 'window_length', label: 'Window Length', type: 'number', default: 11, min: 3, max: 1001, step: 2 }, { name: 'polyorder', label: 'Poly Order', type: 'number', default: 3, min: 1, max: 10, step: 1 }], python_handler: 'savgol_filter', tags: ['scipy', 'numpy', 'optics'] }

const hilbertTransform: NodeTypeDefinition = { id: 'scipy.hilbert', name: 'Hilbert Transform', category: 'analysis', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Signal', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Analytic', required: false }], params: [], python_handler: 'hilbert_transform', tags: ['scipy', 'numpy'] }

// ── interpolate ──

const interp1d: NodeTypeDefinition = { id: 'scipy.interp1d', name: 'Interpolate 1D', category: 'analysis', icon: '\u2248', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Interpolated', required: false }], params: [{ name: 'kind', label: 'Method', type: 'select', default: 'linear', options: [{ label: 'Linear', value: 'linear' }, { label: 'Nearest', value: 'nearest' }, { label: 'Quadratic', value: 'quadratic' }, { label: 'Cubic', value: 'cubic' }] }, { name: 'num_points', label: 'Output Points', type: 'number', default: 100, min: 10, max: 10000, step: 10 }], python_handler: 'interp_1d', tags: ['scipy', 'numpy', 'optics', 'quantum'] }

const cubicSpline: NodeTypeDefinition = { id: 'scipy.cubic-spline', name: 'Cubic Spline', category: 'analysis', icon: '\u0053', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Spline', required: false }], params: [{ name: 'bc_type', label: 'Boundary', type: 'select', default: 'not-a-knot', options: [{ label: 'Not-a-knot', value: 'not-a-knot' }, { label: 'Clamped', value: 'clamped' }, { label: 'Natural', value: 'natural' }] }, { name: 'num_points', label: 'Output Points', type: 'number', default: 100, min: 10, max: 10000, step: 10 }], python_handler: 'cubic_spline', tags: ['scipy', 'numpy', 'optics'] }

const univariateSpline: NodeTypeDefinition = { id: 'scipy.univariate-spline', name: 'Univariate Spline', category: 'analysis', icon: '\u0055', inputs: [{ name: 'data', type: 'xy-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'xy-data', label: 'Spline', required: false }], params: [{ name: 'smoothing', label: 'Smoothing', type: 'number', default: 0, min: 0, max: 1000, step: 0.1 }, { name: 'degree', label: 'Degree', type: 'number', default: 3, min: 1, max: 5, step: 1 }, { name: 'num_points', label: 'Output Points', type: 'number', default: 100, min: 10, max: 10000, step: 10 }], python_handler: 'univariate_spline', tags: ['scipy', 'numpy'] }

const griddataInterp: NodeTypeDefinition = { id: 'scipy.griddata', name: 'Grid Interpolation', category: 'analysis', icon: '\u25A6', inputs: [{ name: 'points', type: 'matrix-data', label: 'Points (Nx2)', required: true }, { name: 'values', type: 'matrix-data', label: 'Values (N)', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Grid', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'linear', options: [{ label: 'Nearest', value: 'nearest' }, { label: 'Linear', value: 'linear' }, { label: 'Cubic', value: 'cubic' }] }, { name: 'grid_size', label: 'Grid Size', type: 'number', default: 50, min: 10, max: 500, step: 10 }], python_handler: 'griddata_interp', tags: ['scipy'] }

const rbfInterpolator: NodeTypeDefinition = { id: 'scipy.rbf-interpolator', name: 'RBF Interpolator', category: 'analysis', icon: '\u25C9', inputs: [{ name: 'points', type: 'matrix-data', label: 'Points (Nx2)', required: true }, { name: 'values', type: 'matrix-data', label: 'Values (N)', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Grid', required: false }], params: [{ name: 'kernel', label: 'Kernel', type: 'select', default: 'thin_plate_spline', options: [{ label: 'Linear', value: 'linear' }, { label: 'Thin Plate Spline', value: 'thin_plate_spline' }, { label: 'Cubic', value: 'cubic' }, { label: 'Quintic', value: 'quintic' }, { label: 'Multiquadric', value: 'multiquadric' }, { label: 'Gaussian', value: 'gaussian' }] }, { name: 'grid_size', label: 'Grid Size', type: 'number', default: 50, min: 10, max: 500, step: 10 }], python_handler: 'rbf_interpolator', tags: ['scipy'] }

// ── stats ──

const distributionSample: NodeTypeDefinition = { id: 'scipy.distribution', name: 'Distribution', category: 'sources', icon: '\u03C6', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Data', required: false }], params: [{ name: 'distribution', label: 'Distribution', type: 'select', default: 'normal', options: [{ label: 'Normal', value: 'normal' }, { label: 'Uniform', value: 'uniform' }, { label: 'Exponential', value: 'exponential' }, { label: 'Student t', value: 't' }, { label: 'Chi\u00B2', value: 'chi2' }, { label: 'F', value: 'f' }, { label: 'Gamma', value: 'gamma' }, { label: 'Beta', value: 'beta' }, { label: 'Log-Normal', value: 'lognormal' }, { label: 'Poisson', value: 'poisson' }, { label: 'Binomial', value: 'binomial' }, { label: 'Weibull', value: 'weibull' }] }, { name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PDF', value: 'pdf' }, { label: 'CDF', value: 'cdf' }, { label: 'PPF (Quantile)', value: 'ppf' }] }, { name: 'param1', label: 'Param 1', type: 'number', default: 0, min: -1000, max: 1000, step: 0.1 }, { name: 'param2', label: 'Param 2', type: 'number', default: 1, min: 0.001, max: 1000, step: 0.1 }, { name: 'size', label: 'Size', type: 'number', default: 1000, min: 10, max: 100000, step: 100 }], python_handler: 'distribution_sample', tags: ['scipy', 'numpy'] }

const ttest: NodeTypeDefinition = { id: 'scipy.ttest', name: 'T-Test', category: 'analysis', icon: 't', inputs: [{ name: 'sample1', type: 'matrix-data', label: 'Sample 1', required: true }, { name: 'sample2', type: 'matrix-data', label: 'Sample 2', required: false }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'test_type', label: 'Type', type: 'select', default: 'independent', options: [{ label: 'Independent', value: 'independent' }, { label: 'One-Sample', value: 'one_sample' }] }, { name: 'popmean', label: 'Population Mean', type: 'number', default: 0, min: -10000, max: 10000, step: 0.1 }, { name: 'alternative', label: 'Alternative', type: 'select', default: 'two-sided', options: [{ label: 'Two-Sided', value: 'two-sided' }, { label: 'Less', value: 'less' }, { label: 'Greater', value: 'greater' }] }], python_handler: 'ttest', tags: ['scipy'] }

const pearsonCorr: NodeTypeDefinition = { id: 'scipy.pearsonr', name: 'Pearson Correlation', category: 'analysis', icon: 'r', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'pearson_corr', tags: ['scipy', 'numpy'] }

const spearmanCorr: NodeTypeDefinition = { id: 'scipy.spearmanr', name: 'Spearman Correlation', category: 'analysis', icon: '\u03C1', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'spearman_corr', tags: ['scipy', 'numpy'] }

const ksTest: NodeTypeDefinition = { id: 'scipy.kstest', name: 'KS Test', category: 'analysis', icon: 'KS', inputs: [{ name: 'sample', type: 'matrix-data', label: 'Sample', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'distribution', label: 'Distribution', type: 'select', default: 'norm', options: [{ label: 'Normal', value: 'norm' }, { label: 'Uniform', value: 'uniform' }, { label: 'Exponential', value: 'expon' }] }], python_handler: 'ks_test', tags: ['scipy'] }

const describeStats: NodeTypeDefinition = { id: 'scipy.describe', name: 'Descriptive Stats', category: 'analysis', icon: '\u03BC', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Stats', required: false }], params: [], python_handler: 'describe_stats', tags: ['scipy', 'numpy'] }

// ── integrate ──

const quadIntegrate: NodeTypeDefinition = { id: 'scipy.quad', name: 'Integrate (1D)', category: 'solvers', icon: '\u222B', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2' }, { name: 'lower', label: 'Lower Bound', type: 'number', default: 0, min: -10000, max: 10000, step: 0.1 }, { name: 'upper', label: 'Upper Bound', type: 'number', default: 1, min: -10000, max: 10000, step: 0.1 }], python_handler: 'quad_integrate', tags: ['scipy'] }

const dblquadIntegrate: NodeTypeDefinition = { id: 'scipy.dblquad', name: 'Integrate (2D)', category: 'solvers', icon: '\u222C', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'expression', label: 'f(y, x)', type: 'text', default: 'x*y' }, { name: 'x_lower', label: 'x Lower', type: 'number', default: 0, min: -10000, max: 10000, step: 0.1 }, { name: 'x_upper', label: 'x Upper', type: 'number', default: 1, min: -10000, max: 10000, step: 0.1 }, { name: 'y_lower', label: 'y Lower', type: 'number', default: 0, min: -10000, max: 10000, step: 0.1 }, { name: 'y_upper', label: 'y Upper', type: 'number', default: 1, min: -10000, max: 10000, step: 0.1 }], python_handler: 'dblquad_integrate', tags: ['scipy'] }

const odeintSolve: NodeTypeDefinition = { id: 'scipy.odeint', name: 'ODE Solver (odeint)', category: 'solvers', icon: '\u2202', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'expression', label: "dy/dt = f(y, t)", type: 'text', default: '-0.5*y' }, { name: 'y0', label: 'y(0)', type: 'number', default: 1, min: -10000, max: 10000, step: 0.1 }, { name: 't_start', label: 't Start', type: 'number', default: 0, min: -1000, max: 1000, step: 0.1 }, { name: 't_end', label: 't End', type: 'number', default: 10, min: 0.1, max: 10000, step: 1 }, { name: 'num_points', label: 'Points', type: 'number', default: 200, min: 10, max: 10000, step: 10 }], python_handler: 'odeint_solve', tags: ['scipy', 'quantum', 'chemistry'] }

// ── linalg ──

const matrixExp: NodeTypeDefinition = { id: 'scipy.expm', name: 'Matrix Exponential', category: 'solvers', icon: 'e\u1D39', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'exp(M)', required: false }], params: [], python_handler: 'matrix_exp', tags: ['scipy', 'numpy', 'quantum'] }

const matrixLog: NodeTypeDefinition = { id: 'scipy.logm', name: 'Matrix Logarithm', category: 'solvers', icon: 'ln', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'log(M)', required: false }], params: [], python_handler: 'matrix_log', tags: ['scipy', 'numpy', 'quantum'] }

const matrixSqrt: NodeTypeDefinition = { id: 'scipy.sqrtm', name: 'Matrix Square Root', category: 'solvers', icon: '\u221A', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: '\u221AM', required: false }], params: [], python_handler: 'matrix_sqrt', tags: ['scipy', 'numpy', 'quantum'] }

const schurDecomp: NodeTypeDefinition = { id: 'scipy.schur', name: 'Schur Decomposition', category: 'solvers', icon: 'Sc', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'T, Z', required: false }], params: [{ name: 'output', label: 'Output', type: 'select', default: 'real', options: [{ label: 'Real', value: 'real' }, { label: 'Complex', value: 'complex' }] }], python_handler: 'schur_decomp', tags: ['scipy', 'numpy'] }

const luDecomp: NodeTypeDefinition = { id: 'scipy.lu', name: 'LU Decomposition', category: 'solvers', icon: 'LU', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'P,L,U', required: false }], params: [], python_handler: 'lu_decomp', tags: ['scipy', 'numpy'] }

const polarDecomp: NodeTypeDefinition = { id: 'scipy.polar', name: 'Polar Decomposition', category: 'solvers', icon: 'UP', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'U, P', required: false }], params: [{ name: 'side', label: 'Side', type: 'select', default: 'right', options: [{ label: 'Right', value: 'right' }, { label: 'Left', value: 'left' }] }], python_handler: 'polar_decomp', tags: ['scipy', 'numpy'] }

// ── sparse ──

const sparseMatrix: NodeTypeDefinition = { id: 'scipy.sparse-matrix', name: 'Sparse Matrix', category: 'utility', icon: '\u2591', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Sparse', required: false }], params: [{ name: 'format', label: 'Format', type: 'select', default: 'csr', options: [{ label: 'CSR (row)', value: 'csr' }, { label: 'CSC (column)', value: 'csc' }] }], python_handler: 'sparse_matrix', tags: ['scipy', 'numpy'] }

const sparseSolve: NodeTypeDefinition = { id: 'scipy.sparse-solve', name: 'Sparse Solve', category: 'solvers', icon: 'Ax', inputs: [{ name: 'matrix_a', type: 'matrix-data', label: 'A (sparse)', required: true }, { name: 'vector_b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'x', required: false }], params: [], python_handler: 'sparse_solve', tags: ['scipy', 'numpy'] }

const sparseEigs: NodeTypeDefinition = { id: 'scipy.sparse-eigs', name: 'Sparse Eigenvalues', category: 'solvers', icon: '\u03BB', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'eigenvalue-result', label: 'Eigenvalues', required: false }], params: [{ name: 'k', label: 'Num Eigenvalues', type: 'number', default: 6, min: 1, max: 100, step: 1 }, { name: 'hermitian', label: 'Hermitian', type: 'select', default: 'false', options: [{ label: 'No (eigs)', value: 'false' }, { label: 'Yes (eigsh)', value: 'true' }] }, { name: 'which', label: 'Which', type: 'select', default: 'LM', options: [{ label: 'Largest Magnitude', value: 'LM' }, { label: 'Smallest Magnitude', value: 'SM' }, { label: 'Largest Real', value: 'LR' }, { label: 'Smallest Real', value: 'SR' }] }], python_handler: 'sparse_eigs', tags: ['scipy', 'numpy', 'quantum'] }

// ── special ──

const specialGamma: NodeTypeDefinition = { id: 'scipy.gamma', name: 'Gamma Function', category: 'utility', icon: '\u0393', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'value', label: 'Value', type: 'number', default: 1, min: -170, max: 170, step: 0.1 }, { name: 'function', label: 'Function', type: 'select', default: 'gamma', options: [{ label: '\u0393(x)', value: 'gamma' }, { label: 'ln\u0393(x)', value: 'gammaln' }] }], python_handler: 'special_gamma', tags: ['scipy'] }

const specialBessel: NodeTypeDefinition = { id: 'scipy.bessel', name: 'Bessel Function', category: 'utility', icon: 'J', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'order', label: 'Order (\u03BD)', type: 'number', default: 0, min: 0, max: 50, step: 1 }, { name: 'function', label: 'Type', type: 'select', default: 'J', options: [{ label: 'J\u03BD (1st kind)', value: 'J' }, { label: 'Y\u03BD (2nd kind)', value: 'Y' }, { label: 'I\u03BD (modified 1st)', value: 'I' }, { label: 'K\u03BD (modified 2nd)', value: 'K' }] }, { name: 'x_min', label: 'x Min', type: 'number', default: 0.1, min: 0.001, max: 1000, step: 0.1 }, { name: 'x_max', label: 'x Max', type: 'number', default: 20, min: 1, max: 10000, step: 1 }, { name: 'num_points', label: 'Points', type: 'number', default: 200, min: 10, max: 10000, step: 10 }], python_handler: 'special_bessel', tags: ['scipy', 'optics', 'quantum'] }

const specialAiry: NodeTypeDefinition = { id: 'scipy.airy', name: 'Airy Function', category: 'utility', icon: 'Ai', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'x_min', label: 'x Min', type: 'number', default: -15, min: -100, max: 100, step: 1 }, { name: 'x_max', label: 'x Max', type: 'number', default: 5, min: -100, max: 100, step: 1 }, { name: 'num_points', label: 'Points', type: 'number', default: 500, min: 10, max: 10000, step: 10 }], python_handler: 'special_airy', tags: ['scipy', 'quantum'] }

const specialErf: NodeTypeDefinition = { id: 'scipy.erf', name: 'Error Function', category: 'utility', icon: 'erf', inputs: [{ name: 'data', type: 'matrix-data', label: 'Input', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'function', label: 'Function', type: 'select', default: 'erf', options: [{ label: 'erf(x)', value: 'erf' }, { label: 'erfc(x)', value: 'erfc' }] }], python_handler: 'special_erf', tags: ['scipy', 'numpy'] }

const specialBeta: NodeTypeDefinition = { id: 'scipy.beta', name: 'Beta Function', category: 'utility', icon: '\u0392', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'a', label: 'a', type: 'number', default: 1, min: 0.001, max: 1000, step: 0.1 }, { name: 'b', label: 'b', type: 'number', default: 1, min: 0.001, max: 1000, step: 0.1 }, { name: 'function', label: 'Function', type: 'select', default: 'beta', options: [{ label: 'B(a,b)', value: 'beta' }, { label: 'I\u2093(a,b)', value: 'betainc' }] }, { name: 'x', label: 'x (for betainc)', type: 'number', default: 0.5, min: 0, max: 1, step: 0.01 }], python_handler: 'special_beta', tags: ['scipy'] }

export function registerScipyNodes() {
  registerNodeType(curveFit)
  registerNodeType(minimize)
  registerNodeType(minimizeScalar)
  registerNodeType(rootFind)
  registerNodeType(leastSquaresFit)
  registerNodeType(linprogSolve)
  registerNodeType(butterFilter)
  registerNodeType(welchPsd)
  registerNodeType(spectrogramCompute)
  registerNodeType(findPeaks)
  registerNodeType(savgolFilter)
  registerNodeType(hilbertTransform)
  registerNodeType(interp1d)
  registerNodeType(cubicSpline)
  registerNodeType(univariateSpline)
  registerNodeType(griddataInterp)
  registerNodeType(rbfInterpolator)
  registerNodeType(distributionSample)
  registerNodeType(ttest)
  registerNodeType(pearsonCorr)
  registerNodeType(spearmanCorr)
  registerNodeType(ksTest)
  registerNodeType(describeStats)
  registerNodeType(quadIntegrate)
  registerNodeType(dblquadIntegrate)
  registerNodeType(odeintSolve)
  registerNodeType(matrixExp)
  registerNodeType(matrixLog)
  registerNodeType(matrixSqrt)
  registerNodeType(schurDecomp)
  registerNodeType(luDecomp)
  registerNodeType(polarDecomp)
  registerNodeType(sparseMatrix)
  registerNodeType(sparseSolve)
  registerNodeType(sparseEigs)
  registerNodeType(specialGamma)
  registerNodeType(specialBessel)
  registerNodeType(specialAiry)
  registerNodeType(specialErf)
  registerNodeType(specialBeta)

  registerScipyBatchAa()
  registerScipyBatchAb()
  registerScipyBatchAc()
  registerScipyBatchAd()
  registerScipyBatchAe()
  registerScipyBatchAf()
  registerScipyBatchAg()
  registerScipyBatchAh()
  registerScipyBatchAi()
  registerScipyBatchAj()
  registerScipyBatchAk()
  registerScipyBatchAl()
  registerScipyBatchAm()
  registerScipyBatchAn()
  registerScipyBatchAo()
  registerScipyBatchAp()
  registerScipyBatchAq()
  registerScipyBatchAr()
  registerScipyBatchAs()
  registerScipyBatchAt()
  registerScipyBatchAu()
  registerScipyBatchAv()
  registerScipyBatchAw()
  registerScipyBatchAx()
  registerScipyBatchAy()
  registerScipyBatchAz()
  registerScipyBatchBa()
  registerScipyBatchBb()
  registerScipyBatchBc()
  registerScipyBatchBd()
  registerScipyBatchBe()
  registerScipyBatchBf()
  registerScipyBatchBg()
  registerScipyBatchBh()
  registerScipyBatchBi()
  registerScipyBatchBj()
  registerScipyBatchBk()
  registerScipyBatchBl()
  registerScipyBatchBm()
  registerScipyBatchBn()
  registerScipyBatchBo()
  registerScipyBatchBp()
  registerScipyBatchBq()
  registerScipyBatchBr()
}
