import { NodeTypeDefinition, registerNodeType } from './registry';

const ndimageGenericFilter1d: NodeTypeDefinition = { id: 'scipy.ndimage-generic_filter1d', name: 'Generic Filter 1D', category: 'analysis', icon: 'F', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', type: 'number', label: 'Size', required: false, value: 3 }, { name: 'axis', type: 'number', label: 'Axis', required: false, value: 0 }, { name: 'function', type: 'select', label: 'Function', required: false, options: ['mean', 'median', 'std', 'min', 'max'], value: 'mean' }], python_handler: 'ndimage_generic_filter1d', tags: ['scipy', 'numpy'] };

const ndimageGenericGradientMagnitude: NodeTypeDefinition = { id: 'scipy.ndimage-generic_gradient_magnitude', name: 'Generic Gradient Magnitude', category: 'analysis', icon: 'G', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_generic_gradient_magnitude', tags: ['scipy', 'numpy'] };

const ndimageGenericLaplace: NodeTypeDefinition = { id: 'scipy.ndimage-generic_laplace', name: 'Generic Laplace', category: 'analysis', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_generic_laplace', tags: ['scipy', 'numpy'] };

const ndimageGeometricTransform: NodeTypeDefinition = { id: 'scipy.ndimage-geometric_transform', name: 'Geometric Transform', category: 'transform', icon: 'T', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_geometric_transform', tags: ['scipy', 'numpy'] };

const ndimageGreyClosing: NodeTypeDefinition = { id: 'scipy.ndimage-grey_closing', name: 'Grey Closing', category: 'morphology', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', type: 'number', label: 'Size', required: false, value: 3 }], python_handler: 'ndimage_grey_closing', tags: ['scipy', 'numpy'] };

const ndimageGreyDilation: NodeTypeDefinition = { id: 'scipy.ndimage-grey_dilation', name: 'Grey Dilation', category: 'morphology', icon: 'D', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', type: 'number', label: 'Size', required: false, value: 3 }], python_handler: 'ndimage_grey_dilation', tags: ['scipy', 'numpy'] };

const ndimageGreyErosion: NodeTypeDefinition = { id: 'scipy.ndimage-grey_erosion', name: 'Grey Erosion', category: 'morphology', icon: 'E', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', type: 'number', label: 'Size', required: false, value: 3 }], python_handler: 'ndimage_grey_erosion', tags: ['scipy', 'numpy'] };

const ndimageGreyOpening: NodeTypeDefinition = { id: 'scipy.ndimage-grey_opening', name: 'Grey Opening', category: 'morphology', icon: 'O', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', type: 'number', label: 'Size', required: false, value: 3 }], python_handler: 'ndimage_grey_opening', tags: ['scipy', 'numpy'] };

const ndimageHistogram: NodeTypeDefinition = { id: 'scipy.ndimage-histogram', name: 'Histogram', category: 'analysis', icon: 'H', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'min_val', type: 'number', label: 'Min Value', required: false, value: 0 }, { name: 'max_val', type: 'number', label: 'Max Value', required: false, value: 100 }, { name: 'bins', type: 'number', label: 'Bins', required: false, value: 10 }], python_handler: 'ndimage_histogram', tags: ['scipy', 'numpy'] };

const ndimageIterateStructure: NodeTypeDefinition = { id: 'scipy.ndimage-iterate_structure', name: 'Iterate Structure', category: 'morphology', icon: 'I', inputs: [{ name: 'structure', type: 'matrix-data', label: 'Structure', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'rank', type: 'number', label: 'Rank', required: false, value: 2 }, { name: 'connectivity', type: 'number', label: 'Connectivity', required: false, value: 1 }, { name: 'iterations', type: 'number', label: 'Iterations', required: false, value: 2 }], python_handler: 'ndimage_iterate_structure', tags: ['scipy', 'numpy'] };

const ndimageLabel: NodeTypeDefinition = { id: 'scipy.ndimage-label', name: 'Label', category: 'analysis', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_label', tags: ['scipy', 'numpy'] };

const ndimageLabeldComprehension: NodeTypeDefinition = { id: 'scipy.ndimage-labeled_comprehension', name: 'Labeled Comprehension', category: 'analysis', icon: 'C', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'index_json', type: 'text', label: 'Index JSON', required: false, value: '[]' }, { name: 'func', type: 'select', label: 'Function', required: false, options: ['mean', 'sum', 'min', 'max'], value: 'mean' }], python_handler: 'ndimage_labeled_comprehension', tags: ['scipy', 'numpy'] };

const ndimageNdLaplace: NodeTypeDefinition = { id: 'scipy.ndimage-laplace', name: 'Laplace', category: 'analysis', icon: 'L', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_laplace', tags: ['scipy', 'numpy'] };

const ndimageMapCoordinates: NodeTypeDefinition = { id: 'scipy.ndimage-map_coordinates', name: 'Map Coordinates', category: 'transform', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'coordinates', type: 'matrix-data', label: 'Coordinates', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [], python_handler: 'ndimage_map_coordinates', tags: ['scipy', 'numpy'] };

const ndimageMaximum: NodeTypeDefinition = { id: 'scipy.ndimage-maximum', name: 'Maximum', category: 'analysis', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: false }], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'index_json', type: 'text', label: 'Index JSON', required: false, value: '[]' }], python_handler: 'ndimage_maximum', tags: ['scipy', 'numpy'] };

const ndimageMaximumFilter: NodeTypeDefinition = { id: 'scipy.ndimage-maximum_filter', name: 'Maximum Filter', category: 'analysis', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', type: 'number', label: 'Size', required: false, value: 3 }], python_handler: 'ndimage_maximum_filter', tags: ['scipy', 'numpy'] };

const ndimageMaximumFilter1d: NodeTypeDefinition = { id: 'scipy.ndimage-maximum_filter1d', name: 'Maximum Filter 1D', category: 'analysis', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', type: 'number', label: 'Size', required: false, value: 3 }, { name: 'axis', type: 'number', label: 'Axis', required: false, value: 0 }], python_handler: 'ndimage_maximum_filter1d', tags: ['scipy', 'numpy'] };

const ndimageMaximumPosition: NodeTypeDefinition = { id: 'scipy.ndimage-maximum_position', name: 'Maximum Position', category: 'analysis', icon: 'P', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: false }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'index_json', type: 'text', label: 'Index JSON', required: false, value: '[]' }], python_handler: 'ndimage_maximum_position', tags: ['scipy', 'numpy'] };

const ndimageNdMean: NodeTypeDefinition = { id: 'scipy.ndimage-mean', name: 'Mean', category: 'analysis', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }, { name: 'labels', type: 'matrix-data', label: 'Labels', required: false }], outputs: [{ name: 'result', type: 'number', label: 'Result', required: false }], params: [{ name: 'index_json', type: 'text', label: 'Index JSON', required: false, value: '[]' }], python_handler: 'ndimage_mean', tags: ['scipy', 'numpy'] };

