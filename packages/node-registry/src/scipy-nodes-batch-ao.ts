import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const ndimageVariance: NodeTypeDefinition = { id: 'scipy.ndimage-variance', name: 'Variance', category: 'image-processing', icon: 'V', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Variance', required: false }], params: [{ name: 'index_json', label: 'Index', type: 'text', default: '[]' }], python_handler: 'ndimage_variance', tags: ['mathematics'] }

const ndimageVectorizedFilter: NodeTypeDefinition = { id: 'scipy.ndimage-vectorized-filter', name: 'Vectorized Filter', category: 'image-processing', icon: 'V', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }, { name: 'function', label: 'Function', type: 'select', default: 'mean', options: [{ label: 'Mean', value: 'mean' }, { label: 'Median', value: 'median' }, { label: 'Max', value: 'max' }, { label: 'Min', value: 'min' }] }], python_handler: 'ndimage_vectorized_filter', tags: ['mathematics'] }

const ndimageWatershedIft: NodeTypeDefinition = { id: 'scipy.ndimage-watershed-ift', name: 'Watershed IFT', category: 'image-processing', icon: 'W', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'markers', type: 'matrix-data', label: 'Markers', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Segmented', required: false }], params: [], python_handler: 'ndimage_watershed_ift', tags: ['mathematics'] }

const ndimageWhiteTophat: NodeTypeDefinition = { id: 'scipy.ndimage-white-tophat', name: 'White Tophat', category: 'image-processing', icon: 'T', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_white_tophat', tags: ['mathematics'] }

const ndimageZoom: NodeTypeDefinition = { id: 'scipy.ndimage-zoom', name: 'Zoom', category: 'image-processing', icon: 'Z', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Zoomed', required: false }], params: [{ name: 'zoom_factor', label: 'Zoom', type: 'number', default: 2.0 }, { name: 'order', label: 'Order', type: 'number', default: 3 }], python_handler: 'ndimage_zoom', tags: ['mathematics'] }

const newtonCotes: NodeTypeDefinition = { id: 'scipy.newton-cotes', name: 'Newton-Cotes Weights', category: 'integration', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Weights', required: false }], params: [{ name: 'rn', label: 'Order', type: 'number', default: 1 }], python_handler: 'newton_cotes', tags: ['mathematics'] }

const newtonKrylov: NodeTypeDefinition = { id: 'scipy.newton-krylov', name: 'Newton-Krylov Solver', category: 'optimization', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Root', required: false }], params: [{ name: 'expression', label: 'f(x)', type: 'text', default: 'x**2 - 2' }, { name: 'x0', label: 'x0', type: 'number', default: 1.0 }], python_handler: 'newton_krylov', tags: ['mathematics'] }

const nextFastLen: NodeTypeDefinition = { id: 'scipy.next-fast-len', name: 'Next Fast FFT Length', category: 'transforms', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Length', required: false }], params: [{ name: 'target', label: 'Target', type: 'number', default: 1 }], python_handler: 'next_fast_len', tags: ['mathematics'] }

const nnls: NodeTypeDefinition = { id: 'scipy.nnls', name: 'Non-negative Least Squares', category: 'optimization', icon: 'N', inputs: [{ name: 'matrix_a', type: 'matrix-data', label: 'A', required: true }, { name: 'vector_b', type: 'matrix-data', label: 'b', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [], python_handler: 'nnls', tags: ['mathematics'] }

const normalInverseGamma: NodeTypeDefinition = { id: 'scipy.normal-inverse-gamma', name: 'Normal Inverse Gamma', category: 'statistics', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PDF', value: 'pdf' }, { label: 'Log-PDF', value: 'logpdf' }] }, { name: 'loc', label: 'Location', type: 'number', default: 0 }, { name: 'variance_shape', label: 'Shape', type: 'number', default: 1 }, { name: 'variance_scale', label: 'Scale', type: 'number', default: 1 }, { name: 'size', label: 'Size', type: 'number', default: 1000 }], python_handler: 'normal_inverse_gamma', tags: ['mathematics'] }

const normaltest: NodeTypeDefinition = { id: 'scipy.normaltest', name: 'Normality Test', category: 'statistics', icon: 'N', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'stats-result', label: 'Result', required: false }], params: [], python_handler: 'normaltest', tags: ['mathematics'] }

const nquad: NodeTypeDefinition = { id: 'scipy.nquad', name: 'N-D Quadrature', category: 'integration', icon: 'N', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Integral', required: false }], params: [{ name: 'expression', label: 'f(x,y,...)', type: 'text', default: 'x*y' }, { name: 'ranges_json', label: 'Ranges', type: 'text', default: '[[0,1],[0,1]]' }], python_handler: 'nquad', tags: ['mathematics'] }

const nsum: NodeTypeDefinition = { id: 'scipy.nsum', name: 'Series Sum', category: 'integration', icon: 'S', inputs: [], outputs: [{ name: 'result', type: 'number', label: 'Sum', required: false }], params: [{ name: 'expression', label: 'f(k)', type: 'text', default: '1/k**2' }, { name: 'a', label: 'Start', type: 'number', default: 1 }, { name: 'b', label: 'End', type: 'number', default: 100 }], python_handler: 'nsum', tags: ['mathematics'] }

const nullSpace: NodeTypeDefinition = { id: 'scipy.null-space', name: 'Null Space', category: 'linear-algebra', icon: 'N', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Null Space', required: false }], params: [], python_handler: 'null_space', tags: ['mathematics'] }

const oaconvolveSignal: NodeTypeDefinition = { id: 'scipy.oaconvolve', name: 'Overlap-Add Convolve', category: 'signal-processing', icon: 'O', inputs: [{ name: 'in1', type: 'matrix-data', label: 'Signal 1', required: true }, { name: 'in2', type: 'matrix-data', label: 'Signal 2', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Convolved', required: false }], params: [{ name: 'mode', label: 'Mode', type: 'select', default: 'full', options: [{ label: 'Full', value: 'full' }, { label: 'Valid', value: 'valid' }, { label: 'Same', value: 'same' }] }], python_handler: 'oaconvolve_signal', tags: ['mathematics'] }

const odeintNode: NodeTypeDefinition = { id: 'scipy.odeint', name: 'ODE Integration', category: 'integration', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Solution', required: false }], params: [{ name: 'expression', label: 'dy/dt', type: 'text', default: '-0.5*y' }, { name: 'y0', label: 'y(0)', type: 'number', default: 1 }, { name: 't_start', label: 't Start', type: 'number', default: 0 }, { name: 't_end', label: 't End', type: 'number', default: 10 }, { name: 'num_points', label: 'Points', type: 'number', default: 200 }], python_handler: 'odeint', tags: ['mathematics', 'quantum', 'chemistry'] }

const orderFilterSignal: NodeTypeDefinition = { id: 'scipy.order-filter', name: 'Order Filter', category: 'signal-processing', icon: 'O', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Filtered', required: false }], params: [{ name: 'domain_size', label: 'Domain', type: 'number', default: 3 }, { name: 'rank', label: 'Rank', type: 'number', default: 0 }], python_handler: 'order_filter_signal', tags: ['mathematics'] }

const orderStatistic: NodeTypeDefinition = { id: 'scipy.order-statistic', name: 'Order Statistic', category: 'statistics', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'distribution', label: 'Distribution', type: 'select', default: 'norm', options: [{ label: 'Normal', value: 'norm' }, { label: 'Exponential', value: 'expon' }, { label: 'Uniform', value: 'uniform' }] }, { name: 'n', label: 'N', type: 'number', default: 10 }, { name: 'k', label: 'K', type: 'number', default: 1 }, { name: 'operation', label: 'Operation', type: 'select', default: 'sample', options: [{ label: 'Sample', value: 'sample' }, { label: 'PDF', value: 'pdf' }, { label: 'CDF', value: 'cdf' }] }, { name: 'num_points', label: 'Points', type: 'number', default: 200 }], python_handler: 'order_statistic', tags: ['mathematics'] }

const orthNode: NodeTypeDefinition = { id: 'scipy.orth', name: 'Orthonormalization', category: 'linear-algebra', icon: 'O', inputs: [{ name: 'matrix', type: 'matrix-data', label: 'Matrix', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Orthonormal', required: false }], params: [], python_handler: 'orth', tags: ['mathematics'] }

const orthoGroup: NodeTypeDefinition = { id: 'scipy.ortho-group', name: 'Orthogonal Group', category: 'statistics', icon: 'O', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Matrix', required: false }], params: [{ name: 'dim', label: 'Dimension', type: 'number', default: 3 }, { name: 'size', label: 'Size', type: 'number', default: 1 }], python_handler: 'ortho_group', tags: ['mathematics'] }

export function registerScipyBatchAo() {
  registerNodeType(ndimageVariance)
  registerNodeType(ndimageVectorizedFilter)
  registerNodeType(ndimageWatershedIft)
  registerNodeType(ndimageWhiteTophat)
  registerNodeType(ndimageZoom)
  registerNodeType(newtonCotes)
  registerNodeType(newtonKrylov)
  registerNodeType(nextFastLen)
  registerNodeType(nnls)
  registerNodeType(normalInverseGamma)
  registerNodeType(normaltest)
  registerNodeType(nquad)
  registerNodeType(nsum)
  registerNodeType(nullSpace)
  registerNodeType(oaconvolveSignal)
  registerNodeType(odeintNode)
  registerNodeType(orderFilterSignal)
  registerNodeType(orderStatistic)
  registerNodeType(orthNode)
  registerNodeType(orthoGroup)
}
