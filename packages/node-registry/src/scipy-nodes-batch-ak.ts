import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const milp: NodeTypeDefinition = { id: 'scipy.milp', name: 'Mixed Integer Linear Program', category: 'optimization', icon: 'M', inputs: [{ name: 'c', type: 'matrix-data', label: 'Objective Coefficients', required: true }], outputs: [{ name: 'result', type: 'optimization-result', label: 'Result', required: false }], params: [{ name: 'integrality_json', label: 'Integrality', type: 'text', default: '[0, 0]' }, { name: 'bounds_json', label: 'Bounds', type: 'text', default: '[[-1e10, 1e10]]' }], python_handler: 'milp', tags: ['mathematics'] }

const minimumPhaseFilter: NodeTypeDefinition = { id: 'scipy.minimum-phase-filter', name: 'Minimum Phase Filter', category: 'signal-processing', icon: 'P', inputs: [{ name: 'h', type: 'matrix-data', label: 'FIR Coefficients', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Coefficients', required: false }], params: [{ name: 'method', label: 'Method', type: 'select', default: 'homomorphic', options: [{ label: 'Homomorphic', value: 'homomorphic' }, { label: 'Hilbert', value: 'hilbert' }] }], python_handler: 'minimum_phase_filter', tags: ['mathematics'] }

const modeNode: NodeTypeDefinition = { id: 'scipy.mode', name: 'Mode', category: 'statistics', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Mode', required: false }], params: [], python_handler: 'mode', tags: ['mathematics'] }

const momentNode: NodeTypeDefinition = { id: 'scipy.moment', name: 'Moment', category: 'statistics', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Moment', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 2 }], python_handler: 'moment', tags: ['mathematics'] }

const monteCarloTest: NodeTypeDefinition = { id: 'scipy.monte-carlo-test', name: 'Monte Carlo Test', category: 'statistics', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'statistic_func', label: 'Statistic', type: 'select', default: 'mean', options: [{ label: 'Mean', value: 'mean' }, { label: 'Median', value: 'median' }, { label: 'Std', value: 'std' }] }, { name: 'n_resamples', label: 'Resamples', type: 'number', default: 9999 }, { name: 'dist', label: 'Distribution', type: 'select', default: 'norm', options: [{ label: 'Normal', value: 'norm' }, { label: 'Exponential', value: 'expon' }] }], python_handler: 'monte_carlo_test', tags: ['mathematics'] }

const moodNode: NodeTypeDefinition = { id: 'scipy.mood', name: 'Mood Test', category: 'statistics', icon: 'M', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'mood', tags: ['mathematics'] }

const multinomial: NodeTypeDefinition = { id: 'scipy.multinomial', name: 'Multinomial Distribution', category: 'statistics', icon: 'M', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PMF', value: 'pmf' }] }, { name: 'n', label: 'N', type: 'number', default: 10 }, { name: 'p_json', label: 'Probabilities', type: 'text', default: '[0.25, 0.25, 0.25, 0.25]' }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'multinomial', tags: ['mathematics'] }

const multiscaleGraphcorr: NodeTypeDefinition = { id: 'scipy.multiscale-graphcorr', name: 'Multiscale Graph Correlation', category: 'statistics', icon: 'G', inputs: [{ name: 'x', type: 'matrix-data', label: 'X', required: true }, { name: 'y', type: 'matrix-data', label: 'Y', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [{ name: 'reps', label: 'Repetitions', type: 'number', default: 1000 }], python_handler: 'multiscale_graphcorr', tags: ['mathematics'] }

const multivariateHypergeom: NodeTypeDefinition = { id: 'scipy.multivariate-hypergeom', name: 'Multivariate Hypergeometric', category: 'statistics', icon: 'H', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PMF', value: 'pmf' }] }, { name: 'm_json', label: 'Colors', type: 'text', default: '[10, 10, 10]' }, { name: 'n', label: 'Draws', type: 'number', default: 5 }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'multivariate_hypergeom', tags: ['mathematics'] }

const multivariateNormal: NodeTypeDefinition = { id: 'scipy.multivariate-normal', name: 'Multivariate Normal', category: 'statistics', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PDF', value: 'pdf' }, { label: 'Log-PDF', value: 'logpdf' }] }, { name: 'mean_json', label: 'Mean', type: 'text', default: '[0, 0]' }, { name: 'cov_json', label: 'Covariance', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'multivariate_normal', tags: ['mathematics'] }

const multivariateT: NodeTypeDefinition = { id: 'scipy.multivariate-t', name: 'Multivariate T', category: 'statistics', icon: 'T', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PDF', value: 'pdf' }, { label: 'Log-PDF', value: 'logpdf' }] }, { name: 'loc_json', label: 'Location', type: 'text', default: '[0, 0]' }, { name: 'shape_json', label: 'Shape', type: 'text', default: '[[1, 0], [0, 1]]' }, { name: 'df', label: 'DF', type: 'number', default: 5 }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'multivariate_t', tags: ['mathematics'] }

const ndimageAffineTransform: NodeTypeDefinition = { id: 'scipy.ndimage-affine-transform', name: 'Affine Transform', category: 'image-processing', icon: 'A', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'matrix', type: 'matrix-data', label: 'Transform', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Transformed', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 3 }, { name: 'mode', label: 'Mode', type: 'select', default: 'constant', options: [{ label: 'Constant', value: 'constant' }, { label: 'Nearest', value: 'nearest' }, { label: 'Reflect', value: 'reflect' }, { label: 'Wrap', value: 'wrap' }] }], python_handler: 'ndimage_affine_transform', tags: ['mathematics'] }

const ndopenBinaryClosing: NodeTypeDefinition = { id: 'scipy.ndimage-binary-closing', name: 'Binary Closing', category: 'image-processing', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Closed', required: false }], params: [{ name: 'iterations', label: 'Iterations', type: 'number', default: 1 }], python_handler: 'ndimage_binary_closing', tags: ['mathematics'] }

const ndopenBinaryDilation: NodeTypeDefinition = { id: 'scipy.ndimage-binary-dilation', name: 'Binary Dilation', category: 'image-processing', icon: 'D', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Dilated', required: false }], params: [{ name: 'iterations', label: 'Iterations', type: 'number', default: 1 }], python_handler: 'ndimage_binary_dilation', tags: ['mathematics'] }

const ndopenBinaryErosion: NodeTypeDefinition = { id: 'scipy.ndimage-binary-erosion', name: 'Binary Erosion', category: 'image-processing', icon: 'E', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Eroded', required: false }], params: [{ name: 'iterations', label: 'Iterations', type: 'number', default: 1 }], python_handler: 'ndimage_binary_erosion', tags: ['mathematics'] }

const ndopenBinaryFillHoles: NodeTypeDefinition = { id: 'scipy.ndimage-binary-fill-holes', name: 'Binary Fill Holes', category: 'image-processing', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filled', required: false }], params: [], python_handler: 'ndimage_binary_fill_holes', tags: ['mathematics'] }

const ndopenBinaryHitOrMiss: NodeTypeDefinition = { id: 'scipy.ndimage-binary-hit-or-miss', name: 'Binary Hit Or Miss', category: 'image-processing', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'structure1', type: 'matrix-data', label: 'Structure 1', required: true }, { name: 'structure2', type: 'matrix-data', label: 'Structure 2', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_binary_hit_or_miss', tags: ['mathematics'] }

const ndopenBinaryOpening: NodeTypeDefinition = { id: 'scipy.ndimage-binary-opening', name: 'Binary Opening', category: 'image-processing', icon: 'O', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Opened', required: false }], params: [{ name: 'iterations', label: 'Iterations', type: 'number', default: 1 }], python_handler: 'ndimage_binary_opening', tags: ['mathematics'] }

const ndopenBinaryPropagation: NodeTypeDefinition = { id: 'scipy.ndimage-binary-propagation', name: 'Binary Propagation', category: 'image-processing', icon: 'P', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'structure', type: 'matrix-data', label: 'Structure', required: true }, { name: 'mask', type: 'matrix-data', label: 'Mask', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Propagated', required: false }], params: [], python_handler: 'ndimage_binary_propagation', tags: ['mathematics'] }

const ndopenBlackTophat: NodeTypeDefinition = { id: 'scipy.ndimage-black-tophat', name: 'Black Tophat', category: 'image-processing', icon: 'T', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_black_tophat', tags: ['mathematics'] }

export function registerScipyBatchAk() {
  registerNodeType(milp)
  registerNodeType(minimumPhaseFilter)
  registerNodeType(modeNode)
  registerNodeType(momentNode)
  registerNodeType(monteCarloTest)
  registerNodeType(moodNode)
  registerNodeType(multinomial)
  registerNodeType(multiscaleGraphcorr)
  registerNodeType(multivariateHypergeom)
  registerNodeType(multivariateNormal)
  registerNodeType(multivariateT)
  registerNodeType(ndimageAffineTransform)
  registerNodeType(ndopenBinaryClosing)
  registerNodeType(ndopenBinaryDilation)
  registerNodeType(ndopenBinaryErosion)
  registerNodeType(ndopenBinaryFillHoles)
  registerNodeType(ndopenBinaryHitOrMiss)
  registerNodeType(ndopenBinaryOpening)
  registerNodeType(ndopenBinaryPropagation)
  registerNodeType(ndopenBlackTophat)
}