const ndimageMedianFilter: NodeTypeDefinition = { id: 'scipy.ndimage-median_filter', name: 'Median Filter', category: 'analysis', icon: 'M', inputs: [{ name: 'data', type: 'matrix-data', label: 'Data', required: true }], outputs: [{ name: 'result', type: 'matrix-data', label: 'Result', required: false }], params: [{ name: 'size', type: 'number', label: 'Size', required: false, value: 3 }], python_handler: 'ndimage_median_filter', tags: ['scipy', 'numpy'] };

export function registerScipyBatchAm() {
  registerNodeType(ndimageGenericFilter1d);
  registerNodeType(ndimageGenericGradientMagnitude);
  registerNodeType(ndimageGenericLaplace);
  registerNodeType(ndimageGeometricTransform);
  registerNodeType(ndimageGreyClosing);
  registerNodeType(ndimageGreyDilation);
  registerNodeType(ndimageGreyErosion);
  registerNodeType(ndimageGreyOpening);
  registerNodeType(ndimageHistogram);
  registerNodeType(ndimageIterateStructure);
  registerNodeType(ndimageLabel);
  registerNodeType(ndimageLabeldComprehension);
  registerNodeType(ndimageNdLaplace);
  registerNodeType(ndimageMapCoordinates);
  registerNodeType(ndimageMaximum);
  registerNodeType(ndimageMaximumFilter);
  registerNodeType(ndimageMaximumFilter1d);
  registerNodeType(ndimageMaximumPosition);
  registerNodeType(ndimageNdMean);
  registerNodeType(ndimageMedianFilter);
}
