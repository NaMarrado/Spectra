import type { NodeTypeDefinition } from '@spectra/graph-engine'
import { registerNodeType } from './registry'

const ndimageGenericFilter1d: NodeTypeDefinition = { id: 'scipy.ndimage-generic-filter1d', name: 'Generic Filter 1D', category: 'image-processing', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }, { name: 'axis', label: 'Axis', type: 'number', default: 0 }, { name: 'function', label: 'Function', type: 'select', default: 'mean', options: [{ label: 'Mean', value: 'mean' }, { label: 'Median', value: 'median' }, { label: 'Std', value: 'std' }, { label: 'Min', value: 'min' }, { label: 'Max', value: 'max' }] }], python_handler: 'ndimage_generic_filter1d', tags: ['mathematics'] }

const ndimageGenericGradientMagnitude: NodeTypeDefinition = { id: 'scipy.ndimage-generic-gradient-magnitude', name: 'Generic Gradient Magnitude', category: 'image-processing', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_generic_gradient_magnitude', tags: ['mathematics'] }

const ndimageGenericLaplace: NodeTypeDefinition = { id: 'scipy.ndimage-generic-laplace', name: 'Generic Laplace', category: 'image-processing', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_generic_laplace', tags: ['mathematics'] }

const ndimageGeometricTransform: NodeTypeDefinition = { id: 'scipy.ndimage-geometric-transform', name: 'Geometric Transform', category: 'image-processing', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_geometric_transform', tags: ['mathematics'] }

const ndimageGreyClosing: NodeTypeDefinition = { id: 'scipy.ndimage-grey-closing', name: 'Grey Closing', category: 'image-processing', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_grey_closing', tags: ['mathematics'] }

const ndimageGreyDilation: NodeTypeDefinition = { id: 'scipy.ndimage-grey-dilation', name: 'Grey Dilation', category: 'image-processing', icon: 'D', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_grey_dilation', tags: ['mathematics'] }

const ndimageGreyErosion: NodeTypeDefinition = { id: 'scipy.ndimage-grey-erosion', name: 'Grey Erosion', category: 'image-processing', icon: 'E', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_grey_erosion', tags: ['mathematics'] }

const ndimageGreyOpening: NodeTypeDefinition = { id: 'scipy.ndimage-grey-opening', name: 'Grey Opening', category: 'image-processing', icon: 'O', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_grey_opening', tags: ['mathematics'] }

const ndimageHistogram: NodeTypeDefinition = { id: 'scipy.ndimage-histogram', name: 'Histogram', category: 'image-processing', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Histogram', required: false }], params: [{ name: 'min_val', label: 'Min', type: 'number', default: 0 }, { name: 'max_val', label: 'Max', type: 'number', default: 255 }, { name: 'bins', label: 'Bins', type: 'number', default: 256 }], python_handler: 'ndimage_histogram', tags: ['mathematics'] }

const ndimageIterateStructure: NodeTypeDefinition = { id: 'scipy.ndimage-iterate-structure', name: 'Iterate Structure', category: 'image-processing', icon: 'I', inputs: [], outputs: [{ name: 'result', type: 'matrix-data', label: 'Structure', required: false }], params: [{ name: 'rank', label: 'Rank', type: 'number', default: 2 }, { name: 'connectivity', label: 'Connectivity', type: 'number', default: 1 }, { name: 'iterations', label: 'Iterations', type: 'number', default: 2 }], python_handler: 'ndimage_iterate_structure', tags: ['mathematics'] }

const ndimageLabel: NodeTypeDefinition = { id: 'scipy.ndimage-label', name: 'Label', category: 'image-processing', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Labeled', required: false }], params: [], python_handler: 'ndimage_label', tags: ['mathematics'] }

const ndimageLabeledComprehension: NodeTypeDefinition = { id: 'scipy.ndimage-labeled-comprehension', name: 'Labeled Comprehension', category: 'image-processing', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'index_json', label: 'Index', type: 'text', default: '[]' }, { name: 'func', label: 'Function', type: 'select', default: 'mean', options: [{ label: 'Mean', value: 'mean' }, { label: 'Sum', value: 'sum' }, { label: 'Min', value: 'min' }, { label: 'Max', value: 'max' }] }], python_handler: 'ndimage_labeled_comprehension', tags: ['mathematics'] }

const ndimageLaplace: NodeTypeDefinition = { id: 'scipy.ndimage-laplace', name: 'Laplace Filter', category: 'image-processing', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_laplace', tags: ['mathematics'] }

const ndimageMapCoordinates: NodeTypeDefinition = { id: 'scipy.ndimage-map-coordinates', name: 'Map Coordinates', category: 'image-processing', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'coordinates', type: 'matrix-data', label: 'Coordinates', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_map_coordinates', tags: ['mathematics'] }

const ndimageMaximum: NodeTypeDefinition = { id: 'scipy.ndimage-maximum', name: 'Maximum', category: 'image-processing', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Maximum', required: false }], params: [{ name: 'index_json', label: 'Index', type: 'text', default: '[]' }], python_handler: 'ndimage_maximum', tags: ['mathematics'] }

const ndimageMaximumFilter: NodeTypeDefinition = { id: 'scipy.ndimage-maximum-filter', name: 'Maximum Filter', category: 'image-processing', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_maximum_filter', tags: ['mathematics'] }

const ndimageMaximumFilter1d: NodeTypeDefinition = { id: 'scipy.ndimage-maximum-filter1d', name: 'Maximum Filter 1D', category: 'image-processing', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }, { name: 'axis', label: 'Axis', type: 'number', default: 0 }], python_handler: 'ndimage_maximum_filter1d', tags: ['mathematics'] }

const ndimageMaximumPosition: NodeTypeDefinition = { id: 'scipy.ndimage-maximum-position', name: 'Maximum Position', category: 'image-processing', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Position', required: false }], params: [{ name: 'index_json', label: 'Index', type: 'text', default: '[]' }], python_handler: 'ndimage_maximum_position', tags: ['mathematics'] }

const ndimageMean: NodeTypeDefinition = { id: 'scipy.ndimage-mean', name: 'Mean', category: 'image-processing', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'number', label: 'Mean', required: false }], params: [{ name: 'index_json', label: 'Index', type: 'text', default: '[]' }], python_handler: 'ndimage_mean', tags: ['mathematics'] }

const ndimageMedianFilter: NodeTypeDefinition = { id: 'scipy.ndimage-median-filter', name: 'Median Filter', category: 'image-processing', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', label: 'Size', type: 'number', default: 3 }], python_handler: 'ndimage_median_filter', tags: ['mathematics'] }

export function registerScipyBatchAm() {
  registerNodeType(ndimageGenericFilter1d)
  registerNodeType(ndimageGenericGradientMagnitude)
  registerNodeType(ndimageGenericLaplace)
  registerNodeType(ndimageGeometricTransform)
  registerNodeType(ndimageGreyClosing)
  registerNodeType(ndimageGreyDilation)
  registerNodeType(ndimageGreyErosion)
  registerNodeType(ndimageGreyOpening)
  registerNodeType(ndimageHistogram)
  registerNodeType(ndimageIterateStructure)
  registerNodeType(ndimageLabel)
  registerNodeType(ndimageLabeledComprehension)
  registerNodeType(ndimageLaplace)
  registerNodeType(ndimageMapCoordinates)
  registerNodeType(ndimageMaximum)
  registerNodeType(ndimageMaximumFilter)
  registerNodeType(ndimageMaximumFilter1d)
  registerNodeType(ndimageMaximumPosition)
  registerNodeType(ndimageMean)
  registerNodeType(ndimageMedianFilter)
}
