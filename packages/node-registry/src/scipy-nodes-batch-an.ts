import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const ndimageMinimum: NodeTypeDefinition = { id: 'scipy.ndimage-minimum', name: 'Minimum', category: 'image-processing', icon: 'm', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Minimum', required: false }], params: [{ name: 'index_json', label: 'Index', type: 'text', default: '[]' }], python_handler: 'ndimage_minimum', tags: ['mathematics'] }

const ndimageMinimumFilter: NodeTypeDefinition = { id: 'scipy.ndimage-minimum-filter', name: 'Minimum Filter', category: 'image-processing', icon: 'm', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_minimum_filter', tags: ['mathematics'] }

const ndimageMinimumFilter1d: NodeTypeDefinition = { id: 'scipy.ndimage-minimum-filter1d', name: 'Minimum Filter 1D', category: 'image-processing', icon: 'm', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }, { name: 'axis', label: 'Axis', type: 'number', default: 0 }], python_handler: 'ndimage_minimum_filter1d', tags: ['mathematics'] }

const ndimageMinimumPosition: NodeTypeDefinition = { id: 'scipy.ndimage-minimum-position', name: 'Minimum Position', category: 'image-processing', icon: 'm', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Position', required: false }], params: [{ name: 'index_json', label: 'Index', type: 'text', default: '[]' }], python_handler: 'ndimage_minimum_position', tags: ['mathematics'] }

const ndimageMorphologicalGradient: NodeTypeDefinition = { id: 'scipy.ndimage-morphological-gradient', name: 'Morphological Gradient', category: 'image-processing', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_morphological_gradient', tags: ['mathematics'] }

const ndimageMorphologicalLaplace: NodeTypeDefinition = { id: 'scipy.ndimage-morphological-laplace', name: 'Morphological Laplace', category: 'image-processing', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_morphological_laplace', tags: ['mathematics'] }

const ndimagePercentileFilter: NodeTypeDefinition = { id: 'scipy.ndimage-percentile-filter', name: 'Percentile Filter', category: 'image-processing', icon: 'P', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'percentile', label: 'Percentile', type: 'number', default: 50 }, { name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_percentile_filter', tags: ['mathematics'] }

const ndimagePrewitt: NodeTypeDefinition = { id: 'scipy.ndimage-prewitt', name: 'Prewitt Edge Detection', category: 'image-processing', icon: 'P', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Edges', required: false }], params: [{ name: 'axis', label: 'Axis', type: 'number', default: 0 }], python_handler: 'ndimage_prewitt', tags: ['mathematics'] }

const ndimageRankFilter: NodeTypeDefinition = { id: 'scipy.ndimage-rank-filter', name: 'Rank Filter', category: 'image-processing', icon: 'R', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'rank', label: 'Rank', type: 'number', default: 0 }, { name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_rank_filter', tags: ['mathematics'] }

const ndimageRotate: NodeTypeDefinition = { id: 'scipy.ndimage-rotate', name: 'Rotate', category: 'image-processing', icon: 'R', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Rotated', required: false }], params: [{ name: 'angle', label: 'Angle', type: 'number', default: 45 }, { name: 'reshape', label: 'Reshape', type: 'select', default: 'true', options: [{ label: 'Yes', value: 'true' }, { label: 'No', value: 'false' }] }, { name: 'order', label: 'Order', type: 'number', default: 3 }], python_handler: 'ndimage_rotate', tags: ['mathematics'] }

const ndimageShift: NodeTypeDefinition = { id: 'scipy.ndimage-shift', name: 'Shift', category: 'image-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Shifted', required: false }], params: [{ name: 'shift_json', label: 'Shift', type: 'text', default: '[0, 0]' }], python_handler: 'ndimage_shift', tags: ['mathematics'] }

const ndimageSobel: NodeTypeDefinition = { id: 'scipy.ndimage-sobel', name: 'Sobel Edge Detection', category: 'image-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Edges', required: false }], params: [{ name: 'axis', label: 'Axis', type: 'number', default: 0 }], python_handler: 'ndimage_sobel', tags: ['mathematics'] }

const ndimageSplineFilter: NodeTypeDefinition = { id: 'scipy.ndimage-spline-filter', name: 'Spline Filter', category: 'image-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 3 }], python_handler: 'ndimage_spline_filter', tags: ['mathematics'] }

const ndimageSplineFilter1d: NodeTypeDefinition = { id: 'scipy.ndimage-spline-filter1d', name: 'Spline Filter 1D', category: 'image-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'order', label: 'Order', type: 'number', default: 3 }, { name: 'axis', label: 'Axis', type: 'number', default: 0 }], python_handler: 'ndimage_spline_filter1d', tags: ['mathematics'] }

const ndimageStandardDeviation: NodeTypeDefinition = { id: 'scipy.ndimage-standard-deviation', name: 'Standard Deviation', category: 'image-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Std Dev', required: false }], params: [{ name: 'index_json', label: 'Index', type: 'text', default: '[]' }], python_handler: 'ndimage_standard_deviation', tags: ['mathematics'] }

const ndimageSum: NodeTypeDefinition = { id: 'scipy.ndimage-sum', name: 'Sum', category: 'image-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Sum', required: false }], params: [{ name: 'index_json', label: 'Index', type: 'text', default: '[]' }], python_handler: 'ndimage_sum', tags: ['mathematics'] }

const ndimageSumLabels: NodeTypeDefinition = { id: 'scipy.ndimage-sum-labels', name: 'Sum Labels', category: 'image-processing', icon: 'S', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Sum', required: false }], params: [{ name: 'index_json', label: 'Index', type: 'text', default: '[]' }], python_handler: 'ndimage_sum_labels', tags: ['mathematics'] }

const ndimageUniformFilter: NodeTypeDefinition = { id: 'scipy.ndimage-uniform-filter', name: 'Uniform Filter', category: 'image-processing', icon: 'U', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_uniform_filter', tags: ['mathematics'] }

const ndimageUniformFilter1d: NodeTypeDefinition = { id: 'scipy.ndimage-uniform-filter1d', name: 'Uniform Filter 1D', category: 'image-processing', icon: 'U', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }, { name: 'axis', label: 'Axis', type: 'number', default: 0 }], python_handler: 'ndimage_uniform_filter1d', tags: ['mathematics'] }

const ndimageValueIndices: NodeTypeDefinition = { id: 'scipy.ndimage-value-indices', name: 'Value Indices', category: 'image-processing', icon: 'V', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'any', label: 'Indices', required: false }], params: [], python_handler: 'ndimage_value_indices', tags: ['mathematics'] }

export function registerScipyBatchAn() {
  registerNodeType(ndimageMinimum)
  registerNodeType(ndimageMinimumFilter)
  registerNodeType(ndimageMinimumFilter1d)
  registerNodeType(ndimageMinimumPosition)
  registerNodeType(ndimageMorphologicalGradient)
  registerNodeType(ndimageMorphologicalLaplace)
  registerNodeType(ndimagePercentileFilter)
  registerNodeType(ndimagePrewitt)
  registerNodeType(ndimageRankFilter)
  registerNodeType(ndimageRotate)
  registerNodeType(ndimageShift)
  registerNodeType(ndimageSobel)
  registerNodeType(ndimageSplineFilter)
  registerNodeType(ndimageSplineFilter1d)
  registerNodeType(ndimageStandardDeviation)
  registerNodeType(ndimageSum)
  registerNodeType(ndimageSumLabels)
  registerNodeType(ndimageUniformFilter)
  registerNodeType(ndimageUniformFilter1d)
  registerNodeType(ndimageValueIndices)
}
