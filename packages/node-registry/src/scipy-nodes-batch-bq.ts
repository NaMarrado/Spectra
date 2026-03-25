import { registerNodeType } from '@spectra/graph-engine';

export const sweepPolySignal = { nodeType: 'scipy.signal.sweep_poly', label: 'Sweep Polynomial Signal', category: 'SciPy Signal', description: 'Generate a frequency sweep (chirp) with polynomial phase', ports: { inputs: [], outputs: [{ id: 'result', label: 'Signal', type: 'xy-data' }], params: [{ id: 't_end', label: 't End', type: 'number', default: 1, required: true }, { id: 'poly_json', label: 'Polynomial', type: 'text', default: '[]', required: true }, { id: 'num_points', label: 'Num Points', type: 'number', default: 1000, required: true }, { id: 'phi', label: 'Phase Offset', type: 'number', default: 0, required: true }], tags: ['scipy', 'signal'] };

export const tRoots = { nodeType: 'scipy.special.t_roots', label: 'Chebyshev T Roots', category: 'SciPy Special', description: 'Roots and weights of Chebyshev polynomial of the first kind', ports: { inputs: [], outputs: [{ id: 'result', label: 'Roots & Weights', type: 'matrix-data' }], params: [{ id: 'n', label: 'Order N', type: 'number', default: 10, required: true }], tags: ['scipy', 'special', 'quadrature'] };

export const tanhsinh = { nodeType: 'scipy.integrate.tanhsinh', label: 'Tanh-Sinh Integration', category: 'SciPy Integrate', description: 'Adaptive tanh-sinh quadrature integration', ports: { inputs: [], outputs: [{ id: 'result', label: 'Integration Result', type: 'stats-result' }], params: [{ id: 'expression', label: 'Function', type: 'text', default: 'x**2', required: true }, { id: 'a', label: 'Lower Limit', type: 'number', default: 0, required: true }, { id: 'b', label: 'Upper Limit', type: 'number', default: 1, required: true }], tags: ['scipy', 'integrate', 'numerical'] };

export const theilslopes = { nodeType: 'scipy.stats.theilslopes', label: 'Theil-Sen Slope', category: 'SciPy Stats', description: 'Non-parametric linear regression using Theil-Sen estimator', ports: { inputs: [{ id: 'x', label: 'X Data', type: 'number' }, { id: 'y', label: 'Y Data', type: 'number' }], outputs: [{ id: 'result', label: 'Regression Stats', type: 'stats-result' }], params: [], tags: ['scipy', 'stats', 'regression'] };

export const tplquad = { nodeType: 'scipy.integrate.tplquad', label: 'Triple Integration', category: 'SciPy Integrate', description: 'Adaptive triple integration over a rectangular region', ports: { inputs: [], outputs: [{ id: 'result', label: 'Integration Result', type: 'stats-result' }], params: [{ id: 'expression', label: 'Function f(z,y,x)', type: 'text', default: 'z*y*x', required: true }, { id: 'x_low', label: 'X Low', type: 'number', default: 0, required: true }, { id: 'x_high', label: 'X High', type: 'number', default: 1, required: true }, { id: 'y_low', label: 'Y Low', type: 'number', default: 0, required: true }, { id: 'y_high', label: 'Y High', type: 'number', default: 1, required: true }, { id: 'z_low', label: 'Z Low', type: 'number', default: 0, required: true }, { id: 'z_high', label: 'Z High', type: 'number', default: 1, required: true }], tags: ['scipy', 'integrate', 'numerical'] };

export const trimMean = { nodeType: 'scipy.stats.trim_mean', label: 'Trimmed Mean', category: 'SciPy Stats', description: 'Compute mean of array after trimming proportion of data from edges', ports: { inputs: [{ id: 'data', label: 'Data', type: 'number' }], outputs: [{ id: 'result', label: 'Trimmed Mean', type: 'stats-result' }], params: [{ id: 'proportiontocut', label: 'Proportion to Cut', type: 'number', default: 0.1, required: true }], tags: ['scipy', 'stats', 'descriptive'] };

export const tsRoots = { nodeType: 'scipy.special.ts_roots', label: 'Chebyshev U Roots', category: 'SciPy Special', description: 'Roots and weights of Chebyshev polynomial of the second kind', ports: { inputs: [], outputs: [{ id: 'result', label: 'Roots & Weights', type: 'matrix-data' }], params: [{ id: 'n', label: 'Order N', type: 'number', default: 10, required: true }], tags: ['scipy', 'special', 'quadrature'] };

export const ttestIndFromStats = { nodeType: 'scipy.stats.ttest_ind_from_stats', label: 'T-Test from Statistics', category: 'SciPy Stats', description: 'Independent samples t-test using summary statistics', ports: { inputs: [], outputs: [{ id: 'result', label: 'Test Result', type: 'stats-result' }], params: [{ id: 'mean1', label: 'Mean 1', type: 'number', default: 0, required: true }, { id: 'std1', label: 'Std 1', type: 'number', default: 1, required: true }, { id: 'nobs1', label: 'N Obs 1', type: 'number', default: 1, required: true }, { id: 'mean2', label: 'Mean 2', type: 'number', default: 0, required: true }, { id: 'std2', label: 'Std 2', type: 'number', default: 1, required: true }, { id: 'nobs2', label: 'N Obs 2', type: 'number', default: 1, required: true }, { id: 'alternative', label: 'Alternative', type: 'select', options: [{ value: 'two-sided', label: 'Two-sided' }, { value: 'less', label: 'Less' }, { value: 'greater', label: 'Greater' }], default: 'two-sided', required: true }], tags: ['scipy', 'stats', 'hypothesis-testing'] };

export const ttestRel = { nodeType: 'scipy.stats.ttest_rel', label: 'Paired T-Test', category: 'SciPy Stats', description: 'Paired (dependent) samples t-test', ports: { inputs: [{ id: 'a', label: 'Sample A', type: 'xy-data' }, { id: 'b', label: 'Sample B', type: 'xy-data' }], outputs: [{ id: 'result', label: 'Test Result', type: 'stats-result' }], params: [{ id: 'alternative', label: 'Alternative', type: 'select', options: [{ value: 'two-sided', label: 'Two-sided' }, { value: 'less', label: 'Less' }, { value: 'greater', label: 'Greater' }], default: 'two-sided', required: true }], tags: ['scipy', 'stats', 'hypothesis-testing'] };

export const tukeyHsd = { nodeType: 'scipy.stats.tukey_hsd', label: 'Tukey HSD Test', category: 'SciPy Stats', description: 'Tukey Honestly Significant Difference test for multiple comparisons', ports: { inputs: [{ id: 'group1', label: 'Group 1', type: 'number' }, { id: 'group2', label: 'Group 2', type: 'number' }, { id: 'group3', label: 'Group 3', type: 'number' }], outputs: [{ id: 'result', label: 'Test Result', type: 'stats-result' }], params: [], tags: ['scipy', 'stats', 'hypothesis-testing'] };

export const uRoots = { nodeType: 'scipy.special.u_roots', label: 'Hermite U Roots', category: 'SciPy Special', description: 'Roots and weights of Hermite polynomial (physicists definition)', ports: { inputs: [], outputs: [{ id: 'result', label: 'Roots & Weights', type: 'matrix-data' }], params: [{ id: 'n', label: 'Order N', type: 'number', default: 10, required: true }], tags: ['scipy', 'special', 'quadrature'] };

export const uniformDirection = { nodeType: 'scipy.stats.uniform_direction', label: 'Uniform Direction', category: 'SciPy Stats', description: 'Random samples from uniform distribution on sphere surface', ports: { inputs: [], outputs: [{ id: 'result', label: 'Samples', type: 'matrix-data' }], params: [{ id: 'dim', label: 'Dimension', type: 'number', default: 3, required: true }, { id: 'size', label: 'Sample Size', type: 'number', default: 100, required: true }], tags: ['scipy', 'stats', 'distribution'] };

export const unitImpulseSignal = { nodeType: 'scipy.signal.unit_impulse', label: 'Unit Impulse', category: 'SciPy Signal', description: 'Generate unit impulse signal at specified location', ports: { inputs: [], outputs: [{ id: 'result', label: 'Signal', type: 'xy-data' }], params: [{ id: 'shape_size', label: 'Shape Size', type: 'number', default: 100, required: true }, { id: 'idx', label: 'Index', type: 'text', default: 'mid', required: false }], tags: ['scipy', 'signal'] };

export const unitaryGroup = { nodeType: 'scipy.stats.unitary_group', label: 'Unitary Group', category: 'SciPy Stats', description: 'Random samples from unitary group U(N)', ports: { inputs: [], outputs: [{ id: 'result', label: 'Samples', type: 'matrix-data' }], params: [{ id: 'dim', label: 'Dimension', type: 'number', default: 3, required: true }, { id: 'size', label: 'Sample Size', type: 'number', default: 1, required: true }], tags: ['scipy', 'stats', 'distribution', 'quantum'] };

export const upfirdnSignal = { nodeType: 'scipy.signal.upfirdn', label: 'FIR Filter Resample', category: 'SciPy Signal', description: 'Upsample, apply FIR filter, and downsample', ports: { inputs: [{ id: 'h', label: 'Filter Coefficients', type: 'xy-data' }, { id: 'x', label: 'Input Signal', type: 'xy-data' }], outputs: [{ id: 'result', label: 'Output Signal', type: 'xy-data' }], params: [{ id: 'up', label: 'Upsample Factor', type: 'number', default: 1, required: true }, { id: 'down', label: 'Downsample Factor', type: 'number', default: 1, required: true }], tags: ['scipy', 'signal', 'filter'] };

export const usRoots = { nodeType: 'scipy.special.us_roots', label: 'Hermite U Generalized Roots', category: 'SciPy Special', description: 'Roots and weights of generalized Hermite polynomial (physicists)', ports: { inputs: [], outputs: [{ id: 'result', label: 'Roots & Weights', type: 'matrix-data' }], params: [{ id: 'n', label: 'Order N', type: 'number', default: 10, required: true }], tags: ['scipy', 'special', 'quadrature'] };

export const variation = { nodeType: 'scipy.stats.variation', label: 'Coefficient of Variation', category: 'SciPy Stats', description: 'Compute coefficient of variation (std/mean)', ports: { inputs: [{ id: 'data', label: 'Data', type: 'number' }], outputs: [{ id: 'result', label: 'CV Value', type: 'stats-result' }], params: [], tags: ['scipy', 'stats', 'descriptive'] };

export const vectorstrengthSignal = { nodeType: 'scipy.signal.vectorstrength', label: 'Vector Strength', category: 'SciPy Signal', description: 'Compute vector strength and phase for event timing', ports: { inputs: [{ id: 'events', label: 'Event Times', type: 'xy-data' }], outputs: [{ id: 'result', label: 'Strength & Phase', type: 'stats-result' }], params: [{ id: 'period', label: 'Period', type: 'number', default: 1.0, required: true }], tags: ['scipy', 'signal'] };

export const vonmisesFisher = { nodeType: 'scipy.stats.vonmises_fisher', label: 'Von Mises-Fisher', category: 'SciPy Stats', description: 'Von Mises-Fisher distribution on hypersphere for directional data', ports: { inputs: [{ id: 'x', label: 'Evaluation Points', type: 'matrix-data' }], outputs: [{ id: 'result', label: 'Distribution Result', type: 'any' }], params: [{ id: 'operation', label: 'Operation', type: 'select', options: [{ value: 'sample', label: 'Sample' }, { value: 'pdf', label: 'PDF' }, { value: 'logpdf', label: 'Log-PDF' }], default: 'sample', required: true }, { id: 'mu_json', label: 'Mean Direction', type: 'text', default: '[1, 0, 0]', required: true }, { id: 'kappa', label: 'Concentration', type: 'number', default: 1, required: true }, { id: 'size', label: 'Sample Size', type: 'number', default: 100, required: true }], tags: ['scipy', 'stats', 'distribution', 'spherical'] };

export const wassersteinDistance = { nodeType: 'scipy.stats.wasserstein_distance', label: 'Wasserstein Distance', category: 'SciPy Stats', description: 'Compute Wasserstein (earth mover) distance between distributions', ports: { inputs: [{ id: 'u', label: 'Distribution U', type: 'number' }, { id: 'v', label: 'Distribution V', type: 'number' }], outputs: [{ id: 'result', label: 'Distance', type: 'stats-result' }], params: [], tags: ['scipy', 'stats', 'distance'] };

export function registerScipyBatchBq() {
  registerNodeType(sweepPolySignal);
  registerNodeType(tRoots);
  registerNodeType(tanhsinh);
  registerNodeType(theilslopes);
  registerNodeType(tplquad);
  registerNodeType(trimMean);
  registerNodeType(tsRoots);
  registerNodeType(ttestIndFromStats);
  registerNodeType(ttestRel);
  registerNodeType(tukeyHsd);
  registerNodeType(uRoots);
  registerNodeType(uniformDirection);
  registerNodeType(unitImpulseSignal);
  registerNodeType(unitaryGroup);
  registerNodeType(upfirdnSignal);
  registerNodeType(usRoots);
  registerNodeType(variation);
  registerNodeType(vectorstrengthSignal);
  registerNodeType(vonmisesFisher);
  registerNodeType(wassersteinDistance);
}
