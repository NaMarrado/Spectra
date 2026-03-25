import { NodeTypeDefinition, registerNodeType } from './registry';

const milp: NodeTypeDefinition = { id: 'scipy.milp', name: 'Mixed Integer Linear Program', category: 'solvers', icon: '⊕', inputs: [{ name: 'c', type: 'matrix-data', label: 'Objective Coefficients', required: true }], outputs: [{ name: 'optimization_result', type: 'optimization-result', label: 'Optimization Result', required: false }], params: [{ name: 'integrality_json', label: 'Integrality JSON', type: 'text', default: '[0, 0]' }, { name: 'bounds_json', label: 'Bounds JSON', type: 'text', default: '[[-1e10, 1e10]]' }], python_handler: 'milp', tags: ['scipy'] };

const minimumPhaseFilter: NodeTypeDefinition = { id: 'scipy.minimum-phase-filter', name: 'Minimum Phase Filter', category: 'analysis', icon: '∿', inputs: [{ name: 'h', type: 'matrix-data', label: 'Coefficients', required: true }], outputs: [{ name: 'coefficients', type: 'matrix-data', label: 'Phase Corrected', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'homomorphic' }], python_handler: 'minimum_phase_filter', tags: ['scipy', 'numpy'] };

const mode: NodeTypeDefinition = { id: 'scipy.mode', name: 'Mode', category: 'analysis', icon: '◇', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Mode & Count', required: false }], params: [], python_handler: 'mode', tags: ['scipy'] };

const moment: NodeTypeDefinition = { id: 'scipy.moment', name: 'Moment', category: 'analysis', icon: '∑', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Moment', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 2 }], python_handler: 'moment', tags: ['scipy'] };

const monteCarloTest: NodeTypeDefinition = { id: 'scipy.monte-carlo-test', name: 'Monte Carlo Test', category: 'analysis', icon: '⚗', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [{ name: 'statistic_func', label: 'Statistic Function', type: 'select', default: 'mean' }, { name: 'n_resamples', label: 'Resamples', type: 'number', default: 9999 }, { name: 'dist', label: 'Distribution', type: 'select', default: 'norm' }], python_handler: 'monte_carlo_test', tags: ['scipy'] };

const mood: NodeTypeDefinition = { id: 'scipy.mood', name: 'Mood Test', category: 'analysis', icon: '☰', inputs: [{ name: 'x', type: 'matrix-data', label: 'X Data', required: true }, { name: 'y', type: 'matrix-data', label: 'Y Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Test Result', required: false }], params: [], python_handler: 'mood', tags: ['scipy'] };

const multinomial: NodeTypeDefinition = { id: 'scipy.multinomial', name: 'Multinomial Distribution', category: 'analysis', icon: '▲', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample' }, { name: 'n', label: 'N', type: 'number', default: 10 }, { name: 'p_json', label: 'Probabilities JSON', type: 'text', default: '[0.25, 0.25, 0.25, 0.25]' }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'multinomial', tags: ['scipy'] };

const multiscaleGraphcorr: NodeTypeDefinition = { id: 'scipy.multiscale-graphcorr', name: 'Multiscale Graph Correlation', category: 'analysis', icon: '⊞', inputs: [{ name: 'x', type: 'matrix-data', label: 'X Data', required: true }, { name: 'y', type: 'matrix-data', label: 'Y Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Correlation Result', required: false }], params: [{ name: 'reps', label: 'Repetitions', type: 'number', default: 1000 }], python_handler: 'multiscale_graphcorr', tags: ['scipy'] };

const multivariateHypergeom: NodeTypeDefinition = { id: 'scipy.multivariate-hypergeom', name: 'Multivariate Hypergeometric', category: 'analysis', icon: '◯', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample' }, { name: 'm_json', label: 'M JSON', type: 'text', default: '[10, 10, 10]' }, { name: 'n', label: 'N', type: 'number', default: 5 }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'multivariate_hypergeom', tags: ['scipy'] };

const multivariateNormal: NodeTypeDefinition = { id: 'scipy.multivariate-normal', name: 'Multivariate Normal Distribution', category: 'analysis', icon: '●', inputs: [{ name: 'points', type: 'matrix-data', label: 'Points', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample' }, { name: 'mean_json', label: 'Mean JSON', type: 'text', default: '[0, 0]' }, { name: 'cov_json', label: 'Covariance JSON', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'multivariate_normal', tags: ['scipy'] };

const multivariateT: NodeTypeDefinition = { id: 'scipy.multivariate-t', name: 'Multivariate T Distribution', category: 'analysis', icon: '◈', inputs: [{ name: 'points', type: 'matrix-data', label: 'Points', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample' }, { name: 'loc_json', label: 'Location JSON', type: 'text', default: '[0, 0]' }, { name: 'shape_json', label: 'Shape JSON', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'df', label: 'Degrees of Freedom', type: 'number', default: 5 }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'multivariate_t', tags: ['scipy'] };

const ndimageAffineTransform: NodeTypeDefinition = { id: 'scipy.ndimage-affine-transform', name: 'Affine Transform', category: 'analysis', icon: '⟲', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'matrix', type: 'matrix-data', label: 'Transform Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Transformed', required: false }], params: [{ name: 'order', label: 'Interpolation Order', type: 'number', default: 3 }, { name: 'mode', label: 'Mode', type: 'select', default: 'constant' }], python_handler: 'ndimage_affine_transform', tags: ['scipy', 'numpy'] };

const ndopenBinaryClosing: NodeTypeDefinition = { id: 'scipy.ndimage-binary-closing', name: 'Binary Closing', category: 'analysis', icon: '⊕', inputs: [{ name: 'data', type: 'matrix-data', label: 'Binary Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Closed', required: false }], params: [{ name: 'iterations', label: 'Iterations', type: 'number', default: 1 }], python_handler: 'ndimage_binary_closing', tags: ['scipy', 'numpy'] };

const ndopenBinaryDilation: NodeTypeDefinition = { id: 'scipy.ndimage-binary-dilation', name: 'Binary Dilation', category: 'analysis', icon: '⬢', inputs: [{ name: 'data', type: 'matrix-data', label: 'Binary Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Dilated', required: false }], params: [{ name: 'iterations', label: 'Iterations', type: 'number', default: 1 }], python_handler: 'ndimage_binary_dilation', tags: ['scipy', 'numpy'] };

const ndopenBinaryErosion: NodeTypeDefinition = { id: 'scipy.ndimage-binary-erosion', name: 'Binary Erosion', category: 'analysis', icon: '◇', inputs: [{ name: 'data', type: 'matrix-data', label: 'Binary Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Eroded', required: false }], params: [{ name: 'iterations', label: 'Iterations', type: 'number', default: 1 }], python_handler: 'ndimage_binary_erosion', tags: ['scipy', 'numpy'] };

const ndopenBinaryFillHoles: NodeTypeDefinition = { id: 'scipy.ndimage-binary-fill-holes', name: 'Binary Fill Holes', category: 'analysis', icon: '◐', inputs: [{ name: 'data', type: 'matrix-data', label: 'Binary Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filled', required: false }], params: [], python_handler: 'ndimage_binary_fill_holes', tags: ['scipy', 'numpy'] };

const ndopenBinaryHitOrMiss: NodeTypeDefinition = { id: 'scipy.ndimage-binary-hit-or-miss', name: 'Binary Hit Or Miss', category: 'analysis', icon: '◉', inputs: [{ name: 'data', type: 'matrix-data', label: 'Binary Data', required: true }, { name: 'structure1', type: 'matrix-data', label: 'Structure 1', required: true }, { name: 'structure2', type: 'matrix-data', label: 'Structure 2', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_binary_hit_or_miss', tags: ['scipy', 'numpy'] };

const ndopenBinaryOpening: NodeTypeDefinition = { id: 'scipy.ndimage-binary-opening', name: 'Binary Opening', category: 'analysis', icon: '⊖', inputs: [{ name: 'data', type: 'matrix-data', label: 'Binary Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Opened', required: false }], params: [{ name: 'iterations', label: 'Iterations', type: 'number', default: 1 }], python_handler: 'ndimage_binary_opening', tags: ['scipy', 'numpy'] };

const ndopenBinaryPropagation: NodeTypeDefinition = { id: 'scipy.ndimage-binary-propagation', name: 'Binary Propagation', category: 'analysis', icon: '▶', inputs: [{ name: 'data', type: 'matrix-data', label: 'Binary Data', required: true }, { name: 'structure', type: 'matrix-data', label: 'Structure', required: true }, { name: 'mask', type: 'matrix-data', label: 'Mask', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Propagated', required: false }], params: [], python_handler: 'ndimage_binary_propagation', tags: ['scipy', 'numpy'] };

const ndopenBlackTophat: NodeTypeDefinition = { id: 'scipy.ndimage-black-tophat', name: 'Black Tophat', category: 'analysis', icon: '⊢', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_black_tophat', tags: ['scipy', 'numpy'] };

export function registerScipyBatchAk() {
  registerNodeType(milp);
  registerNodeType(minimumPhaseFilter);
  registerNodeType(mode);
  registerNodeType(moment);
  registerNodeType(monteCarloTest);
  registerNodeType(mood);
  registerNodeType(multinomial);
  registerNodeType(multiscaleGraphcorr);
  registerNodeType(multivariateHypergeom);
  registerNodeType(multivariateNormal);
  registerNodeType(multivariateT);
  registerNodeType(ndimageAffineTransform);
  registerNodeType(ndopenBinaryClosing);
  registerNodeType(ndopenBinaryDilation);
  registerNodeType(ndopenBinaryErosion);
  registerNodeType(ndopenBinaryFillHoles);
  registerNodeType(ndopenBinaryHitOrMiss);
  registerNodeType(ndopenBinaryOpening);
  registerNodeType(ndopenBinaryPropagation);
  registerNodeType(ndopenBlackTophat);
}
